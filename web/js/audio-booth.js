// OPIc Combo Studio — Eva TTS (Authentic Slow Tempo + Sentence Breathing), 5s Replay Window, WAV Auto-Encoder & Pause Detector

(function (global) {
  const SILENCE_RMS_THRESHOLD = 0.014;
  const LONG_PAUSE_SEC = 3.0;
  const INITIAL_SPEECH_GRACE_SEC = 1.3;
  const EVA_SENTENCE_PAUSE_MS = 650; // Realistic pause between Eva's sentences

  let preferredVoice = null;
  let voicesList = [];
  let ttsSessionId = 0;
  let ttsPauseTimer = null;
  let replayWindowTimer = null;
  let replayDeadlineMs = 0;

  let sharedAudioCtx = null;
  let activeStream = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let analyserNode = null;
  let monitorInterval = null;
  let wakeLockSentinel = null;

  const recSession = {
    active: false,
    startedAtMs: 0,
    firstVoiceDetected: false,
    initialReactionSec: 0,
    silenceStartedAtMs: null,
    longPauseCountedForCurrentStretch: false,
    pauseCount: 0,
    pauseTotalSec: 0,
    lastTickMs: 0,
    mimeType: "audio/webm"
  };

  function getAudioContext() {
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playExamBeep() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return Promise.resolve();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      return new Promise((res) => setTimeout(res, 260));
    } catch (_) {
      return Promise.resolve();
    }
  }

  // ==================== 16kHz Mono PCM WAV Converter (100% Gemini App Compatible) ====================
  function encodeWav16BitMono(samples, sampleRate) {
    const numSamples = samples.length;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    function writeAscii(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeAscii(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeAscii(8, "WAVE");
    writeAscii(12, "fmt ");
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // PCM format = 1
    view.setUint16(22, 1, true); // Mono = 1 channel
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true); // byte rate
    view.setUint16(32, 2, true); // block align
    view.setUint16(34, 16, true); // bits per sample
    writeAscii(36, "data");
    view.setUint32(40, numSamples * 2, true);

    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }

    return new Blob([buffer], { type: "audio/wav" });
  }

  async function convertBlobToWav(inputBlob) {
    if (!inputBlob || inputBlob.type === "audio/wav") return inputBlob;
    const ctx = getAudioContext();
    const OfflineCtx = global.OfflineAudioContext || global.webkitOfflineAudioContext;
    if (!ctx || !OfflineCtx) return inputBlob;

    const arrBuf = await inputBlob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
    const targetRate = 16000;
    const targetLength = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineCtx(1, targetLength, targetRate);

    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start(0);

    const rendered = await offline.startRendering();
    const monoChannel = rendered.getChannelData(0);
    return encodeWav16BitMono(monoChannel, targetRate);
  }

  // ==================== Wake Lock (Prevent Mobile Screen Sleep) ====================
  async function acquireWakeLock() {
    if (!navigator.wakeLock || !navigator.wakeLock.request) return;
    try {
      if (wakeLockSentinel) return;
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => {
        wakeLockSentinel = null;
      });
    } catch (_) {}
  }

  async function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    try {
      await wakeLockSentinel.release();
    } catch (_) {}
    wakeLockSentinel = null;
  }

  // ==================== Eva Natural English TTS with Sentence Breathing ====================
  function refreshVoices() {
    if (!("speechSynthesis" in global)) return [];
    voicesList = global.speechSynthesis.getVoices() || [];
    const enVoices = voicesList.filter((v) => /^en(-|_)/i.test(v.lang));
    if (enVoices.length === 0) return voicesList;

    const priorityPatterns = [
      /Microsoft Aria Online/i,
      /Microsoft Jenny Online/i,
      /Google US English/i,
      /Samantha/i,
      /Ava/i,
      /Allison/i,
      /Zira/i,
      /en-US/i
    ];

    for (const pat of priorityPatterns) {
      const match = enVoices.find((v) => pat.test(v.name) || pat.test(v.lang));
      if (match) {
        preferredVoice = match;
        break;
      }
    }
    if (!preferredVoice) preferredVoice = enVoices[0];
    return enVoices;
  }

  if ("speechSynthesis" in global) {
    refreshVoices();
    if (global.speechSynthesis.onvoiceschanged !== undefined) {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function stopTts() {
    ttsSessionId += 1;
    clearReplayCountdown();
    if (ttsPauseTimer) {
      clearTimeout(ttsPauseTimer);
      ttsPauseTimer = null;
    }
    if ("speechSynthesis" in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function splitIntoSentences(text) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    const parts = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
    return (parts || [cleaned]).map((s) => s.trim()).filter(Boolean);
  }

  function speakPrompt(text, options = {}) {
    const { rate = 0.8, voiceName = "", onStart, onEnd, onError } = options;
    stopTts();

    if (!("speechSynthesis" in global) || !text) {
      if (onEnd) setTimeout(onEnd, 100);
      return;
    }

    if (!preferredVoice) refreshVoices();

    const mySession = ttsSessionId;
    const sentences = splitIntoSentences(text);
    if (sentences.length === 0) {
      if (onEnd) setTimeout(onEnd, 50);
      return;
    }

    acquireWakeLock();
    let startedCalled = false;

    function speakIndex(idx) {
      if (mySession !== ttsSessionId) return;
      if (idx >= sentences.length) {
        if (onEnd) onEnd();
        return;
      }

      const utter = new SpeechSynthesisUtterance(sentences[idx]);
      utter.lang = "en-US";
      utter.rate = rate;
      utter.pitch = 1.0;

      if (voiceName) {
        const chosen = voicesList.find((v) => v.name === voiceName);
        if (chosen) utter.voice = chosen;
      } else if (preferredVoice) {
        utter.voice = preferredVoice;
      }

      utter.onstart = () => {
        if (mySession !== ttsSessionId) return;
        if (!startedCalled) {
          startedCalled = true;
          if (onStart) onStart();
        }
      };

      utter.onend = () => {
        if (mySession !== ttsSessionId) return;
        if (idx < sentences.length - 1) {
          // Natural Eva pause between sentences so listener can digest each prompt clause
          ttsPauseTimer = setTimeout(() => {
            ttsPauseTimer = null;
            speakIndex(idx + 1);
          }, EVA_SENTENCE_PAUSE_MS);
        } else {
          if (onEnd) onEnd();
        }
      };

      utter.onerror = (e) => {
        if (mySession !== ttsSessionId) return;
        if (e && (e.error === "canceled" || e.error === "interrupted")) return;
        if (onError) onError(e);
        if (onEnd) onEnd();
      };

      global.speechSynthesis.speak(utter);
    }

    speakIndex(0);
  }

  // ==================== 5-Second Eva Replay Window ====================
  function clearReplayCountdown() {
    if (replayWindowTimer) {
      clearInterval(replayWindowTimer);
      replayWindowTimer = null;
    }
  }

  function startReplayCountdown(durationSec, onTick, onExpire) {
    clearReplayCountdown();
    replayDeadlineMs = performance.now() + durationSec * 1000;
    if (onTick) onTick(durationSec);

    replayWindowTimer = setInterval(() => {
      const remain = Math.max(0, (replayDeadlineMs - performance.now()) / 1000);
      if (onTick) onTick(remain);
      if (remain <= 0.02) {
        clearReplayCountdown();
        if (onExpire) onExpire();
      }
    }, 100);
  }

  // ==================== Cross-Platform Audio Recording & Pause Detector ====================
  function selectSupportedMimeType() {
    if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) {
      return "";
    }
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4;codecs=mp4a.40.2",
      "audio/mp4",
      "audio/ogg;codecs=opus"
    ];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported(c)) return c;
    }
    return "";
  }

  async function startRecording(callbacks = {}) {
    const { onStart, onTick, onStop, onError } = callbacks;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const err = new Error(
        "현재 브라우저 환경에서 마이크 녹음을 사용할 수 없습니다. (모바일 접속 시 HTTPS 주소 필요)"
      );
      if (onError) onError(err);
      throw err;
    }

    stopTts();
    await acquireWakeLock();

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
    } catch (err) {
      if (onError) onError(err);
      throw err;
    }

    await playExamBeep();

    activeStream = stream;
    audioChunks = [];

    const chosenMime = selectSupportedMimeType();
    const recOpts = chosenMime ? { mimeType: chosenMime } : undefined;
    mediaRecorder = new MediaRecorder(stream, recOpts);
    recSession.mimeType = mediaRecorder.mimeType || chosenMime || "audio/webm";

    const now = performance.now();
    recSession.active = true;
    recSession.startedAtMs = now;
    recSession.lastTickMs = now;
    recSession.firstVoiceDetected = false;
    recSession.initialReactionSec = 0;
    recSession.silenceStartedAtMs = null;
    recSession.longPauseCountedForCurrentStretch = false;
    recSession.pauseCount = 0;
    recSession.pauseTotalSec = 0;

    const ctx = getAudioContext();
    let timeDomainBuf = null;
    if (ctx) {
      try {
        const source = ctx.createMediaStreamSource(stream);
        analyserNode = ctx.createAnalyser();
        analyserNode.fftSize = 1024;
        source.connect(analyserNode);
        timeDomainBuf = new Float32Array(analyserNode.fftSize);
      } catch (_) {
        analyserNode = null;
      }
    }

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        audioChunks.push(e.data);
      }
    };

    mediaRecorder.onstop = async () => {
      if (monitorInterval) {
        clearInterval(monitorInterval);
        monitorInterval = null;
      }
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
      }
      recSession.active = false;
      const durationSec = Math.max(0.2, (performance.now() - recSession.startedAtMs) / 1000);
      const rawMime = mediaRecorder.mimeType || recSession.mimeType || "audio/webm";
      const rawBlob = new Blob(audioChunks, { type: rawMime });

      // Automatically transcode to universal 16kHz Mono WAV so files attach directly to Gemini App!
      let finalBlob = rawBlob;
      let finalMime = rawMime;
      try {
        finalBlob = await convertBlobToWav(rawBlob);
        finalMime = finalBlob.type || "audio/wav";
      } catch (_) {
        finalBlob = rawBlob;
        finalMime = rawMime;
      }

      if (onStop) {
        onStop({
          blob: finalBlob,
          mimeType: finalMime,
          durationSec: Number(durationSec.toFixed(1)),
          initialReactionSec: Number(recSession.initialReactionSec.toFixed(2)),
          pauseCount: recSession.pauseCount,
          pauseTotalSec: Number(recSession.pauseTotalSec.toFixed(1))
        });
      }
    };

    mediaRecorder.start(250);
    if (onStart) onStart();

    monitorInterval = setInterval(() => {
      if (!recSession.active) return;
      const curMs = performance.now();
      const dtSec = Math.max(0, (curMs - recSession.lastTickMs) / 1000);
      recSession.lastTickMs = curMs;
      const elapsedSec = (curMs - recSession.startedAtMs) / 1000;

      let rms = 0;
      if (analyserNode && timeDomainBuf) {
        if (analyserNode.getFloatTimeDomainData) {
          analyserNode.getFloatTimeDomainData(timeDomainBuf);
          let sumSq = 0;
          for (let i = 0; i < timeDomainBuf.length; i++) {
            sumSq += timeDomainBuf[i] * timeDomainBuf[i];
          }
          rms = Math.sqrt(sumSq / timeDomainBuf.length);
        } else {
          const byteBuf = new Uint8Array(analyserNode.fftSize);
          analyserNode.getByteTimeDomainData(byteBuf);
          let sumSq = 0;
          for (let i = 0; i < byteBuf.length; i++) {
            const norm = (byteBuf[i] - 128) / 128;
            sumSq += norm * norm;
          }
          rms = Math.sqrt(sumSq / byteBuf.length);
        }
      }

      const isSpeaking = rms >= SILENCE_RMS_THRESHOLD;

      if (isSpeaking && !recSession.firstVoiceDetected) {
        recSession.firstVoiceDetected = true;
        recSession.initialReactionSec = elapsedSec;
      }

      let currentSilenceSec = 0;
      if (elapsedSec > INITIAL_SPEECH_GRACE_SEC || recSession.firstVoiceDetected) {
        if (!isSpeaking) {
          if (recSession.silenceStartedAtMs === null) {
            recSession.silenceStartedAtMs = curMs;
            recSession.longPauseCountedForCurrentStretch = false;
          }
          currentSilenceSec = (curMs - recSession.silenceStartedAtMs) / 1000;
          if (currentSilenceSec >= LONG_PAUSE_SEC) {
            if (!recSession.longPauseCountedForCurrentStretch) {
              recSession.pauseCount += 1;
              recSession.longPauseCountedForCurrentStretch = true;
              recSession.pauseTotalSec += LONG_PAUSE_SEC;
            } else {
              recSession.pauseTotalSec += dtSec;
            }
          }
        } else {
          recSession.silenceStartedAtMs = null;
          recSession.longPauseCountedForCurrentStretch = false;
        }
      }

      if (onTick) {
        onTick({
          elapsedSec,
          rmsLevel: Math.min(1, rms * 8.5),
          isSpeaking,
          currentSilenceSec,
          pauseCount: recSession.pauseCount,
          pauseTotalSec: recSession.pauseTotalSec
        });
      }
    }, 60);
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch (_) {}
    }
  }

  function abortAll() {
    stopTts();
    if (monitorInterval) {
      clearInterval(monitorInterval);
      monitorInterval = null;
    }
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.onstop = null;
      try {
        mediaRecorder.stop();
      } catch (_) {}
    }
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    recSession.active = false;
    releaseWakeLock();
  }

  global.AudioBooth = {
    refreshVoices,
    speakPrompt,
    stopTts,
    startReplayCountdown,
    clearReplayCountdown,
    startRecording,
    stopRecording,
    abortAll,
    convertBlobToWav,
    isRecording: () => recSession.active,
    releaseWakeLock
  };
})(typeof window !== "undefined" ? window : globalThis);
