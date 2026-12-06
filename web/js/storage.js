// OPIc Combo Studio — Hybrid Storage Manager (IndexedDB + PC Server Auto-Save + Pure JS ZIP Exporter)

(function (global) {
  const DB_NAME = "opic_combo_studio_v1";
  const DB_VERSION = 1;
  const REC_STORE = "recordings";
  const CUSTOM_Q_KEY = "opic_combo_custom_questions_v1";

  const RATING_TAGS = {
    green: "GREEN",
    yellow: "YELLOW",
    red: "RED",
    unrated: "UNRATED"
  };

  let idbInstance = null;
  const serverState = {
    connected: false,
    recordingsDir: "",
    lanIp: "",
    port: 0,
    savedCount: 0
  };

  function sanitizeSlug(str, fallback = "Topic") {
    const cleaned = String(str || "")
      .trim()
      .replace(/[^A-Za-z0-9가-힣_-]+/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_|_$/g, "");
    return cleaned ? cleaned.slice(0, 40) : fallback;
  }

  function detectExt(mimeType) {
    const m = String(mimeType || "").toLowerCase();
    if (m.includes("mp4") || m.includes("m4a") || m.includes("aac")) return ".m4a";
    if (m.includes("ogg")) return ".ogg";
    if (m.includes("wav")) return ".wav";
    return ".webm";
  }

  function formatTimestampParts(dateObj) {
    const d = dateObj || new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const yyyy = d.getFullYear();
    const mm = pad(d.getMonth() + 1);
    const dd = pad(d.getDate());
    const hh = pad(d.getHours());
    const mi = pad(d.getMinutes());
    const ss = pad(d.getSeconds());
    return {
      dateFolder: `${yyyy}-${mm}-${dd}`,
      compact: `${yyyy}${mm}${dd}_${hh}${mi}${ss}`,
      localReadable: `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`
    };
  }

  function buildStandardFileName(meta) {
    const ts = sanitizeSlug(meta.timestampCompact, "20260101_000000");
    const topic = sanitizeSlug(meta.topicSlug || meta.topicId || meta.topicKo, "Topic");
    const slot = sanitizeSlug(meta.slotShort || meta.slot, "Slot");
    const rTag = RATING_TAGS[meta.rating] || "UNRATED";
    const shortId = sanitizeSlug(String(meta.id || "").slice(-4), "0000");
    const ext = meta.ext || detectExt(meta.mimeType);
    return `${ts}_${topic}_${slot}_${rTag}_${shortId}${ext}`;
  }

  function encodeUtf8Base64(obj) {
    const jsonStr = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(jsonStr);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function openDatabase() {
    if (idbInstance) return Promise.resolve(idbInstance);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(REC_STORE)) {
          const store = db.createObjectStore(REC_STORE, { keyPath: "id" });
          store.createIndex("createdAt", "createdAt", { unique: false });
        }
      };
      req.onsuccess = (e) => {
        idbInstance = e.target.result;
        resolve(idbInstance);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPutRecord(record) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(REC_STORE, "readwrite");
      tx.objectStore(REC_STORE).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGetRecord(id) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(REC_STORE, "readonly");
      const req = tx.objectStore(REC_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAllRecords() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(REC_STORE, "readonly");
      const req = tx.objectStore(REC_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDeleteRecord(id) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(REC_STORE, "readwrite");
      tx.objectStore(REC_STORE).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function checkPcServer() {
    // Skip local PC API probe when hosted on static cloud domains (GitHub Pages, Cloudflare Pages, etc.)
    const host = (global.location && global.location.hostname) || "";
    if (/github\.io$|pages\.dev$|netlify\.app$|vercel\.app$/i.test(host)) {
      serverState.connected = false;
      return { ...serverState };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    try {
      const res = await fetch("/api/health", {
        method: "GET",
        cache: "no-store",
        signal: controller.signal
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("Not OK");
      const data = await res.json();
      if (data && data.ok && data.mode === "pc-server") {
        serverState.connected = true;
        serverState.recordingsDir = data.recordingsDir || "";
        serverState.lanIp = data.lanIp || "";
        serverState.port = data.port || 0;
        serverState.savedCount = data.savedCount || 0;
        return { ...serverState };
      }
    } catch (_) {
      clearTimeout(timer);
    }
    serverState.connected = false;
    return { ...serverState };
  }

  async function init() {
    await openDatabase().catch(() => null);
    return checkPcServer();
  }

  async function uploadToPcServer(blob, meta) {
    const res = await fetch("/api/recordings", {
      method: "POST",
      headers: {
        "Content-Type": blob.type || "application/octet-stream",
        "X-Recording-Meta": encodeUtf8Base64(meta)
      },
      body: blob
    });
    if (!res.ok) {
      throw new Error(`PC 서버 저장 실패 (${res.status})`);
    }
    const json = await res.json();
    return json.item;
  }

  async function saveRecording(blob, rawMeta) {
    const now = new Date();
    const ts = formatTimestampParts(now);
    const id = rawMeta.id || `rec_${now.getTime()}_${Math.random().toString(36).slice(2, 6)}`;
    const ext = detectExt(blob.type || rawMeta.mimeType);

    const meta = {
      id,
      createdAt: rawMeta.createdAt || now.toISOString(),
      createdAtLocal: rawMeta.createdAtLocal || ts.localReadable,
      dateFolder: rawMeta.dateFolder || ts.dateFolder,
      timestampCompact: rawMeta.timestampCompact || ts.compact,
      questionId: rawMeta.questionId || "",
      category: rawMeta.category || "survey",
      topicId: rawMeta.topicId || "",
      topicSlug: rawMeta.topicSlug || "Topic",
      topicKo: rawMeta.topicKo || "",
      topicIcon: rawMeta.topicIcon || "🎙️",
      slot: rawMeta.slot || "slot1",
      slotShort: rawMeta.slotShort || "Slot1",
      slotLabel: rawMeta.slotLabel || "",
      promptEn: rawMeta.promptEn || "",
      promptKo: rawMeta.promptKo || "",
      sessionMode: rawMeta.sessionMode || "combo_3",
      sessionTitle: rawMeta.sessionTitle || "",
      comboIndex: rawMeta.comboIndex || 1,
      comboTotal: rawMeta.comboTotal || 1,
      durationSec: Number(rawMeta.durationSec || 0),
      initialReactionSec: Number(rawMeta.initialReactionSec || 0),
      pauseCount: Number(rawMeta.pauseCount || 0),
      pauseTotalSec: Number(rawMeta.pauseTotalSec || 0),
      rating: rawMeta.rating || "unrated",
      memo: rawMeta.memo || "",
      mimeType: blob.type || rawMeta.mimeType || "audio/webm",
      ext,
      fileSize: blob.size,
      savedOnPc: false
    };
    meta.fileName = buildStandardFileName(meta);

    if (serverState.connected) {
      try {
        const pcItem = await uploadToPcServer(blob, meta);
        Object.assign(meta, pcItem, { savedOnPc: true });
      } catch (_) {
        serverState.connected = false;
      }
    }

    // Always persist in IndexedDB as well for instant offline/mobile access
    await idbPutRecord({
      id: meta.id,
      createdAt: meta.createdAt,
      meta,
      blob
    }).catch(() => null);

    return meta;
  }

  async function updateRecordingMeta(id, patch) {
    let updatedMeta = null;

    if (serverState.connected) {
      try {
        const res = await fetch(`/api/recordings/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        });
        if (res.ok) {
          const data = await res.json();
          updatedMeta = data.item;
        }
      } catch (_) {}
    }

    const existing = await idbGetRecord(id).catch(() => null);
    if (existing && existing.meta) {
      const merged = {
        ...existing.meta,
        ...(updatedMeta || {}),
        ...(patch.rating ? { rating: patch.rating } : {}),
        ...(patch.memo !== undefined ? { memo: patch.memo } : {}),
        updatedAt: new Date().toISOString()
      };
      if (!updatedMeta) {
        merged.fileName = buildStandardFileName(merged);
      }
      await idbPutRecord({
        ...existing,
        meta: merged
      }).catch(() => null);
      return merged;
    }

    return updatedMeta;
  }

  async function deleteRecording(id) {
    if (serverState.connected) {
      await fetch(`/api/recordings/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => null);
    }
    await idbDeleteRecord(id).catch(() => null);
    return true;
  }

  async function listRecordings() {
    const idbRows = await idbGetAllRecords().catch(() => []);
    const byId = new Map();

    for (const row of idbRows) {
      if (row && row.meta) {
        byId.set(row.id, {
          ...row.meta,
          hasLocalBlob: Boolean(row.blob)
        });
      }
    }

    if (serverState.connected) {
      try {
        const res = await fetch("/api/recordings", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          for (const pcMeta of data.items || []) {
            const prev = byId.get(pcMeta.id);
            byId.set(pcMeta.id, {
              ...(prev || {}),
              ...pcMeta,
              savedOnPc: true,
              hasLocalBlob: prev ? prev.hasLocalBlob : false
            });
          }
        }
      } catch (_) {}
    }

    const merged = Array.from(byId.values());
    merged.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    return merged;
  }

  async function getAudioPlaybackUrl(item) {
    if (!item) return null;
    if (serverState.connected && item.savedOnPc && item.audioUrl) {
      return { url: item.audioUrl, revokeNeeded: false };
    }
    const row = await idbGetRecord(item.id).catch(() => null);
    if (row && row.blob) {
      return { url: URL.createObjectURL(row.blob), revokeNeeded: true };
    }
    if (item.audioUrl) {
      return { url: item.audioUrl, revokeNeeded: false };
    }
    return null;
  }

  async function getRecordingBlob(item) {
    const row = await idbGetRecord(item.id).catch(() => null);
    if (row && row.blob) return row.blob;
    if (item.audioUrl) {
      const res = await fetch(item.audioUrl);
      if (res.ok) return await res.blob();
    }
    return null;
  }

  async function syncUnsyncedToPc() {
    await checkPcServer();
    if (!serverState.connected) {
      throw new Error("PC 파이썬 서버가 연결되어 있지 않습니다.");
    }
    const idbRows = await idbGetAllRecords();
    let synced = 0;
    for (const row of idbRows) {
      if (!row || !row.blob || !row.meta) continue;
      if (row.meta.savedOnPc) continue;
      const pcItem = await uploadToPcServer(row.blob, row.meta);
      row.meta = { ...row.meta, ...pcItem, savedOnPc: true };
      await idbPutRecord(row);
      synced += 1;
    }
    return synced;
  }

  async function openPcRecordingsFolder() {
    const res = await fetch("/api/open-folder", { method: "POST" });
    return res.json();
  }

  async function upgradeRecordingToWav(item, wavBlob) {
    const mergedMeta = {
      ...item,
      mimeType: "audio/wav",
      ext: ".wav",
      fileSize: wavBlob.size
    };
    mergedMeta.fileName = buildStandardFileName(mergedMeta);

    if (serverState.connected) {
      try {
        const pcItem = await uploadToPcServer(wavBlob, mergedMeta);
        Object.assign(mergedMeta, pcItem, { savedOnPc: true });
      } catch (_) {}
    }

    await idbPutRecord({
      id: mergedMeta.id,
      createdAt: mergedMeta.createdAt,
      meta: mergedMeta,
      blob: wavBlob
    }).catch(() => null);

    return mergedMeta;
  }

  // ==================== Custom Questions Persistence ====================
  async function loadCustomQuestions() {
    let localItems = [];
    try {
      localItems = JSON.parse(localStorage.getItem(CUSTOM_Q_KEY) || "[]");
    } catch (_) {}

    if (serverState.connected) {
      try {
        const res = await fetch("/api/custom-questions", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.items) && data.items.length > 0) {
            const map = new Map();
            [...localItems, ...data.items].forEach((q) => map.set(q.id, q));
            localItems = Array.from(map.values());
            localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(localItems));
          }
        }
      } catch (_) {}
    }
    return localItems;
  }

  async function addCustomQuestion(qObj) {
    const list = await loadCustomQuestions();
    const updated = [qObj, ...list.filter((x) => x.id !== qObj.id)];
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(updated));
    if (serverState.connected) {
      await fetch("/api/custom-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(qObj)
      }).catch(() => null);
    }
    return updated;
  }

  async function deleteCustomQuestion(qid) {
    const list = await loadCustomQuestions();
    const updated = list.filter((x) => x.id !== qid);
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(updated));
    if (serverState.connected) {
      await fetch(`/api/custom-questions/${encodeURIComponent(qid)}`, { method: "DELETE" }).catch(
        () => null
      );
    }
    return updated;
  }

  // ==================== Zero-Dependency Pure JS Store ZIP Builder ====================
  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function createZipBlob(files) {
    // files: [{ name: string, bytes: Uint8Array }]
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = encoder.encode(f.name);
      const data = f.bytes;
      const crc = crc32(data);
      const size = data.length;

      // Local file header (30 bytes + nameBytes)
      const localHeader = new ArrayBuffer(30 + nameBytes.length);
      const lv = new DataView(localHeader);
      lv.setUint32(0, 0x04034b50, true); // signature
      lv.setUint16(4, 20, true); // version needed
      lv.setUint16(6, 0x0800, true); // UTF-8 flag
      lv.setUint16(8, 0, true); // method 0 (store)
      lv.setUint16(10, 0, true); // mod time
      lv.setUint16(12, 0x5821, true); // mod date
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      new Uint8Array(localHeader, 30).set(nameBytes);

      // Central directory header (46 bytes + nameBytes)
      const centralHeader = new ArrayBuffer(46 + nameBytes.length);
      const cv = new DataView(centralHeader);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); // UTF-8 flag
      cv.setUint16(10, 0, true); // store
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5821, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(centralHeader, 46).set(nameBytes);

      localParts.push(new Uint8Array(localHeader), data);
      centralParts.push(new Uint8Array(centralHeader));
      offset += localHeader.byteLength + size;
    }

    const centralSize = centralParts.reduce((acc, u8) => acc + u8.byteLength, 0);
    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], {
      type: "application/zip"
    });
  }

  async function exportRecordingsAsZip(items) {
    if (!items || items.length === 0) {
      throw new Error("내보낼 녹음 파일이 없습니다.");
    }
    const encoder = new TextEncoder();
    const zipEntries = [];
    const mdLines = [
      "# 🎙️ OPIc Combo Studio — 백업 복습 인덱스",
      "",
      "| 일시 | 평가 | 주제 | 슬롯 | 발화시간 | 3초+침묵 | 메모 | 파일명 |",
      "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |"
    ];

    for (const item of items) {
      const blob = await getRecordingBlob(item);
      if (!blob) continue;
      const arrBuf = await blob.arrayBuffer();
      const folder = `${item.dateFolder || " recordings"}/${sanitizeSlug(item.topicSlug || item.topicKo, "Topic")}`;
      const fname = item.fileName || buildStandardFileName(item);
      const stem = fname.replace(/\.[^.]+$/, "");

      zipEntries.push({
        name: `${folder}/${fname}`,
        bytes: new Uint8Array(arrBuf)
      });
      zipEntries.push({
        name: `${folder}/${stem}.json`,
        bytes: encoder.encode(JSON.stringify(item, null, 2))
      });

      const badge =
        item.rating === "green"
          ? "🟢"
          : item.rating === "yellow"
          ? "🟡"
          : item.rating === "red"
          ? "🔴"
          : "⚪";
      mdLines.push(
        `| ${String(item.createdAtLocal || "").slice(0, 16)} | ${badge} | ${item.topicKo || "-"} | ${
          item.slotLabel || "-"
        } | ${Number(item.durationSec || 0).toFixed(1)}s | ${item.pauseCount || 0}회 | ${String(
          item.memo || "-"
        ).replace(/\|/g, "/")} | ${fname} |`
      );
    }

    zipEntries.push({
      name: "복습노트_인덱스.md",
      bytes: encoder.encode(mdLines.join("\n") + "\n")
    });

    return createZipBlob(zipEntries);
  }

  global.ComboStorage = {
    init,
    checkPcServer,
    getServerState: () => ({ ...serverState }),
    saveRecording,
    updateRecordingMeta,
    deleteRecording,
    listRecordings,
    getAudioPlaybackUrl,
    getRecordingBlob,
    syncUnsyncedToPc,
    openPcRecordingsFolder,
    upgradeRecordingToWav,
    loadCustomQuestions,
    addCustomQuestion,
    deleteCustomQuestion,
    exportRecordingsAsZip,
    buildStandardFileName
  };
})(typeof window !== "undefined" ? window : globalThis);
