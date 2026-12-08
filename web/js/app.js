// OPIc Combo Studio — Main Application Controller

(function () {
  const PREFS_KEY = "opic_combo_studio_prefs_v1";

  const state = {
    activeTab: "boothView",

    // Session Preferences
    sessionMode: "combo_3",
    poolFilter: "survey_unexpected",
    specificTopicId: "cafe",
    evaMode: true,
    autoRecord: false,
    weightedMode: true,
    ttsRate: 0.8,
    selectedSurveyTopics: OPIC_DB.TOPICS.filter(
      (t) => t.category === "survey" && t.defaultSelected !== false
    ).map((t) => t.id),

    // Active Combo Deck
    deck: [],
    currentIndex: 0,
    sessionResults: {}, // { [comboIndex]: recordingMeta }

    // Current Question Interaction State
    hearCount: 0, // 0, 1, 2
    replayWindowExpired: false,
    isEvaSpeaking: false,
    isReplayCountdown: false,
    peekRevealed: false,
    showKo: false,
    finishedRecordingCurrent: false,
    currentSavedMeta: null,
    currentObjectUrl: null,
    tempPreviewUrls: [],
    compareTargetOlder: null,
    instantSpeed: 1.0,

    // Data Pools
    customQuestions: [],
    recordings: [],
    statsMap: {},

    // Archive & Bank Filters
    archiveViewMode: "grouped", // 'grouped' | 'timeline'
    archiveRatingFilter: "all",
    archiveTopicFilter: "all",
    archiveSearch: "",
    archiveSpeed: 1.25,

    bankCategoryFilter: "all",
    bankTopicFilter: "all",
    bankSlotFilter: "all",
    bankSearch: ""
  };

  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      if (raw.sessionMode) state.sessionMode = raw.sessionMode;
      if (raw.poolFilter) state.poolFilter = raw.poolFilter;
      if (raw.specificTopicId) state.specificTopicId = raw.specificTopicId;
      if (typeof raw.evaMode === "boolean") state.evaMode = raw.evaMode;
      if (typeof raw.autoRecord === "boolean") state.autoRecord = raw.autoRecord;
      if (typeof raw.weightedMode === "boolean") state.weightedMode = raw.weightedMode;
      if (raw.ttsRateSchema === 2 && raw.ttsRate) state.ttsRate = Number(raw.ttsRate) || 0.8;
      if (Array.isArray(raw.selectedSurveyTopics) && raw.selectedSurveyTopics.length > 0) {
        const validSurveySet = new Set(
          OPIC_DB.TOPICS.filter((t) => t.category === "survey").map((t) => t.id)
        );
        const cleaned = raw.selectedSurveyTopics.filter((id) => validSurveySet.has(id));
        if (cleaned.length > 0) {
          state.selectedSurveyTopics = cleaned;
        }
      }
      if (raw.archiveSpeed) state.archiveSpeed = Number(raw.archiveSpeed) || 1.25;
      if (raw.archiveViewMode === "grouped" || raw.archiveViewMode === "timeline") {
        state.archiveViewMode = raw.archiveViewMode;
      }
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          sessionMode: state.sessionMode,
          poolFilter: state.poolFilter,
          specificTopicId: state.specificTopicId,
          evaMode: state.evaMode,
          autoRecord: state.autoRecord,
          weightedMode: state.weightedMode,
          ttsRate: state.ttsRate,
          ttsRateSchema: 2,
          selectedSurveyTopics: state.selectedSurveyTopics,
          archiveSpeed: state.archiveSpeed,
          archiveViewMode: state.archiveViewMode
        })
      );
    } catch (_) {}
  }

  function showToast(msg) {
    const t = $("appToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2500);
  }

  function formatSecClock(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function getAllQuestions() {
    return [...state.customQuestions, ...OPIC_DB.QUESTIONS];
  }

  function getCurrentQuestion() {
    return state.deck[state.currentIndex] || null;
  }

  // ==================== Header & Server Status ====================
  function renderHeaderStats() {
    const srv = ComboStorage.getServerState();
    const dot = $("storageStatusDot");
    const lbl = $("storageStatusLabel");
    const openBtn = $("openPcFolderBtn");
    const syncBtn = $("syncToPcBtn");

    dot.className = "status-dot " + (srv.connected ? "pc-online" : "pwa-local");
    if (srv.connected) {
      lbl.textContent = "💻 PC 폴더 자동저장 ON";
      openBtn.classList.remove("hidden");
      if (srv.port) {
        $("tunnelCmdText").textContent = `cloudflared tunnel --url http://localhost:${srv.port}`;
      }
    } else {
      lbl.textContent = "📱 브라우저 보관함 모드 (PWA)";
      openBtn.classList.add("hidden");
    }

    const unsyncedCount = state.recordings.filter((r) => !r.savedOnPc && r.hasLocalBlob).length;
    if (srv.connected && unsyncedCount > 0) {
      syncBtn.textContent = `🔄 미동기화 녹음 ${unsyncedCount}건 PC로 전송`;
      syncBtn.classList.remove("hidden");
    } else {
      syncBtn.classList.add("hidden");
    }

    const total = state.recordings.length;
    const redCount = Object.values(state.statsMap).filter((s) => s.latestRating === "red").length;
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const todayCount = state.recordings.filter(
      (r) => String(r.dateFolder || r.createdAt || "").startsWith(todayPrefix)
    ).length;

    $("hdrTotalRecs").textContent = String(total);
    $("hdrRedCount").textContent = String(redCount);
    $("hdrTodayCount").textContent = String(todayCount);
    $("archiveBadge").textContent = String(total);
  }

  async function refreshRecordingsState() {
    state.recordings = await ComboStorage.listRecordings();
    state.statsMap = ComboEngine.buildStatsMap(state.recordings);
    renderHeaderStats();
  }

  // ==================== Populate Topic Dropdowns ====================
  function populateTopicDropdowns() {
    const specSel = $("specificTopicSelect");
    const archSel = $("archiveTopicFilter");
    const bankSel = $("bankTopicFilter");
    const customSel = $("customQTopic");

    const groups = [
      { prefix: "선택 서베이", unit: "종", cat: "survey" },
      { prefix: "빈출 돌발", unit: "종", cat: "unexpected" },
      { prefix: "롤플레이 11~13", unit: "세트", cat: "roleplay" },
      { prefix: "어드밴스 14~15", unit: "세트", cat: "issue" }
    ];

    specSel.innerHTML = "";
    customSel.innerHTML = "";
    archSel.innerHTML = `<option value="all">📚 모든 주제</option>`;
    bankSel.innerHTML = `<option value="all">모든 세부 토픽</option>`;

    for (const g of groups) {
      const topics = OPIC_DB.TOPICS.filter((t) => t.category === g.cat);
      const groupLabel = `${g.prefix} (${topics.length}${g.unit})`;
      const og1 = document.createElement("optgroup");
      og1.label = groupLabel;
      const og2 = document.createElement("optgroup");
      og2.label = groupLabel;

      topics.forEach((t) => {
        const opt = `<option value="${t.id}">${t.icon} ${t.ko}</option>`;
        og1.insertAdjacentHTML("beforeend", opt);
        og2.insertAdjacentHTML("beforeend", opt);
        archSel.insertAdjacentHTML("beforeend", opt);
        bankSel.insertAdjacentHTML("beforeend", opt);
      });

      specSel.appendChild(og1);
      customSel.appendChild(og2);
    }

    specSel.value = state.specificTopicId;
  }

  // ==================== Booth Session & Question Lifecycle ====================
  function syncLauncherControlsUI() {
    document.querySelectorAll("#sessionModeBtns .mode-card-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.sessionMode);
    });

    $("poolSelect").value = state.poolFilter;
    $("evaModeToggle").checked = state.evaMode;
    $("autoRecordToggle").checked = state.autoRecord;
    $("weightedToggle").checked = state.weightedMode;
    $("ttsRateSelect").value = String(state.ttsRate);

    const showPool = state.sessionMode === "combo_3";
    $("comboPoolGroup").classList.toggle("hidden", !showPool);
    $("specificTopicGroup").classList.toggle(
      "hidden",
      !(showPool && state.poolFilter === "specific_topic")
    );
  }

  function startNewSession(autoSpeakFirst = false, customOpts = null) {
    AudioBooth.abortAll();
    revokeCurrentPreviewUrl();

    const opts = customOpts || {
      mode: state.sessionMode,
      poolFilter: state.poolFilter,
      specificTopicId: state.specificTopicId,
      selectedSurveyTopics: state.selectedSurveyTopics,
      allQuestions: getAllQuestions(),
      topicsMeta: OPIC_DB.TOPICS,
      recordings: state.recordings,
      useWeighting: state.weightedMode
    };

    state.deck = ComboEngine.generateSession(opts);
    state.currentIndex = 0;
    state.sessionResults = {};
    $("comboSummaryCard").classList.add("hidden");
    loadCurrentQuestionIntoBooth(autoSpeakFirst);
  }

  function revokeCurrentPreviewUrl() {
    if (state.currentObjectUrl) {
      URL.revokeObjectURL(state.currentObjectUrl);
      state.currentObjectUrl = null;
    }
    if (Array.isArray(state.tempPreviewUrls)) {
      state.tempPreviewUrls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch (_) {}
      });
      state.tempPreviewUrls = [];
    }
  }

  function loadCurrentQuestionIntoBooth(autoPlayPrompt) {
    AudioBooth.abortAll();
    revokeCurrentPreviewUrl();

    const q = getCurrentQuestion();
    if (!q) return;

    state.hearCount = 0;
    state.replayWindowExpired = false;
    state.isEvaSpeaking = false;
    state.isReplayCountdown = false;
    state.peekRevealed = false;
    state.showKo = false;
    state.finishedRecordingCurrent = false;
    state.currentSavedMeta = null;

    $("postReviewCard").classList.add("hidden");
    $("comboSummaryCard").classList.add("hidden");
    $("recorderCard").classList.remove("hidden", "is-recording");
    $("micErrorBanner").classList.add("hidden");

    // Reset pacemaker UI
    const [minSec, maxSec] = q.targetSec || [60, 95];
    $("elapsedClock").textContent = "00:00";
    $("targetZoneLabel").textContent = `권장 발화: ${formatSecClock(minSec)} ~ ${formatSecClock(maxSec)}`;
    $("tickTargetMin").textContent = `${formatSecClock(minSec)} (권장)`;
    $("tickTargetMax").textContent = `${formatSecClock(maxSec)} (충분)`;

    const scaleMax = 140;
    const leftPct = Math.min(85, (minSec / scaleMax) * 100);
    const widthPct = Math.min(100 - leftPct, ((maxSec - minSec) / scaleMax) * 100);
    $("goldenZoneBar").style.left = `${leftPct}%`;
    $("goldenZoneBar").style.width = `${widthPct}%`;
    $("pacemakerFill").style.width = "0%";
    $("pacemakerFill").className = "pacemaker-fill";

    $("liveSilenceHint").textContent = "마이크 대기";
    $("liveSilenceHint").className = "pause-pill";
    $("pauseCounterBadge").innerHTML = `⏸️ 3초+ 침묵: <strong>0회</strong> (0.0s)`;
    $("pauseCounterBadge").className = "pause-pill metric";
    resetWaveformBars();

    $("recordBtnIcon").textContent = "🎙️";
    $("recordBtnText").innerHTML = `답변 녹음 시작 <kbd>Space</kbd>`;
    $("recordToggleBtn").classList.remove("recording");

    renderBoothQuestionMeta();
    renderPromptVisibility();
    renderStepperAndBlueprint();
    updateEvaControlsState();

    if (autoPlayPrompt) {
      triggerEvaSpeak();
    }
  }

  function renderBoothQuestionMeta() {
    const q = getCurrentQuestion();
    if (!q) return;

    $("sessionTitleBadge").textContent = q.sessionTitle || "실전 연습";
    $("blockTitleText").textContent = q.blockTitle || q.topicKo;
    $("stepCounterText").textContent = `문항 ${q.comboIndex} / ${q.comboTotal}`;

    $("curTopicChip").textContent = `${q.topicIcon} ${q.topicKo}`;
    $("curSlotChip").textContent = q.slotLabel;

    const prevStat = state.statsMap[q.id];
    const prevChip = $("curPrevRatingChip");
    if (prevStat && prevStat.attemptCount > 0) {
      const icon =
        prevStat.latestRating === "red"
          ? "🔴 멘붕"
          : prevStat.latestRating === "yellow"
          ? "🟡 버벅임"
          : prevStat.latestRating === "green"
          ? "🟢 스무스"
          : "⚪ 미평가";
      prevChip.textContent = `이전 기록: ${icon} (${prevStat.attemptCount}회)`;
      prevChip.classList.remove("hidden");
    } else {
      prevChip.classList.add("hidden");
    }

    $("promptEnText").textContent = q.promptEn;
    $("promptKoText").textContent = q.promptKo || "";
    $("promptTipBox").innerHTML = `💡 <strong>공략 포인트:</strong> ${escapeHtml(q.tip || "시제 일관성과 자연스러운 감정 표현에 집중해 보세요.")}`;
  }

  function renderPromptVisibility() {
    const shouldHideText =
      state.evaMode && !state.finishedRecordingCurrent && !state.peekRevealed;

    $("blindCurtain").classList.toggle("hidden", !shouldHideText);
    $("promptRevealedBox").classList.toggle("hidden", shouldHideText);
    $("promptKoText").classList.toggle(
      "hidden",
      !(state.showKo || state.finishedRecordingCurrent)
    );

    $("peekTextBtn").textContent = shouldHideText ? "👁️ 질문 원문 보기" : "🙈 원문 다시 가리기";
    $("peekTextBtn").classList.toggle("hidden", !state.evaMode || state.finishedRecordingCurrent);
    $("toggleKoBtn").textContent =
      state.showKo || state.finishedRecordingCurrent ? "🇰🇷 해석 열림" : "🇰🇷 해석 보기";
  }

  function renderStepperAndBlueprint() {
    const pillsWrap = $("stepperPills");
    const bpWrap = $("comboBlueprintList");
    pillsWrap.innerHTML = "";
    bpWrap.innerHTML = "";

    state.deck.forEach((item, idx) => {
      const res = state.sessionResults[idx];
      const ratingCls = res
        ? res.rating === "green"
          ? "done-green"
          : res.rating === "yellow"
          ? "done-yellow"
          : res.rating === "red"
          ? "done-red"
          : ""
        : "";
      const badgeEmoji = res
        ? res.rating === "green"
          ? "🟢"
          : res.rating === "yellow"
          ? "🟡"
          : res.rating === "red"
          ? "🔴"
          : "✅"
        : "";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `step-pill ${idx === state.currentIndex ? "current" : ratingCls}`;
      btn.textContent = `${idx + 1}. ${item.slotShort} ${badgeEmoji}`.trim();
      btn.addEventListener("click", () => {
        if (AudioBooth.isRecording()) return;
        state.currentIndex = idx;
        loadCurrentQuestionIntoBooth(false);
      });
      pillsWrap.appendChild(btn);

      const bp = document.createElement("div");
      bp.className = `bp-item ${idx === state.currentIndex ? "active" : ""}`;
      bp.innerHTML = `<span><strong>Q${idx + 1}</strong> · ${escapeHtml(item.topicKo)}</span><span>${escapeHtml(item.slotShort)} ${badgeEmoji}</span>`;
      bpWrap.appendChild(bp);
    });
  }

  function updateEvaControlsState(countdownSec = null) {
    const playBtn = $("playPromptBtn");
    const hint = $("replayRuleHint");
    const avatar = $("evaAvatar");
    const statePill = $("evaStatePill");

    avatar.classList.toggle("speaking", state.isEvaSpeaking);

    if (AudioBooth.isRecording()) {
      playBtn.disabled = true;
      statePill.textContent = "경청 중";
      statePill.classList.add("active");
      hint.textContent = "답변 녹음이 진행 중입니다.";
      hint.className = "replay-rule-hint";
      return;
    }

    if (state.isEvaSpeaking) {
      playBtn.disabled = true;
      playBtn.innerHTML = `🔊 에바 발화 중...`;
      statePill.textContent = `질문 ${state.hearCount}회차`;
      statePill.classList.add("active");
      hint.textContent = "집중해서 질문을 들어주세요.";
      hint.className = "replay-rule-hint";
      return;
    }

    statePill.classList.remove("active");
    statePill.textContent = "대기 중";

    if (!state.evaMode) {
      playBtn.disabled = false;
      playBtn.innerHTML = `🔊 에바 질문 듣기 (무제한) <kbd>R</kbd>`;
      hint.textContent = `연습 모드 · 청취 ${state.hearCount}회`;
      hint.className = "replay-rule-hint";
      return;
    }

    // Strict Eva Mode (max 2 plays, 2nd play within 5s window)
    if (state.hearCount === 0) {
      playBtn.disabled = false;
      playBtn.innerHTML = `🔊 에바 질문 첫 청취 <kbd>R</kbd>`;
      hint.textContent = "실전 모드: 첫 재생 후 5초 이내 1회 다시 듣기 가능";
      hint.className = "replay-rule-hint";
    } else if (state.hearCount === 1 && !state.replayWindowExpired) {
      playBtn.disabled = false;
      const secTxt = countdownSec !== null ? `${countdownSec.toFixed(1)}초` : "5.0초";
      playBtn.innerHTML = `🔊 다시 듣기 (1회 남음 · ${secTxt}) <kbd>R</kbd>`;
      hint.textContent = `실전 5초 룰 작동 중! 다시 들으려면 ${secTxt} 안에 누르세요.`;
      hint.className = "replay-rule-hint countdown";
    } else {
      playBtn.disabled = !state.finishedRecordingCurrent;
      playBtn.innerHTML = state.finishedRecordingCurrent
        ? `🔊 질문 다시 들어보기 <kbd>R</kbd>`
        : `🔒 다시 듣기 종료 (${state.hearCount}/2회)`;
      hint.textContent = state.finishedRecordingCurrent
        ? "녹음 완료 — 자유롭게 다시 들어볼 수 있습니다."
        : "실전 재청취 기회가 끝났습니다. 바로 답변을 시작하세요!";
      hint.className = "replay-rule-hint";
    }
  }

  function triggerEvaSpeak() {
    const q = getCurrentQuestion();
    if (!q || AudioBooth.isRecording()) return;

    if (state.evaMode && !state.finishedRecordingCurrent) {
      if (state.hearCount >= 2 || state.replayWindowExpired) {
        showToast("실전 에바 모드에서는 최대 2회(5초 내 재청취)만 들을 수 있습니다.");
        return;
      }
    }

    AudioBooth.clearReplayCountdown();
    state.isReplayCountdown = false;
    state.hearCount += 1;
    state.isEvaSpeaking = true;
    updateEvaControlsState();

    AudioBooth.speakPrompt(q.promptEn, {
      rate: state.ttsRate,
      onStart: () => {
        state.isEvaSpeaking = true;
        updateEvaControlsState();
      },
      onEnd: () => {
        state.isEvaSpeaking = false;

        if (state.finishedRecordingCurrent || !state.evaMode) {
          updateEvaControlsState();
          if (!state.finishedRecordingCurrent && state.autoRecord && state.hearCount === 1) {
            beginAnswerRecording();
          }
          return;
        }

        // Eva Mode post-prompt flow
        if (state.hearCount === 1) {
          state.isReplayCountdown = true;
          AudioBooth.startReplayCountdown(
            5.0,
            (remainSec) => {
              updateEvaControlsState(remainSec);
            },
            () => {
              state.isReplayCountdown = false;
              state.replayWindowExpired = true;
              updateEvaControlsState();
              if (state.autoRecord && !AudioBooth.isRecording() && !state.finishedRecordingCurrent) {
                beginAnswerRecording();
              }
            }
          );
        } else {
          // Finished 2nd replay -> straight to recording if autoRecord enabled
          state.replayWindowExpired = true;
          updateEvaControlsState();
          if (state.autoRecord && !AudioBooth.isRecording() && !state.finishedRecordingCurrent) {
            beginAnswerRecording();
          }
        }
      }
    });
  }

  // ==================== Recording & Pacemaker Flow ====================
  function resetWaveformBars() {
    const spans = document.querySelectorAll("#waveformBars span");
    spans.forEach((s) => {
      s.style.height = "5px";
      s.classList.remove("active-voice");
    });
  }

  function updateWaveformBars(rmsLevel, isSpeaking) {
    const spans = document.querySelectorAll("#waveformBars span");
    const count = spans.length;
    spans.forEach((s, idx) => {
      const centerDist = Math.abs(idx - (count - 1) / 2) / (count / 2);
      const waveFactor = Math.max(0.2, 1 - centerDist * 0.65);
      const jitter = 0.75 + Math.random() * 0.45;
      const h = Math.max(4, Math.min(30, Math.round(rmsLevel * 30 * waveFactor * jitter)));
      s.style.height = `${h}px`;
      s.classList.toggle("active-voice", isSpeaking);
    });
  }

  async function beginAnswerRecording() {
    const q = getCurrentQuestion();
    if (!q || AudioBooth.isRecording()) return;

    AudioBooth.clearReplayCountdown();
    state.isReplayCountdown = false;
    $("micErrorBanner").classList.add("hidden");
    $("postReviewCard").classList.add("hidden");

    try {
      await AudioBooth.startRecording({
        onStart: () => {
          $("recorderCard").classList.add("is-recording");
          $("recordToggleBtn").classList.add("recording");
          $("recordBtnIcon").textContent = "⏹️";
          $("recordBtnText").innerHTML = `답변 종료 및 자동 저장 <kbd>Space</kbd>`;
          updateEvaControlsState();
        },
        onTick: (tick) => {
          const [minSec, maxSec] = q.targetSec || [60, 95];
          $("elapsedClock").textContent = formatSecClock(tick.elapsedSec);

          const pct = Math.min(100, (tick.elapsedSec / 140) * 100);
          const fill = $("pacemakerFill");
          fill.style.width = `${pct}%`;
          if (tick.elapsedSec >= minSec && tick.elapsedSec <= maxSec + 10) {
            fill.className = "pacemaker-fill in-golden";
          } else if (tick.elapsedSec > maxSec + 10) {
            fill.className = "pacemaker-fill over-time";
          } else {
            fill.className = "pacemaker-fill";
          }

          updateWaveformBars(tick.rmsLevel, tick.isSpeaking);

          const silHint = $("liveSilenceHint");
          if (tick.isSpeaking) {
            silHint.textContent = "🗣️ 발화 감지 중";
            silHint.className = "pause-pill";
          } else if (tick.currentSilenceSec >= 3.0) {
            silHint.textContent = `⚠️ 침묵 지속 중 (${tick.currentSilenceSec.toFixed(1)}s)`;
            silHint.className = "pause-pill pause-alert";
          } else if (tick.currentSilenceSec >= 1.5) {
            silHint.textContent = `무음 ${tick.currentSilenceSec.toFixed(1)}s`;
            silHint.className = "pause-pill silence-warn";
          } else {
            silHint.textContent = "호흡 중";
            silHint.className = "pause-pill";
          }

          const pBadge = $("pauseCounterBadge");
          pBadge.innerHTML = `⏸️ 3초+ 침묵: <strong>${tick.pauseCount}회</strong> (${tick.pauseTotalSec.toFixed(1)}s)`;
          pBadge.classList.toggle("pause-alert", tick.pauseCount > 0);
        },
        onStop: async (result) => {
          $("recorderCard").classList.remove("is-recording");
          $("recordToggleBtn").classList.remove("recording");
          $("recordBtnIcon").textContent = "🎙️";
          $("recordBtnText").innerHTML = `다시 녹음 시작 <kbd>Space</kbd>`;
          resetWaveformBars();

          await handleRecordingSaved(q, result);
        },
        onError: (err) => {
          const banner = $("micErrorBanner");
          banner.textContent = `⚠️ 마이크 오류: ${
            err.message || "마이크 접근 권한을 확인해 주세요. (모바일 접속 시 HTTPS 주소 필요)"
          }`;
          banner.classList.remove("hidden");
        }
      });
    } catch (_) {}
  }

  async function handleRecordingSaved(q, recResult) {
    state.finishedRecordingCurrent = true;
    renderPromptVisibility();
    updateEvaControlsState();

    const savedMeta = await ComboStorage.saveRecording(recResult.blob, {
      questionId: q.id,
      category: q.category,
      topicId: q.topicId,
      topicSlug: q.topicSlug,
      topicKo: q.topicKo,
      topicIcon: q.topicIcon,
      slot: q.slot,
      slotShort: q.slotShort,
      slotLabel: q.slotLabel,
      promptEn: q.promptEn,
      promptKo: q.promptKo,
      sessionMode: q.sessionMode,
      sessionTitle: q.sessionTitle,
      comboIndex: q.comboIndex,
      comboTotal: q.comboTotal,
      durationSec: recResult.durationSec,
      initialReactionSec: recResult.initialReactionSec,
      pauseCount: recResult.pauseCount,
      pauseTotalSec: recResult.pauseTotalSec,
      mimeType: recResult.mimeType,
      rating: "unrated",
      memo: ""
    });

    state.currentSavedMeta = savedMeta;
    state.sessionResults[state.currentIndex] = savedMeta;

    await refreshRecordingsState();
    renderStepperAndBlueprint();
    showPostReviewCard(savedMeta, recResult.blob);
  }

  function showPostReviewCard(meta, blob) {
    revokeCurrentPreviewUrl();
    state.currentObjectUrl = URL.createObjectURL(blob);

    $("savedFileNameText").textContent = meta.fileName;
    $("savedWhereTag").textContent = meta.savedOnPc
      ? "💻 PC 폴더 자동저장 완료 + 앱 보관함"
      : "📱 스마트폰/브라우저 보관함 저장 완료";

    const player = $("instantAudioPlayer");
    player.src = state.currentObjectUrl;
    player.playbackRate = state.instantSpeed;

    document.querySelectorAll("#postRatingBtns .rating-choice").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.rating === meta.rating);
    });

    $("postMemoInput").value = meta.memo || "";

    const isLast = state.currentIndex >= state.deck.length - 1;
    $("nextComboStepBtn").innerHTML = isLast
      ? `🎉 세트 완료 · 요약 보기 <kbd>Enter</kbd>`
      : `다음 문항으로 이동 (${state.currentIndex + 2}/${state.deck.length}) ➡️ <kbd>Enter</kbd>`;

    renderPrevCompareBox(meta);
    $("postReviewCard").classList.remove("hidden");
  }

  function ratingEmoji(rating) {
    if (rating === "green") return "🟢";
    if (rating === "yellow") return "🟡";
    if (rating === "red") return "🔴";
    return "⚪";
  }

  function renderPrevCompareBox(currentMeta) {
    const box = $("prevCompareBox");
    const listWrap = $("prevAttemptsMiniList");
    const deltaBadge = $("prevDeltaBadge");
    state.compareTargetOlder = null;

    if (!currentMeta || !currentMeta.questionId) {
      box.classList.add("hidden");
      return;
    }

    const prevAsc = state.recordings
      .filter((r) => r.questionId === currentMeta.questionId && r.id !== currentMeta.id)
      .sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));

    if (prevAsc.length === 0) {
      box.classList.add("hidden");
      return;
    }

    const prevLatest = prevAsc[prevAsc.length - 1];
    state.compareTargetOlder = prevLatest;

    const durDiff = Number((Number(currentMeta.durationSec || 0) - Number(prevLatest.durationSec || 0)).toFixed(1));
    const pauseDiff = Number(currentMeta.pauseCount || 0) - Number(prevLatest.pauseCount || 0);
    const durSign = durDiff >= 0 ? `+${durDiff}` : `${durDiff}`;
    const pauseSign = pauseDiff > 0 ? `+${pauseDiff}` : `${pauseDiff}`;

    deltaBadge.textContent = `${prevAsc.length + 1}회차 도전 · 직전 대비 발화 ${durSign}초 / 침묵 ${pauseSign}회`;

    listWrap.innerHTML = "";
    // Show up to 3 most recent previous attempts (newest previous first)
    const recentPrev = prevAsc.slice(-3).reverse();
    recentPrev.forEach((pItem) => {
      const attemptNo = prevAsc.indexOf(pItem) + 1;
      const row = document.createElement("div");
      row.className = "prev-mini-row";
      row.innerHTML = `
        <div>
          <strong>#${attemptNo}회차 ${ratingEmoji(pItem.rating)}</strong>
          <span> · ${escapeHtml(String(pItem.createdAtLocal || pItem.createdAt || "").slice(0, 16))}</span>
          <span> · ⏱️ ${Number(pItem.durationSec || 0).toFixed(1)}초 (침묵 ${pItem.pauseCount || 0}회)</span>
          ${pItem.memo ? `<span style="color:#b45309;"> · 📝 ${escapeHtml(pItem.memo)}</span>` : ""}
        </div>
        <div class="prev-mini-audio-wrap" style="display:flex; align-items:center; gap:6px;">
          <button type="button" class="btn btn-secondary btn-sm js-play-prev">▶️ #${attemptNo}회차 듣기</button>
        </div>
      `;

      row.querySelector(".js-play-prev").addEventListener("click", async () => {
        const wrap = row.querySelector(".prev-mini-audio-wrap");
        let audio = wrap.querySelector("audio");
        if (!audio) {
          const playInfo = await ComboStorage.getAudioPlaybackUrl(pItem);
          if (!playInfo) {
            showToast("이전 녹음 오디오를 불러올 수 없습니다.");
            return;
          }
          if (playInfo.revokeNeeded) {
            state.tempPreviewUrls.push(playInfo.url);
          }
          audio = document.createElement("audio");
          audio.controls = true;
          audio.src = playInfo.url;
          wrap.innerHTML = "";
          wrap.appendChild(audio);
        }
        audio.playbackRate = state.instantSpeed;
        audio.play().catch(() => {});
      });

      listWrap.appendChild(row);
    });

    box.classList.remove("hidden");
  }

  async function applySelfRating(rating) {
    if (!state.currentSavedMeta) return;
    const memoVal = $("postMemoInput").value.trim();
    const updated = await ComboStorage.updateRecordingMeta(state.currentSavedMeta.id, {
      rating,
      memo: memoVal
    });
    if (updated) {
      state.currentSavedMeta = updated;
      state.sessionResults[state.currentIndex] = updated;
      $("savedFileNameText").textContent = updated.fileName;
    }

    document.querySelectorAll("#postRatingBtns .rating-choice").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.rating === rating);
    });

    await refreshRecordingsState();
    renderStepperAndBlueprint();

    const label =
      rating === "green"
        ? "🟢 스무스함"
        : rating === "yellow"
        ? "🟡 살짝 버벅임 (복습 가중치 반영)"
        : "🔴 멘붕 (약점 최우선 출제 등록)";
    showToast(`${label} 저장 완료!`);
  }

  async function advanceToNextQuestionOrSummary() {
    if (AudioBooth.isRecording()) return;

    // Auto-save typed memo if user didn't click save button
    if (state.currentSavedMeta) {
      const typedMemo = $("postMemoInput").value.trim();
      if (typedMemo !== (state.currentSavedMeta.memo || "")) {
        const up = await ComboStorage.updateRecordingMeta(state.currentSavedMeta.id, {
          memo: typedMemo
        });
        if (up) state.currentSavedMeta = up;
        await refreshRecordingsState();
      }
    }

    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex += 1;
      loadCurrentQuestionIntoBooth(true);
    } else {
      showComboCompletionSummary();
    }
  }

  function showComboCompletionSummary() {
    AudioBooth.abortAll();
    $("postReviewCard").classList.add("hidden");
    $("recorderCard").classList.add("hidden");

    const listEl = $("comboSummaryList");
    listEl.innerHTML = "";
    let recordedCnt = 0;

    state.deck.forEach((q, idx) => {
      const res = state.sessionResults[idx];
      if (res) recordedCnt += 1;
      const badge = !res
        ? "⏭️ 건너뜀"
        : res.rating === "green"
        ? "🟢 스무스"
        : res.rating === "yellow"
        ? "🟡 버벅임"
        : res.rating === "red"
        ? "🔴 멘붕"
        : "⚪ 미평가";
      const dur = res ? `${res.durationSec}초 · 침묵 ${res.pauseCount}회` : "-";

      const row = document.createElement("div");
      row.className = "summary-row";
      row.innerHTML = `
        <div>
          <strong>Q${idx + 1}. [${escapeHtml(q.topicKo)} · ${escapeHtml(q.slotShort)}]</strong>
          <div class="muted-desc">${escapeHtml(q.promptEn)}</div>
        </div>
        <div style="text-align:right; white-space:nowrap;">
          <div><strong>${badge}</strong></div>
          <div class="rec-date">${dur}</div>
        </div>
      `;
      listEl.appendChild(row);
    });

    $("comboSummarySubtitle").textContent = `총 ${state.deck.length}문항 중 ${recordedCnt}문항 녹음 저장 완료`;
    $("comboSummaryCard").classList.remove("hidden");
  }

  // ==================== Archive View ====================
  function getFilteredArchiveItems() {
    const qLower = state.archiveSearch.trim().toLowerCase();
    return state.recordings.filter((r) => {
      if (state.archiveRatingFilter !== "all" && (r.rating || "unrated") !== state.archiveRatingFilter) {
        return false;
      }
      if (state.archiveTopicFilter !== "all" && r.topicId !== state.archiveTopicFilter) {
        return false;
      }
      if (qLower) {
        const hay = `${r.questionId || ""} ${r.topicKo || ""} ${r.promptEn || ""} ${r.promptKo || ""} ${r.memo || ""} ${r.fileName || ""}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }

  function syncArchiveViewModeButtons() {
    document.querySelectorAll("#archiveViewModeBtns .vm-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.vmode === state.archiveViewMode);
    });
  }

  function buildQuestionGroups() {
    const map = new Map();
    state.recordings.forEach((r) => {
      const key = r.questionId || r.promptEn || r.id;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(r);
    });

    const qLower = state.archiveSearch.trim().toLowerCase();
    const groups = [];

    for (const [key, list] of map.entries()) {
      const attemptsAsc = [...list].sort((a, b) =>
        String(a.createdAt || "").localeCompare(String(b.createdAt || ""))
      );
      const latest = attemptsAsc[attemptsAsc.length - 1];

      if (state.archiveTopicFilter !== "all" && latest.topicId !== state.archiveTopicFilter) {
        continue;
      }
      if (
        state.archiveRatingFilter !== "all" &&
        (latest.rating || "unrated") !== state.archiveRatingFilter
      ) {
        continue;
      }
      if (qLower) {
        const anyMatch = attemptsAsc.some((it) => {
          const hay = `${it.questionId || ""} ${it.topicKo || ""} ${it.promptEn || ""} ${it.promptKo || ""} ${it.memo || ""} ${it.fileName || ""}`.toLowerCase();
          return hay.includes(qLower);
        });
        if (!anyMatch) continue;
      }

      groups.push({
        key,
        latest,
        attemptsAsc
      });
    }

    groups.sort((a, b) =>
      String(b.latest.createdAt || "").localeCompare(String(a.latest.createdAt || ""))
    );
    return groups;
  }

  function getVisibleArchiveRecordings() {
    if (state.archiveViewMode === "grouped") {
      const out = [];
      buildQuestionGroups().forEach((g) => {
        out.push(...[...g.attemptsAsc].reverse());
      });
      return out;
    }
    return getFilteredArchiveItems();
  }

  function bindRecordingRowControls(card, item) {
    // Play Audio Handler
    card.querySelector(".js-play-rec").addEventListener("click", async () => {
      const slot = card.querySelector(".rec-player-slot");
      let audio = slot.querySelector("audio");
      if (!audio) {
        const playInfo = await ComboStorage.getAudioPlaybackUrl(item);
        if (!playInfo) {
          showToast("오디오 데이터를 불러올 수 없습니다.");
          return;
        }
        audio = document.createElement("audio");
        audio.controls = true;
        audio.src = playInfo.url;
        slot.appendChild(audio);
      }
      audio.playbackRate = state.archiveSpeed;
      audio.play().catch(() => {});
    });

    // Inline Rating Change
    card.querySelectorAll(".mini-rate-btn").forEach((rBtn) => {
      rBtn.addEventListener("click", async () => {
        const newRate = rBtn.dataset.r;
        await ComboStorage.updateRecordingMeta(item.id, { rating: newRate });
        await refreshRecordingsState();
        renderArchiveView();
        showToast("자가 평가 등급과 파일명이 업데이트되었습니다.");
      });
    });

    // Edit Memo
    card.querySelector(".js-edit-memo").addEventListener("click", async () => {
      const nextMemo = window.prompt("이 답변의 복습 메모를 입력하세요:", item.memo || "");
      if (nextMemo === null) return;
      await ComboStorage.updateRecordingMeta(item.id, { memo: nextMemo.trim() });
      await refreshRecordingsState();
      renderArchiveView();
    });

    // Gemini Coaching Prep
    card.querySelector(".js-gemini-prep").addEventListener("click", async () => {
      await prepareItemForGemini(item, true);
    });

    // Retry Exact Question in Booth (optional on subcard)
    const retryBtn = card.querySelector(".js-retry-q");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        if (!item.questionId) return;
        switchTab("boothView");
        startNewSession(true, {
          mode: "single_question",
          specificQuestionId: item.questionId,
          allQuestions: getAllQuestions(),
          topicsMeta: OPIC_DB.TOPICS,
          recordings: state.recordings
        });
      });
    }

    // Individual Download
    card.querySelector(".js-dl-rec").addEventListener("click", async () => {
      const blob = await ComboStorage.getRecordingBlob(item);
      if (!blob) {
        showToast("다운로드할 오디오를 찾을 수 없습니다.");
        return;
      }
      triggerBlobDownload(blob, item.fileName || "opic_recording.wav");
    });

    // Delete
    card.querySelector(".js-del-rec").addEventListener("click", async () => {
      if (!window.confirm(`이 녹음 파일(${item.fileName})을 삭제할까요?`)) return;
      await ComboStorage.deleteRecording(item.id);
      await refreshRecordingsState();
      renderArchiveView();
      showToast("삭제되었습니다.");
    });
  }

  function renderArchiveView() {
    syncArchiveViewModeButtons();
    const container = $("archiveListContainer");

    if (state.archiveViewMode === "grouped") {
      renderGroupedArchiveView(container);
      return;
    }

    const items = getFilteredArchiveItems();
    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-box">
          <h3>조건에 맞는 녹음 파일이 없습니다</h3>
          <p class="muted-desc">실전 부스에서 콤보 답변을 녹음하면 자동으로 이곳에 정리됩니다.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("div");
      const rateKey = item.rating || "unrated";
      card.className = `rec-item-card rate-${rateKey}`;

      const locBadge = item.savedOnPc ? "💻 PC폴더" : "📱 브라우저";
      const memoHtml = item.memo
        ? `<div class="rec-memo-line">📝 <strong>복습 메모:</strong> ${escapeHtml(item.memo)}</div>`
        : "";

      card.innerHTML = `
        <div class="rec-top-row">
          <div class="rec-meta-tags">
            <span class="chip chip-topic">${escapeHtml(item.topicIcon || "🎙️")} ${escapeHtml(item.topicKo || item.topicSlug)}</span>
            <span class="chip chip-slot">${escapeHtml(item.slotLabel || item.slotShort)}</span>
            <span>⏱️ ${Number(item.durationSec || 0).toFixed(1)}초</span>
            <span>⏸️ 3초+ 침묵 ${item.pauseCount || 0}회</span>
            <span class="chip chip-prev">${locBadge}</span>
          </div>
          <span class="rec-date">${escapeHtml(String(item.createdAtLocal || item.createdAt || "").slice(0, 16))}</span>
        </div>

        <div class="rec-prompt-text">${escapeHtml(item.promptEn || "")}</div>
        ${memoHtml}
        <div class="muted-desc" style="margin-bottom:6px;">📄 파일명: <code>${escapeHtml(item.fileName || "")}</code></div>

        <div class="rec-player-slot" data-player-slot="${escapeHtml(item.id)}"></div>

        <div class="rec-controls-row">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm js-play-rec">▶️ ${state.archiveSpeed}x 재생</button>
            <div class="rec-inline-rate">
              <button type="button" class="mini-rate-btn ${rateKey === "green" ? "selected" : ""}" data-r="green">🟢</button>
              <button type="button" class="mini-rate-btn ${rateKey === "yellow" ? "selected" : ""}" data-r="yellow">🟡</button>
              <button type="button" class="mini-rate-btn ${rateKey === "red" ? "selected" : ""}" data-r="red">🔴</button>
            </div>
            <button type="button" class="btn btn-ghost btn-sm js-edit-memo">📝 메모 수정</button>
          </div>

          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-gemini btn-sm js-gemini-prep" title="Gemini 첨부용 WAV 변환 확인 및 맞춤 교정 프롬프트 복사">✨ Gemini 교정 복사</button>
            <button type="button" class="btn btn-secondary btn-sm js-retry-q">🎙️ 이 문항 재도전</button>
            <button type="button" class="btn btn-ghost btn-sm js-dl-rec">⬇️ 다운로드</button>
            <button type="button" class="btn btn-ghost btn-sm js-del-rec">🗑️</button>
          </div>
        </div>
      `;

      bindRecordingRowControls(card, item);
      container.appendChild(card);
    });
  }

  function renderGroupedArchiveView(container) {
    const groups = buildQuestionGroups();
    if (groups.length === 0) {
      container.innerHTML = `
        <div class="empty-box">
          <h3>조건에 맞는 질문별 녹음 기록이 없습니다</h3>
          <p class="muted-desc">같은 질문을 여러 번 연습하면 1회차 → 2회차 → 3회차 성장 기록이 이곳에 하나로 묶입니다.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = "";
    groups.forEach((g) => {
      const { latest, attemptsAsc } = g;
      const totalTries = attemptsAsc.length;
      const trailStr = attemptsAsc.map((a) => ratingEmoji(a.rating)).join(" → ");

      const groupEl = document.createElement("div");
      groupEl.className = "q-group-card";

      let compareControlsHtml = "";
      if (totalTries >= 2) {
        const olderOptions = attemptsAsc
          .slice(0, -1)
          .map((a, i) => {
            const selectedAttr = i === totalTries - 2 ? "selected" : "";
            return `<option value="${escapeHtml(a.id)}" ${selectedAttr}>#${i + 1}회차 (${ratingEmoji(a.rating)} ${Number(a.durationSec || 0).toFixed(0)}s)</option>`;
          })
          .join("");

        compareControlsHtml = `
          <div style="display:inline-flex; align-items:center; gap:5px; flex-wrap:wrap;">
            <select class="input-select compact js-older-select" title="최신 답변과 비교할 이전 회차 선택">
              ${olderOptions}
            </select>
            <button type="button" class="btn btn-gemini btn-sm js-group-compare">
              ✨ vs #${totalTries}회차(최신) Gemini 비교 교정
            </button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm js-prune-old" title="가장 최근 녹음 1개만 남기고 이전 회차들을 일괄 삭제합니다">
            🧹 최신 1개만 남기고 정리
          </button>
        `;
      }

      groupEl.innerHTML = `
        <div class="q-group-header">
          <div class="q-chips">
            <span class="chip chip-topic">${escapeHtml(latest.topicIcon || "🎙️")} ${escapeHtml(latest.topicKo || latest.topicSlug)}</span>
            <span class="chip chip-slot">${escapeHtml(latest.slotLabel || latest.slotShort)}</span>
          </div>
          <span class="q-group-trail">누적 ${totalTries}회 도전: ${trailStr}</span>
        </div>

        <div class="q-group-prompt">${escapeHtml(latest.promptEn || "")}</div>
        ${latest.promptKo ? `<div class="q-group-ko">${escapeHtml(latest.promptKo)}</div>` : ""}

        <div class="q-group-actions">
          <button type="button" class="btn btn-primary btn-sm js-group-retry">
            🎙️ 새 회차(${totalTries + 1}회차) 재도전
          </button>
          ${compareControlsHtml}
          <button type="button" class="btn btn-ghost btn-sm js-delete-group" style="margin-left:auto;">
            🗑️ 이 문항 기록 전체 삭제 (${totalTries}건)
          </button>
        </div>

        <div class="q-attempts-stack"></div>
      `;

      // Group Retry
      groupEl.querySelector(".js-group-retry").addEventListener("click", () => {
        if (!latest.questionId) return;
        switchTab("boothView");
        startNewSession(true, {
          mode: "single_question",
          specificQuestionId: latest.questionId,
          allQuestions: getAllQuestions(),
          topicsMeta: OPIC_DB.TOPICS,
          recordings: state.recordings
        });
      });

      // Group Compare (Older vs Latest)
      const cmpBtn = groupEl.querySelector(".js-group-compare");
      if (cmpBtn) {
        cmpBtn.addEventListener("click", async () => {
          const olderSel = groupEl.querySelector(".js-older-select");
          const olderId = olderSel ? olderSel.value : attemptsAsc[attemptsAsc.length - 2].id;
          const olderItem = attemptsAsc.find((x) => x.id === olderId) || attemptsAsc[0];
          const olderNo = attemptsAsc.indexOf(olderItem) + 1;
          await prepareCompareForGemini(olderItem, latest, olderNo, totalTries, true);
        });
      }

      // Prune Older Attempts (Keep Latest Only)
      const pruneBtn = groupEl.querySelector(".js-prune-old");
      if (pruneBtn) {
        pruneBtn.addEventListener("click", async () => {
          const oldItems = attemptsAsc.slice(0, -1);
          if (
            !window.confirm(
              `최신 #${totalTries}회차 녹음 1개만 남기고 이전 녹음 ${oldItems.length}건을 일괄 삭제할까요?`
            )
          ) {
            return;
          }
          for (const oldIt of oldItems) {
            await ComboStorage.deleteRecording(oldIt.id);
          }
          await refreshRecordingsState();
          renderArchiveView();
          showToast(`이전 녹음 ${oldItems.length}건이 깔끔하게 정리되었습니다.`);
        });
      }

      // Delete All Attempts of This Question
      groupEl.querySelector(".js-delete-group").addEventListener("click", async () => {
        if (
          !window.confirm(
            `이 질문에 대한 모든 녹음 기록(${totalTries}건)을 한 번에 삭제할까요?`
          )
        ) {
          return;
        }
        for (const it of attemptsAsc) {
          await ComboStorage.deleteRecording(it.id);
        }
        await refreshRecordingsState();
        renderArchiveView();
        showToast(`${totalTries}건의 녹음이 모두 삭제되었습니다.`);
      });

      // Render Individual Attempts (Newest on Top)
      const stack = groupEl.querySelector(".q-attempts-stack");
      [...attemptsAsc].reverse().forEach((item) => {
        const attemptNo = attemptsAsc.indexOf(item) + 1;
        const isLatest = attemptNo === totalTries;
        const rateKey = item.rating || "unrated";
        const locBadge = item.savedOnPc ? "💻 PC" : "📱 앱";
        const memoHtml = item.memo
          ? `<div class="rec-memo-line" style="margin-top:6px;">📝 <strong>메모:</strong> ${escapeHtml(item.memo)}</div>`
          : "";

        const sub = document.createElement("div");
        sub.className = `attempt-subcard ${isLatest ? "is-latest" : ""}`;
        sub.innerHTML = `
          <div class="rec-top-row" style="margin-bottom:4px;">
            <div class="rec-meta-tags">
              <span class="attempt-num-badge">#${attemptNo}회차${isLatest ? " · 최신" : ""}</span>
              <span>${ratingEmoji(rateKey)}</span>
              <span>⏱️ ${Number(item.durationSec || 0).toFixed(1)}초</span>
              <span>⏸️ 침묵 ${item.pauseCount || 0}회 (${Number(item.pauseTotalSec || 0).toFixed(1)}s)</span>
              <span class="chip chip-prev">${locBadge}</span>
            </div>
            <span class="rec-date">${escapeHtml(String(item.createdAtLocal || item.createdAt || "").slice(0, 16))}</span>
          </div>
          <div class="muted-desc">📄 <code>${escapeHtml(item.fileName || "")}</code></div>
          ${memoHtml}
          <div class="rec-player-slot" data-player-slot="${escapeHtml(item.id)}"></div>
          <div class="rec-controls-row" style="margin-top:6px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm js-play-rec">▶️ ${state.archiveSpeed}x 재생</button>
              <div class="rec-inline-rate">
                <button type="button" class="mini-rate-btn ${rateKey === "green" ? "selected" : ""}" data-r="green">🟢</button>
                <button type="button" class="mini-rate-btn ${rateKey === "yellow" ? "selected" : ""}" data-r="yellow">🟡</button>
                <button type="button" class="mini-rate-btn ${rateKey === "red" ? "selected" : ""}" data-r="red">🔴</button>
              </div>
              <button type="button" class="btn btn-ghost btn-sm js-edit-memo">📝 메모</button>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-gemini btn-sm js-gemini-prep">✨ 단독 교정 복사</button>
              <button type="button" class="btn btn-ghost btn-sm js-dl-rec">⬇️</button>
              <button type="button" class="btn btn-ghost btn-sm js-del-rec">🗑️</button>
            </div>
          </div>
        `;

        bindRecordingRowControls(sub, item);
        stack.appendChild(sub);
      });

      container.appendChild(groupEl);
    });
  }

  // ==================== Survey & Question Bank View ====================
  function renderSurveySelector() {
    const presetWrap = $("surveyPresetBtns");
    presetWrap.innerHTML = "";

    OPIC_DB.SURVEY_PRESETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary btn-sm";
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.selectedSurveyTopics = [...p.topics];
        savePrefs();
        renderSurveySelector();
        showToast(`'${p.label}' 서베이 구성이 적용되었습니다.`);
      });
      presetWrap.appendChild(btn);
    });

    const grid = $("surveyTopicsGrid");
    grid.innerHTML = "";
    const surveyTopics = OPIC_DB.TOPICS.filter((t) => t.category === "survey");

    surveyTopics.forEach((t) => {
      const checked = state.selectedSurveyTopics.includes(t.id);
      const div = document.createElement("div");
      div.className = `survey-topic-card ${checked ? "checked" : ""}`;
      div.innerHTML = `
        <label class="st-label">
          <input type="checkbox" value="${t.id}" ${checked ? "checked" : ""} />
          <span>${t.icon} ${escapeHtml(t.ko)}</span>
        </label>
        <button type="button" class="btn btn-ghost btn-sm js-drill-topic" title="이 주제로 바로 3콤보 연습">
          🎲 3콤보
        </button>
      `;

      div.querySelector("input").addEventListener("change", (e) => {
        if (e.target.checked) {
          if (!state.selectedSurveyTopics.includes(t.id)) {
            state.selectedSurveyTopics.push(t.id);
          }
        } else {
          if (state.selectedSurveyTopics.length <= 1) {
            e.target.checked = true;
            showToast("최소 1개 이상의 서베이 주제를 선택해 주세요.");
            return;
          }
          state.selectedSurveyTopics = state.selectedSurveyTopics.filter((id) => id !== t.id);
        }
        savePrefs();
        renderSurveySelector();
      });

      div.querySelector(".js-drill-topic").addEventListener("click", () => {
        state.sessionMode = "combo_3";
        state.poolFilter = "specific_topic";
        state.specificTopicId = t.id;
        savePrefs();
        syncLauncherControlsUI();
        switchTab("boothView");
        startNewSession(true);
      });

      grid.appendChild(div);
    });
  }

  function renderQuestionBankList() {
    const allQs = getAllQuestions();
    $("bankTotalCount").textContent = String(allQs.length);

    const kw = state.bankSearch.trim().toLowerCase();
    const filtered = allQs.filter((q) => {
      if (state.bankCategoryFilter === "custom") {
        if (!q.isCustom) return false;
      } else if (state.bankCategoryFilter !== "all" && q.category !== state.bankCategoryFilter) {
        return false;
      }
      if (state.bankTopicFilter !== "all" && q.topicId !== state.bankTopicFilter) {
        return false;
      }
      if (state.bankSlotFilter !== "all" && q.slot !== state.bankSlotFilter) {
        return false;
      }
      if (kw) {
        const hay = `${q.topicKo} ${q.promptEn} ${q.promptKo || ""} ${q.tip || ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const listWrap = $("bankQuestionsList");
    if (filtered.length === 0) {
      listWrap.innerHTML = `<div class="empty-box"><p>검색 조건에 해당하는 기출 문항이 없습니다.</p></div>`;
      return;
    }

    listWrap.innerHTML = "";
    filtered.forEach((q) => {
      const st = state.statsMap[q.id];
      const stBadge = st
        ? st.latestRating === "red"
          ? `🔴 멘붕 (${st.attemptCount}회)`
          : st.latestRating === "yellow"
          ? `🟡 버벅임 (${st.attemptCount}회)`
          : st.latestRating === "green"
          ? `🟢 스무스 (${st.attemptCount}회)`
          : `⚪ ${st.attemptCount}회`
        : "미응시";

      const el = document.createElement("div");
      el.className = "bank-q-card";
      el.innerHTML = `
        <div class="bank-q-top">
          <div class="q-chips">
            <span class="chip chip-topic">${escapeHtml(q.topicIcon)} ${escapeHtml(q.topicKo)}</span>
            <span class="chip chip-slot">${escapeHtml(q.slotLabel)}</span>
            <span class="chip chip-prev">${stBadge}</span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${st && st.attemptCount > 0 ? `<button type="button" class="btn btn-secondary btn-sm js-jump-history">🗂️ 녹음 ${st.attemptCount}건 보기</button>` : ""}
            <button type="button" class="btn btn-ghost btn-sm js-tts-preview">🔊 발음 듣기</button>
            <button type="button" class="btn btn-primary btn-sm js-practice-this">🎙️ 연습하기</button>
            ${q.isCustom ? `<button type="button" class="btn btn-ghost btn-sm js-del-custom">🗑️</button>` : ""}
          </div>
        </div>
        <div class="bank-q-en">${escapeHtml(q.promptEn)}</div>
        ${q.promptKo ? `<div class="bank-q-ko">${escapeHtml(q.promptKo)}</div>` : ""}
        ${q.tip ? `<div class="bank-q-tip">💡 ${escapeHtml(q.tip)}</div>` : ""}
      `;

      const jumpHistBtn = el.querySelector(".js-jump-history");
      if (jumpHistBtn) {
        jumpHistBtn.addEventListener("click", () => {
          state.archiveViewMode = "grouped";
          state.archiveRatingFilter = "all";
          state.archiveTopicFilter = "all";
          state.archiveSearch = q.id;
          $("archiveSearchInput").value = state.archiveSearch;
          document.querySelectorAll("#archiveRatingPills .rf-pill").forEach((b) =>
            b.classList.toggle("active", b.dataset.rf === "all")
          );
          $("archiveTopicFilter").value = "all";
          switchTab("archiveView");
        });
      }

      el.querySelector(".js-tts-preview").addEventListener("click", () => {
        AudioBooth.speakPrompt(q.promptEn, { rate: state.ttsRate });
      });

      el.querySelector(".js-practice-this").addEventListener("click", () => {
        switchTab("boothView");
        startNewSession(true, {
          mode: "single_question",
          specificQuestionId: q.id,
          allQuestions: getAllQuestions(),
          topicsMeta: OPIC_DB.TOPICS,
          recordings: state.recordings
        });
      });

      const delBtn = el.querySelector(".js-del-custom");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          state.customQuestions = await ComboStorage.deleteCustomQuestion(q.id);
          renderQuestionBankList();
          showToast("커스텀 문항이 삭제되었습니다.");
        });
      }

      listWrap.appendChild(el);
    });
  }

  // ==================== Navigation & Utilities ====================
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll("#mainNavTabs .nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === tabId);
    });

    if (tabId === "archiveView") {
      renderArchiveView();
    } else if (tabId === "bankView") {
      renderSurveySelector();
      renderQuestionBankList();
    }
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      ta.remove();
      return true;
    } catch (_) {
      ta.remove();
      return false;
    }
  }

  function buildGeminiSinglePrompt(meta) {
    const memoLine = meta.memo ? `\n- 내 복습 메모: ${meta.memo}` : "";
    return [
      `첨부한 오디오 파일(${meta.fileName || "답변녹음.wav"})은 아래 오픽(OPIc) 실전 질문에 대한 나의 즉석 영어 답변 녹음이야. 오픽 전문 코치 입장에서 꼼꼼하게 분석·교정해 줘!`,
      ``,
      `[문항 정보]`,
      `- 주제 / 유형: ${meta.topicKo || meta.topicSlug} · ${meta.slotLabel || meta.slotShort} (목표 등급: IH ~ AL)`,
      `- 에바 질문(원문): "${meta.promptEn}"`,
      `- 발화 기록: 총 ${Number(meta.durationSec || 0).toFixed(1)}초 발화 / 3초 이상 침묵 ${meta.pauseCount || 0}회 (${Number(meta.pauseTotalSec || 0).toFixed(1)}초)${memoLine}`,
      ``,
      `[요청 사항]`,
      `1. 🗣️ 내 답변 원문 전사(STT): 내 음성에서 들리는 영어 문장을 그대로 받아적어 줘.`,
      `2. 🛠️ 핵심 교정 포인트: 시제 실수, 문법 오류, 어색한 콩글리시를 [내가 한 표현 → 자연스러운 원어민 표현] 형태로 알기 쉽게 짚어줘.`,
      `3. 📊 예상 등급(IM2~AL) 및 구성·유창성 피드백: 질문 요구사항 충족 여부, 전달력, 침묵/발화량을 평가해 줘.`,
      `4. ✨ 내 스토리 기반 IH~AL 업그레이드 스크립트: 새로운 내용을 창작하지 말고, 내가 녹음에서 말한 원래 에피소드와 의도를 그대로 살려서 입에 잘 붙는 자연스러운 구어체 영어 답변으로 다듬어 줘!`
    ].join("\n");
  }

  function buildGeminiComboPrompt(deck, resultsMap) {
    const recordedEntries = deck
      .map((q, idx) => ({ q, idx, res: resultsMap[idx] }))
      .filter((x) => Boolean(x.res));

    const lines = [
      `첨부한 ${recordedEntries.length}개의 오디오 파일은 오픽(OPIc) 콤보 세트에 대한 나의 연속 답변 녹음이야. 각 파일별로 전사 및 교정을 해주고 전체 세트 관점의 종합 피드백도 부탁해! (목표 등급: IH ~ AL)`,
      ``
    ];

    recordedEntries.forEach(({ q, idx, res }) => {
      lines.push(
        `### Q${idx + 1}. [${q.topicKo} · ${q.slotLabel}] — 파일명: ${res.fileName}`,
        `- 에바 질문: "${q.promptEn}"`,
        `- 발화 시간: ${res.durationSec}초 (3초+ 침묵 ${res.pauseCount}회)${res.memo ? ` / 메모: ${res.memo}` : ""}`,
        ``
      );
    });

    lines.push(
      `[요청 사항]`,
      `1. 각 문항별 내 답변 영어 전사(STT) 및 [내 표현 → 자연스러운 원어민 구어체 표현] 교정`,
      `2. 문항별 시제 일관성(현재 묘사 vs 과거 경험 등) 및 질문 충족도 점검`,
      `3. 내가 말한 원래 에피소드를 그대로 유지해서 다듬은 문항별 IH~AL 모범 스크립트`,
      `4. 세트 전체 종합 예상 등급 및 가장 시급히 고쳐야 할 습관 2가지 요약`
    );
    return lines.join("\n");
  }

  function buildGeminiComparePrompt(olderMeta, newerMeta, olderNo, newerNo) {
    const oldLbl = olderNo ? `#${olderNo}회차` : "이전 시도";
    const newLbl = newerNo ? `#${newerNo}회차(최신)` : "이번 재도전";
    return [
      `첨부한 2개의 오디오 파일은 동일한 오픽(OPIc) 실전 질문에 대해 내가 연습 전후로 녹음한 [${oldLbl}] 답변과 [${newLbl}] 답변이야. 오픽 전문 코치 입장에서 두 답변의 변화를 비교 분석하고 최종 교정해 줘!`,
      ``,
      `[동일 문항 정보]`,
      `- 주제 / 유형: ${newerMeta.topicKo || newerMeta.topicSlug} · ${newerMeta.slotLabel || newerMeta.slotShort} (목표 등급: IH ~ AL)`,
      `- 에바 질문(원문): "${newerMeta.promptEn}"`,
      ``,
      `[비교할 첨부 오디오 2개]`,
      `1️⃣ ${oldLbl} 답변 파일: ${olderMeta.fileName}`,
      `   - 기록: ${Number(olderMeta.durationSec || 0).toFixed(1)}초 발화 / 3초+ 침묵 ${olderMeta.pauseCount || 0}회 (${Number(olderMeta.pauseTotalSec || 0).toFixed(1)}s) / 자가평가 ${ratingEmoji(olderMeta.rating)}${olderMeta.memo ? ` / 메모: ${olderMeta.memo}` : ""}`,
      `2️⃣ ${newLbl} 답변 파일: ${newerMeta.fileName}`,
      `   - 기록: ${Number(newerMeta.durationSec || 0).toFixed(1)}초 발화 / 3초+ 침묵 ${newerMeta.pauseCount || 0}회 (${Number(newerMeta.pauseTotalSec || 0).toFixed(1)}s) / 자가평가 ${ratingEmoji(newerMeta.rating)}${newerMeta.memo ? ` / 메모: ${newerMeta.memo}` : ""}`,
      ``,
      `[요청 사항]`,
      `1. 🗣️ 두 답변 각각의 영어 전사(STT): [${oldLbl}]와 [${newLbl}]에서 내가 말한 영어 문장을 각각 그대로 받아적어 줘.`,
      `2. 📈 성장 & 개선 분석: 이전 답변과 비교해 유창성, 시제·문법 정확도, 표현력, 침묵 감소 측면에서 구체적으로 무엇이 얼마나 좋아졌는지 분석해 줘.`,
      `3. 🛠️ 최신 답변에서 여전히 보완할 점: [${newLbl}] 답변에서 아직 남아 있는 문법·시제 실수나 어색한 표현을 [내 표현 → 자연스러운 원어민 표현]으로 짚어줘.`,
      `4. ✨ 최종 완성형 IH~AL 스크립트: 내가 [${newLbl}]에서 말한 스토리와 의도를 그대로 살려서 실전에서 바로 IH~AL을 받을 수 있는 구어체 모범 스크립트로 완성해 줘!`
    ].join("\n");
  }

  async function ensureWavItem(item) {
    if (!item || item.ext === ".wav") return item;
    try {
      const origBlob = await ComboStorage.getRecordingBlob(item);
      if (origBlob) {
        const wavBlob = await AudioBooth.convertBlobToWav(origBlob);
        return await ComboStorage.upgradeRecordingToWav(item, wavBlob);
      }
    } catch (_) {}
    return item;
  }

  async function prepareCompareForGemini(olderItem, newerItem, olderNo = null, newerNo = null, fromArchive = false) {
    if (!olderItem || !newerItem) return;
    const srv = ComboStorage.getServerState();

    if (olderItem.ext !== ".wav" || newerItem.ext !== ".wav") {
      showToast("🔄 비교할 두 녹음을 Gemini 호환 WAV 포맷으로 확인·변환 중...");
    }

    const upOlder = await ensureWavItem(olderItem);
    const upNewer = await ensureWavItem(newerItem);
    await refreshRecordingsState();
    if (fromArchive) renderArchiveView();

    const promptText = buildGeminiComparePrompt(upOlder, upNewer, olderNo, newerNo);
    await copyTextToClipboard(promptText);

    if (!srv.connected) {
      const blob1 = await ComboStorage.getRecordingBlob(upOlder);
      const blob2 = await ComboStorage.getRecordingBlob(upNewer);
      if (blob1 && blob2 && typeof File !== "undefined") {
        const f1 = new File([blob1], upOlder.fileName || "attempt_prev.wav", { type: "audio/wav" });
        const f2 = new File([blob2], upNewer.fileName || "attempt_latest.wav", { type: "audio/wav" });
        if (
          navigator.canShare &&
          navigator.share &&
          /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) &&
          navigator.canShare({ files: [f1, f2] })
        ) {
          showToast("📋 비교 프롬프트 복사 완료! 공유 창에서 두 WAV 파일을 Gemini로 전달하세요.");
          try {
            await navigator.share({ files: [f1, f2], title: "OPIc 이전 vs 최신 답변 비교" });
            return;
          } catch (_) {
            return;
          }
        }
        triggerBlobDownload(blob1, f1.name);
        setTimeout(() => triggerBlobDownload(blob2, f2.name), 350);
      }
      showToast("📋 비교 프롬프트 복사 + 두 WAV 다운로드 완료! Gemini에 두 파일을 함께 첨부하세요.");
      return;
    }

    showToast(
      `📋 비교 프롬프트 복사 완료! 저장 폴더에서 두 .wav 파일(${upOlder.fileName}, ${upNewer.fileName})을 Gemini에 함께 첨부 후 Ctrl+V 하세요.`
    );
  }

  async function prepareItemForGemini(item, fromArchive = false) {
    if (!item) return;
    let targetItem = item;
    const srv = ComboStorage.getServerState();

    // If legacy recording is .webm (often rejected by Gemini web picker), auto-convert to .wav!
    if (targetItem.ext !== ".wav") {
      showToast("🔄 Gemini 호환용 WAV 파일로 자동 변환 중...");
      try {
        const origBlob = await ComboStorage.getRecordingBlob(targetItem);
        if (origBlob) {
          const wavBlob = await AudioBooth.convertBlobToWav(origBlob);
          targetItem = await ComboStorage.upgradeRecordingToWav(targetItem, wavBlob);
          await refreshRecordingsState();
          if (fromArchive) renderArchiveView();
          if (!srv.connected) {
            triggerBlobDownload(wavBlob, targetItem.fileName);
          }
        }
      } catch (_) {}
    } else if (!srv.connected) {
      // Handled right after clipboard copy via mobile Web Share / download
    }

    const promptText = buildGeminiSinglePrompt(targetItem);
    await copyTextToClipboard(promptText);

    if (!srv.connected) {
      const blob = await ComboStorage.getRecordingBlob(targetItem);
      if (blob) {
        const fname = targetItem.fileName || "opic_answer.wav";
        const fileObj = typeof File !== "undefined" ? new File([blob], fname, { type: blob.type || "audio/wav" }) : null;
        if (
          fileObj &&
          navigator.canShare &&
          navigator.share &&
          /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) &&
          navigator.canShare({ files: [fileObj] })
        ) {
          showToast("📋 프롬프트 복사 완료! 공유 창에서 Gemini 또는 파일에 저장을 선택하세요.");
          try {
            await navigator.share({
              files: [fileObj],
              title: fname
            });
            return;
          } catch (_) {
            // If user dismissed share sheet, still keep clipboard prompt ready
            return;
          }
        }
        triggerBlobDownload(blob, fname);
      }
      showToast("📋 프롬프트 복사 + WAV 다운로드 완료! Gemini 앱에 첨부 후 붙여넣기 하세요.");
      return;
    }

    showToast(
      "📋 프롬프트 복사 완료! 저장 폴더의 .wav 파일을 Gemini에 첨부 후 붙여넣기(Ctrl+V) 하세요."
    );
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== Event Listeners Binding ====================
  function bindEvents() {
    // Tabs
    document.querySelectorAll("#mainNavTabs .nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // PC Folder Open
    $("openPcFolderBtn").addEventListener("click", async () => {
      await ComboStorage.openPcRecordingsFolder().catch(() => null);
    });

    // Session Mode Buttons
    document.querySelectorAll("#sessionModeBtns .mode-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sessionMode = btn.dataset.mode;
        savePrefs();
        syncLauncherControlsUI();
        startNewSession(true);
      });
    });

    $("poolSelect").addEventListener("change", (e) => {
      state.poolFilter = e.target.value;
      savePrefs();
      syncLauncherControlsUI();
    });

    $("specificTopicSelect").addEventListener("change", (e) => {
      state.specificTopicId = e.target.value;
      savePrefs();
    });

    $("evaModeToggle").addEventListener("change", (e) => {
      state.evaMode = e.target.checked;
      savePrefs();
      renderPromptVisibility();
      updateEvaControlsState();
    });

    $("autoRecordToggle").addEventListener("change", (e) => {
      state.autoRecord = e.target.checked;
      savePrefs();
    });

    $("weightedToggle").addEventListener("change", (e) => {
      state.weightedMode = e.target.checked;
      savePrefs();
    });

    $("ttsRateSelect").addEventListener("change", (e) => {
      state.ttsRate = Number(e.target.value) || 0.8;
      savePrefs();
    });

    $("newComboBtn").addEventListener("click", () => startNewSession(true));
    $("anotherComboBtn").addEventListener("click", () => startNewSession(true));
    $("goArchiveFromSummaryBtn").addEventListener("click", () => switchTab("archiveView"));

    $("copyGeminiSingleBtn").addEventListener("click", async () => {
      if (!state.currentSavedMeta) return;
      const typedMemo = $("postMemoInput").value.trim();
      if (typedMemo && typedMemo !== state.currentSavedMeta.memo) {
        const up = await ComboStorage.updateRecordingMeta(state.currentSavedMeta.id, { memo: typedMemo });
        if (up) state.currentSavedMeta = up;
      }
      await prepareItemForGemini(state.currentSavedMeta, false);
    });

    $("copyGeminiCompareBtn").addEventListener("click", async () => {
      if (!state.compareTargetOlder || !state.currentSavedMeta) {
        showToast("비교할 이전 녹음 기록이 없습니다.");
        return;
      }
      const typedMemo = $("postMemoInput").value.trim();
      if (typedMemo && typedMemo !== state.currentSavedMeta.memo) {
        const up = await ComboStorage.updateRecordingMeta(state.currentSavedMeta.id, { memo: typedMemo });
        if (up) state.currentSavedMeta = up;
      }
      const sameQ = state.recordings
        .filter((r) => r.questionId === state.currentSavedMeta.questionId)
        .sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
      const olderIdx = sameQ.findIndex((r) => r.id === state.compareTargetOlder.id);
      const newerIdx = sameQ.findIndex((r) => r.id === state.currentSavedMeta.id);
      await prepareCompareForGemini(
        state.compareTargetOlder,
        state.currentSavedMeta,
        olderIdx >= 0 ? olderIdx + 1 : null,
        newerIdx >= 0 ? newerIdx + 1 : null,
        false
      );
    });

    $("copyGeminiComboBtn").addEventListener("click", async () => {
      const hasAny = Object.keys(state.sessionResults).length > 0;
      if (!hasAny) {
        showToast("복사할 녹음 기록이 없습니다.");
        return;
      }
      const txt = buildGeminiComboPrompt(state.deck, state.sessionResults);
      await copyTextToClipboard(txt);
      showToast("📋 세트 전체 Gemini 교정 프롬프트 복사 완료! 녹음 파일들과 함께 붙여넣으세요.");
    });

    // Question Stage Controls
    $("peekTextBtn").addEventListener("click", () => {
      state.peekRevealed = !state.peekRevealed;
      renderPromptVisibility();
    });

    $("toggleKoBtn").addEventListener("click", () => {
      state.showKo = !state.showKo;
      if (state.showKo && state.evaMode && !state.finishedRecordingCurrent) {
        state.peekRevealed = true;
      }
      renderPromptVisibility();
    });

    $("playPromptBtn").addEventListener("click", () => triggerEvaSpeak());

    // Record / Stop / Skip
    $("recordToggleBtn").addEventListener("click", () => {
      if (AudioBooth.isRecording()) {
        AudioBooth.stopRecording();
      } else {
        beginAnswerRecording();
      }
    });

    $("skipQuestionBtn").addEventListener("click", () => {
      if (AudioBooth.isRecording()) return;
      advanceToNextQuestionOrSummary();
    });

    // Post-Review Controls
    document.querySelectorAll("#instantSpeedPills .spd-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.instantSpeed = Number(btn.dataset.speed) || 1.0;
        document.querySelectorAll("#instantSpeedPills .spd-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        $("instantAudioPlayer").playbackRate = state.instantSpeed;
      });
    });

    document.querySelectorAll("#postRatingBtns .rating-choice").forEach((btn) => {
      btn.addEventListener("click", () => applySelfRating(btn.dataset.rating));
    });

    $("saveMemoBtn").addEventListener("click", async () => {
      if (!state.currentSavedMeta) return;
      const memo = $("postMemoInput").value.trim();
      const updated = await ComboStorage.updateRecordingMeta(state.currentSavedMeta.id, { memo });
      if (updated) state.currentSavedMeta = updated;
      await refreshRecordingsState();
      showToast("📝 복습 메모가 저장되었습니다.");
    });

    $("retryCurrentBtn").addEventListener("click", () => {
      loadCurrentQuestionIntoBooth(true);
    });

    $("downloadCurrentWavBtn").addEventListener("click", async () => {
      if (!state.currentSavedMeta) return;
      const blob = await ComboStorage.getRecordingBlob(state.currentSavedMeta);
      if (!blob) {
        showToast("다운로드할 녹음 파일을 찾을 수 없습니다.");
        return;
      }
      triggerBlobDownload(blob, state.currentSavedMeta.fileName || "opic_answer.wav");
    });

    $("nextComboStepBtn").addEventListener("click", () => {
      advanceToNextQuestionOrSummary();
    });

    // Archive View Mode & Filters
    document.querySelectorAll("#archiveViewModeBtns .vm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.archiveViewMode = btn.dataset.vmode;
        savePrefs();
        renderArchiveView();
      });
    });

    document.querySelectorAll("#archiveRatingPills .rf-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.archiveRatingFilter = btn.dataset.rf;
        document.querySelectorAll("#archiveRatingPills .rf-pill").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderArchiveView();
      });
    });

    $("archiveTopicFilter").addEventListener("change", (e) => {
      state.archiveTopicFilter = e.target.value;
      renderArchiveView();
    });

    $("archiveSearchInput").addEventListener("input", (e) => {
      state.archiveSearch = e.target.value;
      renderArchiveView();
    });

    $("archiveSpeedSelect").addEventListener("change", (e) => {
      state.archiveSpeed = Number(e.target.value) || 1.25;
      savePrefs();
      renderArchiveView();
    });

    $("exportZipBtn").addEventListener("click", async () => {
      const items = getVisibleArchiveRecordings();
      if (items.length === 0) {
        showToast("백업할 녹음 항목이 없습니다.");
        return;
      }
      showToast("ZIP 압축 파일 생성 중...");
      try {
        const zipBlob = await ComboStorage.exportRecordingsAsZip(items);
        const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        triggerBlobDownload(zipBlob, `OPIc_Combo_Recordings_${dateStr}.zip`);
        showToast(`총 ${items.length}건 ZIP 다운로드 시작!`);
      } catch (err) {
        showToast(err.message || "ZIP 생성 중 오류가 발생했습니다.");
      }
    });

    $("syncToPcBtn").addEventListener("click", async () => {
      try {
        const cnt = await ComboStorage.syncUnsyncedToPc();
        await refreshRecordingsState();
        renderArchiveView();
        showToast(`${cnt}건의 녹음이 PC 폴더로 동기화되었습니다!`);
      } catch (err) {
        showToast(err.message || "동기화 실패");
      }
    });

    // Bank Filters & Custom Question Form
    $("toggleCustomFormBtn").addEventListener("click", () => {
      $("customQuestionForm").classList.toggle("hidden");
    });
    $("cancelCustomFormBtn").addEventListener("click", () => {
      $("customQuestionForm").classList.add("hidden");
    });

    $("customQuestionForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const topicId = $("customQTopic").value;
      const slot = $("customQSlot").value;
      const promptEn = $("customQPromptEn").value.trim();
      const promptKo = $("customQPromptKo").value.trim();
      const tip = $("customQTip").value.trim();
      if (!promptEn) return;

      const tMeta = OPIC_DB.TOPIC_MAP[topicId];
      const sMeta = OPIC_DB.SLOT_META[slot];
      const newQ = {
        id: `custom_${Date.now()}`,
        isCustom: true,
        category: tMeta.category,
        topicId: tMeta.id,
        topicSlug: tMeta.slug,
        topicKo: tMeta.ko,
        topicIcon: tMeta.icon,
        slot,
        slotShort: sMeta.short,
        slotLabel: sMeta.label,
        targetSec: sMeta.targetSec,
        difficulty: "5-6",
        promptEn,
        promptKo,
        tip
      };

      state.customQuestions = await ComboStorage.addCustomQuestion(newQ);
      $("customQPromptEn").value = "";
      $("customQPromptKo").value = "";
      $("customQTip").value = "";
      $("customQuestionForm").classList.add("hidden");
      renderQuestionBankList();
      showToast("새 기출 문항이 DB에 추가되었습니다!");
    });

    document.querySelectorAll("#bankCategoryPills .rf-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bankCategoryFilter = btn.dataset.cat;
        document.querySelectorAll("#bankCategoryPills .rf-pill").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderQuestionBankList();
      });
    });

    $("bankTopicFilter").addEventListener("change", (e) => {
      state.bankTopicFilter = e.target.value;
      renderQuestionBankList();
    });

    $("bankSlotFilter").addEventListener("change", (e) => {
      state.bankSlotFilter = e.target.value;
      renderQuestionBankList();
    });

    $("bankSearchInput").addEventListener("input", (e) => {
      state.bankSearch = e.target.value;
      renderQuestionBankList();
    });

    // Global Keyboard Shortcuts (Booth View)
    document.addEventListener("keydown", (e) => {
      if (state.activeTab !== "boothView") return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (AudioBooth.isRecording()) {
          AudioBooth.stopRecording();
        } else {
          beginAnswerRecording();
        }
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        triggerEvaSpeak();
      } else if (state.finishedRecordingCurrent && e.key === "1") {
        applySelfRating("green");
      } else if (state.finishedRecordingCurrent && e.key === "2") {
        applySelfRating("yellow");
      } else if (state.finishedRecordingCurrent && e.key === "3") {
        applySelfRating("red");
      } else if (state.finishedRecordingCurrent && e.key === "Enter") {
        e.preventDefault();
        advanceToNextQuestionOrSummary();
      }
    });
  }

  // ==================== Bootstrap ====================
  async function bootstrap() {
    loadPrefs();
    populateTopicDropdowns();
    syncLauncherControlsUI();
    bindEvents();

    await ComboStorage.init();
    state.customQuestions = await ComboStorage.loadCustomQuestions();
    await refreshRecordingsState();

    $("archiveSpeedSelect").value = String(state.archiveSpeed);
    startNewSession(false);

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  bootstrap();
})();
