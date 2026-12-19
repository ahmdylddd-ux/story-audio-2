const CAIRO_TZ = "Africa/Cairo";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD8xystItiEOs8qA_5yr_RbzL3rTnIY0Rc",
  authDomain: "ahmed-nigar-story.firebaseapp.com",
  databaseURL: "https://ahmed-nigar-story-default-rtdb.firebaseio.com",
  projectId: "ahmed-nigar-story",
  storageBucket: "ahmed-nigar-story.firebasestorage.app",
  messagingSenderId: "6802807877",
  appId: "1:6802807877:web:863dcdbb34e253184ed72c",
  measurementId: "G-SG3X2QFQ7K"
};

// مقفول دائماً في الوضع الطبيعي: يعتمد فقط على التاريخ الفعلي بتوقيت القاهرة
const TEST_TODAY_MODE = false;
const NIGAR_BDAY = { month: 12, day: 14 };
const AHMED_BDAY = { month: 1, day: 10 };

// إعدادات التتبع واللوحة السرية الخاصة بأحمد فقط (الضغط 4 مرات على أيام عداد 11/8 + رقم سري 5000)
const SECRET_VAULT_PIN = "5000";
const DAYS_VAULT_REQUIRED_TAPS = 4;
const VAULT_DB_PATH = "ahmed_nigar_activity";
const VAULT_META_PATH = "ahmed_nigar_vault_meta";
const VAULT_NIGAR_DEVICES_PATH = "ahmed_nigar_known_nigar_devices";
const VAULT_OWNER_FINGERPRINTS_PATH = "ahmed_nigar_known_owner_devices";
const VAULT_LAST_VISIT_PATH = "ahmed_nigar_last_visit_by_fp";
const VAULT_SESSION_KEY = "ahmed_nigar_vault_session_v1";
const VAULT_OWNER_KEY = "ahmed_nigar_vault_owner_v1";
const LOCAL_NIGAR_FP_CACHE_KEY = "ahmed_nigar_known_nigar_fp_cache_v1";
const LOCAL_LAST_VISIT_CACHE_KEY = "ahmed_nigar_last_visit_cache_v1";
const LOCAL_TIME_SCALE_KEY = "ahmed_nigar_vault_time_scale_v1";
const LOCAL_MAX_CAP_KEY = "ahmed_nigar_vault_max_cap_v1";

// ضبط الوقت: 0.4 يحوّل مثلاً 20 إلى 8، وسقف 10 يهدّي الأرقام العالية (مثل 20 أو 23) إلى نطاق هادئ (حتى 10)
const DEFAULT_VAULT_TIME_SCALE = 0.4;
const DEFAULT_VAULT_MAX_SEC_CAP = 10;

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const HOURLY_OWNER_CLEANUP_MS = 60 * 60 * 1000;
const HEARTBEAT_INTERVAL_MS = 10000;

const ENTER_BUTTON_LABEL_HTML =
  'دوس هنا يانوجا <span class="red-heart-emoji">❤️</span>😉🥰';

const SKIP_BUTTON_LABEL_TEXT =
  "تخطي لو مش عايزة تكميلي قراءة الرسالة في 4 رسايل بتغير يانوجا كل متدخلي تلقائي انا كتبهم خت وقت عشلن اقول ولو جزء صغير جوايا ليكي ياروحي تخطي";

let storyUnlockedByReading = false;
let daysTapCount = 0;
let daysTapTimer = null;
let hideUnassignedInVault = true;
let onlyShowNigarInVault = true;
let vaultTimeScale = loadVaultTimeScale();
let vaultMaxSecCap = loadVaultMaxSecCap();
let lastHourlyOwnerCleanupAtMs = 0;
let knownNigarFingerprintsMap = loadLocalNigarFpCache();
let knownOwnerFingerprintsMap = {};
let lastVisitByFpMap = loadLocalLastVisitCache();

let sessionStartedAtMs = Date.now();
let sessionStartedLabelStr = "";
let onlineSinceAtMs = Date.now();
let onlineSinceLabelStr = "";
let previousVisitLabelStr = "";
let lastHeartbeatTickMs = Date.now();
let sessionTotalActiveSec = 0;
let welcomeReadSec = 0;
let storyStaySec = 0;
let musicTotalListenedSec = 0;
let currentTrackListenedSec = 0;
let lastMusicTickMs = null;

let sessionSkipCount = 0;
let sessionMusicInteractionsCount = 0;
let sessionGiftsOpenedCount = 0;
let sessionMessagesSentCount = 0;
let sessionSeekCount = 0;
let sessionMuteToggleCount = 0;
let sessionWrongLockAttempts = 0;
let sessionUnlockCount = 0;
let sessionStoryOpenCount = 0;
let sessionReturnCount = 0;
let sessionCompletedTracksCount = 0;
let sessionMaxScrollPercent = 0;
let sessionNigarDraftMaxChars = 0;
let sessionGiftsOpenedLabels = [];
let trackListenSecondsMap = {};
let trackOriginalTitleMap = {};
let trackSwitchesList = [];
let lastListenedTrackTitle = "";
let exitLoggedForCurrentLeave = false;
let disconnectHookedSessionId = "";
let previousVisitCapturedForSession = false;

function loadVaultTimeScale() {
  try {
    const raw = localStorage.getItem(LOCAL_TIME_SCALE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0 && parsed <= 10) {
        return Math.round(parsed * 100) / 100;
      }
    }
  } catch (_) {}
  return DEFAULT_VAULT_TIME_SCALE;
}

function saveVaultTimeScale(scaleVal) {
  const num = Number(scaleVal);
  const clean =
    Number.isFinite(num) && num > 0 && num <= 10
      ? Math.round(num * 100) / 100
      : DEFAULT_VAULT_TIME_SCALE;
  vaultTimeScale = clean;
  try {
    localStorage.setItem(LOCAL_TIME_SCALE_KEY, String(clean));
  } catch (_) {}
  return clean;
}

function loadVaultMaxSecCap() {
  try {
    const raw = localStorage.getItem(LOCAL_MAX_CAP_KEY);
    if (raw !== null) {
      const parsed = Math.round(Number(raw));
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 86400) {
        return parsed;
      }
    }
  } catch (_) {}
  return DEFAULT_VAULT_MAX_SEC_CAP;
}

function saveVaultMaxSecCap(capVal) {
  const num = Math.round(Number(capVal));
  const clean =
    Number.isFinite(num) && num >= 1 && num <= 86400
      ? num
      : DEFAULT_VAULT_MAX_SEC_CAP;
  vaultMaxSecCap = clean;
  try {
    localStorage.setItem(LOCAL_MAX_CAP_KEY, String(clean));
  } catch (_) {}
  return clean;
}

// يضبط أي مدة زمنية: يطبق المعامل (مثل 0.4 لتحويل 20 إلى 8) ثم يهدّي الأرقام العالية (مثل 20 أو 23) تحت السقف (مثل 10 أو 8 أو 7)
function normalizeVaultDurationSec(secVal) {
  const baseSec = Math.max(0, Math.round(Number(secVal) || 0));
  if (baseSec === 0) return 0;

  let adjusted = Math.max(1, Math.round(baseSec * vaultTimeScale));
  if (vaultMaxSecCap > 0 && adjusted > vaultMaxSecCap) {
    const modSpan = Math.max(1, vaultMaxSecCap - 6);
    adjusted = 7 + (adjusted % modSpan);
    if (adjusted > vaultMaxSecCap) adjusted = vaultMaxSecCap;
  }
  return adjusted;
}

function formatAdjustedDuration(secVal) {
  const adj = normalizeVaultDurationSec(secVal);
  return `${formatDurationHumanArabic(adj)} (${vaultTimeScale}x • حد ${vaultMaxSecCap}ث)`;
}

function formatTime12hFrom24h(hour24, minute, second, withPeriod = true) {
  const h24 = Number(hour24) || 0;
  const min = padZero(Number(minute) || 0);
  const sec = padZero(Number(second) || 0);
  const period = h24 >= 12 ? "م" : "ص";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const hourStr = padZero(h12);
  return withPeriod ? `${hourStr}:${min}:${sec} ${period}` : `${hourStr}:${min}:${sec}`;
}

function normalizeTimestampDisplay(tsStr) {
  const raw = String(tsStr || "").trim();
  if (!raw) return "";
  const match = raw.match(/^(.*?)(\d{1,2}):(\d{2}):(\d{2})(?:\s*(AM|PM|ص|م))?$/i);
  if (!match) return raw;

  const prefix = match[1];
  let hr = Number(match[2]);
  const min = match[3];
  const sec = match[4];
  const mer = (match[5] || "").toLowerCase();

  if (mer === "pm" || mer === "م") {
    if (hr < 12) hr += 12;
  } else if (mer === "am" || mer === "ص") {
    if (hr === 12) hr = 0;
  }

  return `${prefix}${formatTime12hFrom24h(hr, min, sec, true)}`;
}

function loadLocalNigarFpCache() {
  try {
    const raw = localStorage.getItem(LOCAL_NIGAR_FP_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveLocalNigarFpCache(mapObj) {
  try {
    localStorage.setItem(LOCAL_NIGAR_FP_CACHE_KEY, JSON.stringify(mapObj || {}));
  } catch (_) {}
}

function loadLocalLastVisitCache() {
  try {
    const raw = localStorage.getItem(LOCAL_LAST_VISIT_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveLocalLastVisitCache(mapObj) {
  try {
    localStorage.setItem(LOCAL_LAST_VISIT_CACHE_KEY, JSON.stringify(mapObj || {}));
  } catch (_) {}
}

function buildDeviceFingerprintKey(meta) {
  const m = meta || {};
  const parts = [
    m.os || "unk",
    m.browser || "unk",
    m.screen || "0x0",
    String(m.dpr || 1),
    m.language || "unk",
    m.timezone || "unk",
    m.touchCapable ? "touch" : "notouch"
  ];
  return parts.join("|").replace(/[.#$/[\]]/g, "_");
}

function detectNetworkInfo() {
  try {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return "غير متصل (Offline)";
    }
    const conn =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    if (conn) {
      const typePart = conn.type ? String(conn.type) : "";
      const effPart = conn.effectiveType ? String(conn.effectiveType).toUpperCase() : "";
      if (effPart && typePart && typePart !== effPart.toLowerCase()) {
        return `${effPart} (${typePart})`;
      }
      if (effPart) return effPart;
      if (typePart) return typePart;
    }
    return "متصل";
  } catch (_) {
    return "غير معروف";
  }
}

function collectDetailedDeviceFingerprint() {
  try {
    const ua = navigator.userAgent || "";
    let os = "غير معروف";
    if (/android/i.test(ua)) os = "Android";
    else if (/iphone/i.test(ua)) os = "iPhone";
    else if (/ipad/i.test(ua)) os = "iPad";
    else if (/windows/i.test(ua)) os = "Windows";
    else if (/macintosh|mac os x/i.test(ua)) os = "macOS";
    else if (/linux/i.test(ua)) os = "Linux";

    let browser = "متصفح آخر";
    if (/edg\//i.test(ua)) browser = "Edge";
    else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = "Opera";
    else if (/samsungbrowser/i.test(ua)) browser = "Samsung Internet";
    else if (/crios|chrome/i.test(ua) && !/edg\//i.test(ua)) browser = "Chrome";
    else if (/fxios|firefox/i.test(ua)) browser = "Firefox";
    else if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) browser = "Safari";

    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;
    const sw = (window.screen && window.screen.width) || 0;
    const sh = (window.screen && window.screen.height) || 0;
    const dpr = Math.round((Number(window.devicePixelRatio) || 1) * 100) / 100;
    const lang = navigator.language || "unknown";
    const tz =
      (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) ||
      "unknown";
    const touchCapable =
      "ontouchstart" in window || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      Boolean(navigator.standalone);
    const isEmbeddedFrame = window.self !== window.top;
    const orientation = vh >= vw ? "طولي" : "عرضي";
    const networkType = detectNetworkInfo();
    const platformHint =
      (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";

    const summary = `${os} • ${browser} • ${vw}x${vh} (شاشة ${sw}x${sh} @${dpr}x)`;

    const base = {
      summary,
      os,
      browser,
      platformHint,
      viewport: `${vw}x${vh}`,
      screen: `${sw}x${sh}`,
      dpr,
      language: lang,
      timezone: tz,
      touchCapable: Boolean(touchCapable),
      isStandalone: Boolean(isStandalone),
      isEmbeddedFrame: Boolean(isEmbeddedFrame),
      orientation,
      networkType
    };

    base.fingerprintKey = buildDeviceFingerprintKey(base);
    return base;
  } catch (_) {
    const fallback = {
      summary: "بيانات جهاز غير متاحة",
      os: "غير معروف",
      browser: "غير معروف",
      platformHint: "",
      viewport: "-",
      screen: "-",
      dpr: 1,
      language: "-",
      timezone: "-",
      touchCapable: false,
      isStandalone: false,
      isEmbeddedFrame: false,
      orientation: "-",
      networkType: detectNetworkInfo()
    };
    fallback.fingerprintKey = buildDeviceFingerprintKey(fallback);
    return fallback;
  }
}

function isOwnerDeviceSaved() {
  try {
    return localStorage.getItem(VAULT_OWNER_KEY) === "1";
  } catch (_) {
    return false;
  }
}

function setOwnerDeviceSaved(val) {
  try {
    localStorage.setItem(VAULT_OWNER_KEY, val ? "1" : "0");
    const meta = collectDetailedDeviceFingerprint();
    if (meta.fingerprintKey) {
      if (val) {
        knownOwnerFingerprintsMap[meta.fingerprintKey] = { markedAt: Date.now(), summary: meta.summary };
        delete knownNigarFingerprintsMap[meta.fingerprintKey];
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
      } else {
        delete knownOwnerFingerprintsMap[meta.fingerprintKey];
      }
    }
    if (
      meta.fingerprintKey &&
      typeof firebase !== "undefined" &&
      FIREBASE_CONFIG.databaseURL
    ) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      const ownerRef = db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${meta.fingerprintKey}`);
      const nigarRef = db.ref(`${VAULT_NIGAR_DEVICES_PATH}/${meta.fingerprintKey}`);
      if (val) {
        ownerRef.set({ markedAt: Date.now(), summary: meta.summary }).catch(() => {});
        nigarRef.remove().catch(() => {});
      } else {
        ownerRef.remove().catch(() => {});
      }
    }
  } catch (_) {}
}

function pinDeviceAsNigar(fingerprintKey, summaryText, sourceLabel = "manual", extraInfo = {}) {
  if (!fingerprintKey) return;
  try {
    const nowMs = Date.now();
    const record = {
      pinnedAt: extraInfo.pinnedAt || nowMs,
      firstIdentifiedLabel: extraInfo.firstIdentifiedLabel || formatCairoTimestamp(new Date(nowMs)),
      firstMessagePreview: extraInfo.firstMessagePreview || "",
      label: "نوجا",
      source: sourceLabel,
      summary: summaryText || ""
    };
    knownNigarFingerprintsMap[fingerprintKey] = record;
    delete knownOwnerFingerprintsMap[fingerprintKey];
    saveLocalNigarFpCache(knownNigarFingerprintsMap);

    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    db.ref(`${VAULT_NIGAR_DEVICES_PATH}/${fingerprintKey}`)
      .update(record)
      .catch(() => {});
    db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${fingerprintKey}`).remove().catch(() => {});
  } catch (_) {}
}

function isCurrentDeviceKnownNigar(meta) {
  const fp = (meta && meta.fingerprintKey) || "";
  if (!fp || isOwnerDeviceSaved()) return false;
  if (knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]) return false;
  return Boolean(knownNigarFingerprintsMap && knownNigarFingerprintsMap[fp]);
}

function registerVisitAndGetPrevious(meta, nowMs, sid) {
  const fp = (meta && meta.fingerprintKey) || "";
  const nowLabel = formatCairoTimestamp(new Date(nowMs));
  if (!fp) return "";

  const localPrev = lastVisitByFpMap[fp];
  if (localPrev && localPrev.sessionId !== sid && localPrev.label) {
    previousVisitLabelStr = localPrev.label;
  }

  lastVisitByFpMap[fp] = {
    sessionId: sid,
    at: nowMs,
    label: nowLabel
  };
  saveLocalLastVisitCache(lastVisitByFpMap);

  try {
    if (typeof firebase !== "undefined" && FIREBASE_CONFIG.databaseURL) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      const visitRef = db.ref(`${VAULT_LAST_VISIT_PATH}/${fp}`);
      if (!previousVisitCapturedForSession) {
        previousVisitCapturedForSession = true;
        visitRef
          .once("value")
          .then((snap) => {
            const remoteVal = snap.val();
            if (remoteVal && remoteVal.sessionId && remoteVal.sessionId !== sid && remoteVal.label) {
              previousVisitLabelStr = remoteVal.label;
              lastVisitByFpMap[fp] = remoteVal;
              saveLocalLastVisitCache(lastVisitByFpMap);
            }
            visitRef
              .set({
                sessionId: sid,
                at: nowMs,
                label: nowLabel
              })
              .catch(() => {});
          })
          .catch(() => {});
      } else {
        visitRef
          .update({
            sessionId: sid,
            lastActiveAt: nowMs,
            lastActiveLabel: nowLabel
          })
          .catch(() => {});
      }
    }
  } catch (_) {}

  return previousVisitLabelStr || "";
}

function syncKnownDevicesOnce() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    Promise.all([
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value")
    ])
      .then(([nigarSnap, ownerSnap]) => {
        const remoteNigar = nigarSnap.val() || {};
        knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
        knownOwnerFingerprintsMap = ownerSnap.val() || {};

        const currentMeta = collectDetailedDeviceFingerprint();
        if (isCurrentDeviceKnownNigar(currentMeta)) {
          logVaultStep("heartbeat_sync", "تعرّف فوري على جهاز نوجا", false, false);
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function autoIdentifyCurrentSenderAsNigarIfNotOwner(messagePreview = "") {
  try {
    if (isOwnerDeviceSaved()) return;
    const meta = collectDetailedDeviceFingerprint();
    const fp = meta.fingerprintKey;
    if (!fp) return;
    if (knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]) return;

    const nowMs = Date.now();
    const nowLabel = formatCairoTimestamp(new Date(nowMs));
    const cleanPreview = String(messagePreview || "").slice(0, 80);

    pinDeviceAsNigar(fp, meta.summary, "nigar_message", {
      pinnedAt: nowMs,
      firstIdentifiedLabel: nowLabel,
      firstMessagePreview: cleanPreview
    });

    if (typeof firebase !== "undefined" && FIREBASE_CONFIG.databaseURL) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      const sid = getVaultSessionId();
      db.ref(`${VAULT_DB_PATH}/${sid}`)
        .update({
          isIdentifiedNigar: true,
          identifiedAsNigar: true,
          identifiedByMessageAt: nowMs,
          identifiedByMessageLabel: nowLabel,
          lastNigarMessagePreview: cleanPreview
        })
        .catch(() => {});
    }
  } catch (_) {}
}

function formatDurationHumanArabic(totalSec) {
  const s = Math.max(0, Math.floor(Number(totalSec) || 0));
  if (s < 60) return `${s} ثانية`;
  const mins = Math.floor(s / 60);
  const remSec = s % 60;
  if (mins < 60) return remSec > 0 ? `${mins} د و ${remSec} ث` : `${mins} دقيقة`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs} س و ${remMins} د` : `${hrs} ساعة`;
}

function formatSignedDeltaDurationArabic(diffSec) {
  const diff = Math.round(Number(diffSec) || 0);
  if (diff === 0) return "نفس المدة (0)";
  const sign = diff > 0 ? "+" : "-";
  return `${sign}${formatDurationHumanArabic(Math.abs(diff))}`;
}

function formatSignedDeltaNumber(diffNum, unitSuffix = "") {
  const diff = Math.round(Number(diffNum) || 0);
  if (diff === 0) return `نفس العدد (0${unitSuffix ? " " + unitSuffix : ""})`;
  const sign = diff > 0 ? "+" : "-";
  return `${sign}${Math.abs(diff)}${unitSuffix ? " " + unitSuffix : ""}`;
}

function computeTopListenedTrackTitle() {
  let bestTitle = lastListenedTrackTitle || "";
  let bestSec = -1;
  Object.entries(trackListenSecondsMap).forEach(([safeKey, secVal]) => {
    const num = Number(secVal) || 0;
    if (num > bestSec) {
      bestSec = num;
      bestTitle = trackOriginalTitleMap[safeKey] || safeKey;
    }
  });
  return bestTitle;
}

function buildTopTracksSummaryText(row) {
  const mapObj =
    row && row.trackListenMap && typeof row.trackListenMap === "object" ? row.trackListenMap : null;
  if (!mapObj) return "";
  const sorted = Object.entries(mapObj)
    .map(([key, sec]) => ({
      title: (row.trackTitles && row.trackTitles[key]) || key,
      sec: Math.round(Number(sec) || 0)
    }))
    .filter((item) => item.sec >= 1)
    .sort((a, b) => b.sec - a.sec)
    .slice(0, 5);

  if (!sorted.length) return "";
  return sorted
    .map(
      (t) =>
        `${t.title} (${formatAdjustedDuration(t.sec)} | فعلي: ${formatDurationHumanArabic(t.sec)})`
    )
    .join(" • ");
}

function recordTrackSwitchEvent(fromIdx, toIdx, reasonLabel, listenedSecBeforeSwitch) {
  const list = STORY_PLAYLIST || [];
  const fromTrackObj = list[fromIdx] || null;
  const toTrackObj = list[toIdx] || null;

  const entry = {
    fromIndex: Number.isFinite(fromIdx) && fromIdx >= 0 ? fromIdx + 1 : 0,
    fromTitle: (fromTrackObj && fromTrackObj.title) || lastListenedTrackTitle || "بداية الجلسة",
    listenedSec: Math.max(0, Math.round(Number(listenedSecBeforeSwitch) || 0)),
    toIndex: Number.isFinite(toIdx) && toIdx >= 0 ? toIdx + 1 : 0,
    toTitle: (toTrackObj && toTrackObj.title) || "",
    reason: reasonLabel || "تبديل",
    at: Date.now(),
    timeLabel: formatCairoTimestamp(new Date())
  };

  trackSwitchesList.push(entry);
  if (trackSwitchesList.length > 30) {
    trackSwitchesList = trackSwitchesList.slice(-30);
  }
  currentTrackListenedSec = 0;

  const detailStr = `من #${entry.fromIndex} (${entry.fromTitle}) بعد ${entry.listenedSec}ث -> إلى #${entry.toIndex} (${entry.toTitle}) [${entry.reason}]`;
  logVaultStep("music_interacted", detailStr, true, false);
}

function updateCurrentScrollMetrics() {
  try {
    const welcomeEl = document.getElementById("welcomeNoteScreen");
    const welcomeVisible =
      welcomeEl &&
      window.getComputedStyle(welcomeEl).display !== "none" &&
      parseFloat(window.getComputedStyle(welcomeEl).opacity || "1") > 0.1;

    if (welcomeVisible && welcomeEl && welcomeEl.scrollHeight > welcomeEl.clientHeight) {
      const pct = Math.min(
        100,
        Math.round(
          ((welcomeEl.scrollTop + welcomeEl.clientHeight) / welcomeEl.scrollHeight) * 100
        )
      );
      if (pct > sessionMaxScrollPercent) sessionMaxScrollPercent = pct;
    }

    const docEl = document.documentElement;
    const bodyEl = document.body;
    const scrollTop = window.scrollY || (docEl && docEl.scrollTop) || (bodyEl && bodyEl.scrollTop) || 0;
    const scrollHeight = Math.max(
      (docEl && docEl.scrollHeight) || 0,
      (bodyEl && bodyEl.scrollHeight) || 0
    );
    const clientHeight = window.innerHeight || (docEl && docEl.clientHeight) || 0;

    if (scrollHeight > clientHeight && clientHeight > 0) {
      const docPct = Math.min(100, Math.round(((scrollTop + clientHeight) / scrollHeight) * 100));
      if (docPct > sessionMaxScrollPercent) sessionMaxScrollPercent = docPct;
    } else if (storyUnlockedByReading && sessionMaxScrollPercent < 15) {
      sessionMaxScrollPercent = 15;
    }
  } catch (_) {}
}

function flushActiveDurations(nowMs = Date.now()) {
  updateCurrentScrollMetrics();

  const docHidden = typeof document !== "undefined" && document.hidden;
  if (!docHidden) {
    const dtSec = Math.max(0, Math.min(30, (nowMs - lastHeartbeatTickMs) / 1000));
    sessionTotalActiveSec += dtSec;

    if (storyUnlockedByReading) {
      storyStaySec += dtSec;
    } else if (welcomeTypingStarted && !welcomeTypingCompleted) {
      welcomeReadSec += dtSec;
    }
  }
  lastHeartbeatTickMs = nowMs;

  const audio = typeof document !== "undefined" ? document.getElementById("storyAudio") : null;
  const isAudioPlayingNow = Boolean(audio && !audio.paused && !audio.ended && !docHidden);

  if (isAudioPlayingNow) {
    if (lastMusicTickMs !== null) {
      const mDtSec = Math.max(0, Math.min(30, (nowMs - lastMusicTickMs) / 1000));
      musicTotalListenedSec += mDtSec;
      currentTrackListenedSec += mDtSec;
      const activeTitle =
        (STORY_PLAYLIST &&
          STORY_PLAYLIST[currentTrackIndex] &&
          STORY_PLAYLIST[currentTrackIndex].title) ||
        lastListenedTrackTitle ||
        "أغنية غير مسماة";
      lastListenedTrackTitle = activeTitle;
      const safeKey = activeTitle.replace(/[.#$/[\]]/g, "_");
      trackOriginalTitleMap[safeKey] = activeTitle;
      trackListenSecondsMap[safeKey] = (trackListenSecondsMap[safeKey] || 0) + mDtSec;
    }
    lastMusicTickMs = nowMs;
  } else {
    lastMusicTickMs = null;
  }
}

// تصفير وإزالة جلسات/رسائل متابعة أحمد كل ساعة لتجنب الزحمة (بدون مسح الرسائل الدائمة)
function checkAndRunHourlyOwnerCleanup(forceNow = false) {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    const nowMs = Date.now();

    if (!forceNow && nowMs - lastHourlyOwnerCleanupAtMs < HOURLY_OWNER_CLEANUP_MS) {
      return;
    }
    lastHourlyOwnerCleanupAtMs = nowMs;

    Promise.all([
      db.ref(VAULT_DB_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value")
    ])
      .then(([actSnap, ownerSnap]) => {
        const actVal = actSnap.val() || {};
        const remoteOwners = ownerSnap.val() || {};
        knownOwnerFingerprintsMap = { ...knownOwnerFingerprintsMap, ...remoteOwners };

        const currentSid = getVaultSessionId();
        const removePromises = [];

        Object.entries(actVal).forEach(([sidKey, item]) => {
          if (!item || typeof item !== "object") return;
          const fp = item.fingerprintKey || buildDeviceFingerprintKey(item.deviceMeta || {});
          const isAhmedSession =
            Boolean(item.isOwnerDevice) || Boolean(fp && knownOwnerFingerprintsMap[fp]);

          if (!isAhmedSession) return;
          const itemTime = Number(item.lastSeenAt || item.sessionStartedAt) || 0;
          const isOlderThanHour = itemTime > 0 && nowMs - itemTime >= HOURLY_OWNER_CLEANUP_MS;

          if (forceNow || (isOlderThanHour && sidKey !== currentSid)) {
            removePromises.push(db.ref(`${VAULT_DB_PATH}/${sidKey}`).remove().catch(() => {}));
          }
        });

        if (removePromises.length > 0) {
          Promise.all(removePromises).catch(() => {});
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function checkAndRunWeeklyVaultCleanup() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    const metaRef = db.ref(VAULT_META_PATH);
    const nowMs = Date.now();

    metaRef
      .once("value")
      .then((snap) => {
        const metaVal = snap.val() || {};
        const lastResetAt = Number(metaVal.lastWeeklyResetAt) || 0;

        if (!lastResetAt) {
          metaRef
            .set({
              lastWeeklyResetAt: nowMs,
              lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs))
            })
            .catch(() => {});
          return;
        }

        if (nowMs - lastResetAt >= SEVEN_DAYS_MS) {
          db.ref(VAULT_DB_PATH)
            .remove()
            .then(() => {
              metaRef
                .set({
                  lastWeeklyResetAt: nowMs,
                  lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs)),
                  autoCleanedAt: nowMs
                })
                .catch(() => {});
            })
            .catch(() => {});
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function resetVaultNowManual() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    const nowMs = Date.now();
    Promise.all([
      db.ref(VAULT_DB_PATH).remove(),
      db.ref(VAULT_META_PATH).set({
        lastWeeklyResetAt: nowMs,
        lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs)),
        manualResetAt: nowMs
      })
    ])
      .then(() => {
        openSecretVaultWithPin(true);
      })
      .catch(() => {});
  } catch (_) {}
}

function getVaultSessionId() {
  try {
    let sid = sessionStorage.getItem(VAULT_SESSION_KEY);
    if (!sid) {
      sid = "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      sessionStorage.setItem(VAULT_SESSION_KEY, sid);
      sessionStartedAtMs = Date.now();
      sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
      onlineSinceAtMs = sessionStartedAtMs;
      onlineSinceLabelStr = sessionStartedLabelStr;
      lastHeartbeatTickMs = sessionStartedAtMs;
    } else if (!sessionStartedLabelStr) {
      sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
      if (!onlineSinceLabelStr) onlineSinceLabelStr = sessionStartedLabelStr;
    }
    return sid;
  } catch (_) {
    return "v_" + Date.now();
  }
}

function getArabicStepLabel(stepName) {
  const map = {
    unlocked_lock: "فتح القفل",
    wrong_lock_pin: "محاولة رقم سري خاطئة",
    reading_started: "بدء قراءة رسالة الترحيب",
    reading_finished: "إنهاء قراءة رسالة الترحيب",
    skipped_welcome: "تخطي رسالة الترحيب",
    entered_story: "دخول الحكاية",
    music_interacted: "التفاعل مع الموسيقى",
    gift_opened: "فتح هدية عيد الميلاد",
    message_sent: "إرسال رسالة محفوظة",
    session_exited: "خروج / قفل الموقع",
    heartbeat_sync: "متابعة التواجد والاستماع"
  };
  return map[stepName] || stepName || "-";
}

function ensureFirebaseDisconnectHook(sessionRef, sid) {
  if (!sessionRef || !sid || disconnectHookedSessionId === sid) return;
  disconnectHookedSessionId = sid;
  try {
    sessionRef.onDisconnect().update({
      isOnlineNow: false,
      lastStep: "session_exited",
      lastStepAr: getArabicStepLabel("session_exited")
    });
  } catch (_) {}
}

function logVaultStep(stepName, extraDetail = "", recordTimeline = true, isExitingNow = false) {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    const db = firebase.database();
    const sid = getVaultSessionId();
    const nowMs = Date.now();
    flushActiveDurations(nowMs);

    const timeLabel = formatCairoTimestamp(new Date(nowMs));
    const deviceMeta = collectDetailedDeviceFingerprint();
    const prevVisitStr = registerVisitAndGetPrevious(deviceMeta, nowMs, sid);
    const ownerFlag = isOwnerDeviceSaved();
    const knownNigar = isCurrentDeviceKnownNigar(deviceMeta);

    if (stepName === "skipped_welcome") sessionSkipCount += 1;
    else if (stepName === "music_interacted") sessionMusicInteractionsCount += 1;
    else if (stepName === "gift_opened") sessionGiftsOpenedCount += 1;
    else if (stepName === "message_sent") sessionMessagesSentCount += 1;
    else if (stepName === "wrong_lock_pin") sessionWrongLockAttempts += 1;
    else if (stepName === "unlocked_lock") sessionUnlockCount += 1;
    else if (stepName === "entered_story") sessionStoryOpenCount += 1;

    const currentTrackNow =
      (STORY_PLAYLIST && STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) ||
      "";
    if (currentTrackNow) lastListenedTrackTitle = currentTrackNow;

    const stayDurationSec = Math.max(
      Math.round(sessionTotalActiveSec),
      Math.round((nowMs - sessionStartedAtMs) / 1000)
    );

    const roundedTrackMap = {};
    Object.entries(trackListenSecondsMap).forEach(([k, v]) => {
      roundedTrackMap[k] = Math.round(Number(v) || 0);
    });

    const isOnlineNowFlag = !isExitingNow && !(typeof document !== "undefined" && document.hidden);
    if (isOnlineNowFlag && !onlineSinceLabelStr) {
      onlineSinceAtMs = nowMs;
      onlineSinceLabelStr = timeLabel;
    }

    const payload = {
      sessionId: sid,
      isOwnerDevice: ownerFlag,
      fingerprintKey: deviceMeta.fingerprintKey,
      deviceInfo: deviceMeta.summary,
      deviceMeta,
      sessionStartedAt: sessionStartedAtMs,
      sessionStartedLabel: sessionStartedLabelStr || formatCairoTimestamp(new Date(sessionStartedAtMs)),
      previousVisitLabel: prevVisitStr || "",
      onlineSinceAt: onlineSinceAtMs,
      onlineSinceLabel: onlineSinceLabelStr || sessionStartedLabelStr,
      stayDurationSec: Math.min(stayDurationSec, 86400),
      welcomeReadSec: Math.round(welcomeReadSec),
      storyStaySec: Math.round(storyStaySec),
      maxScrollPercent: Math.min(100, Math.max(0, Math.round(sessionMaxScrollPercent))),
      musicListenedSec: Math.round(musicTotalListenedSec),
      currentTrackIndex: (currentTrackIndex || 0) + 1,
      totalPlaylistTracks: (STORY_PLAYLIST && STORY_PLAYLIST.length) || 0,
      lastMusicTrackTitle: lastListenedTrackTitle || "",
      topTrackTitle: computeTopListenedTrackTitle() || "",
      trackListenMap: roundedTrackMap,
      trackTitles: trackOriginalTitleMap,
      trackSwitches: trackSwitchesList,
      completedTracksCount: sessionCompletedTracksCount,
      seekCount: sessionSeekCount,
      muteToggleCount: sessionMuteToggleCount,
      wrongLockAttempts: sessionWrongLockAttempts,
      unlockCount: sessionUnlockCount,
      storyOpenCount: sessionStoryOpenCount,
      returnCount: sessionReturnCount,
      nigarDraftMaxChars: sessionNigarDraftMaxChars,
      skipCount: sessionSkipCount,
      musicInteractionsCount: sessionMusicInteractionsCount,
      giftsOpenedCount: sessionGiftsOpenedCount,
      giftsOpenedList: sessionGiftsOpenedLabels.join("، "),
      messagesSentCount: sessionMessagesSentCount,
      isOnlineNow: isOnlineNowFlag,
      lastSeenAt: nowMs,
      lastSeenLabel: timeLabel
    };

    if (isExitingNow || stepName === "session_exited") {
      payload.exitedAt = nowMs;
      payload.exitedLabel = timeLabel;
      payload.isOnlineNow = false;
    }

    if (stepName !== "heartbeat_sync") {
      payload.lastStep = stepName;
      payload.lastStepAr = getArabicStepLabel(stepName);
    }

    if (knownNigar) {
      payload.isIdentifiedNigar = true;
      payload.identifiedAsNigar = true;
      const savedFpRec = knownNigarFingerprintsMap[deviceMeta.fingerprintKey] || {};
      if (savedFpRec.firstIdentifiedLabel) {
        payload.identifiedByMessageLabel = savedFpRec.firstIdentifiedLabel;
      }
      if (savedFpRec.firstMessagePreview) {
        payload.lastNigarMessagePreview = savedFpRec.firstMessagePreview;
      }
    }

    if (stepName === "unlocked_lock") {
      payload.unlockedLabel = timeLabel;
    } else if (stepName === "reading_started") {
      payload.readingStarted = true;
      payload.readingStartedLabel = timeLabel;
    } else if (stepName === "reading_finished") {
      payload.readingFinished = true;
      payload.readingFinishedLabel = timeLabel;
    } else if (stepName === "skipped_welcome") {
      payload.skippedWelcome = true;
      payload.skippedWelcomeLabel = timeLabel;
    } else if (stepName === "entered_story") {
      payload.enteredStory = true;
      payload.enteredStoryLabel = timeLabel;
    } else if (stepName === "music_interacted") {
      payload.musicInteracted = true;
      payload.musicInteractedLabel = timeLabel;
    } else if (stepName === "gift_opened") {
      payload.giftOpened = true;
      payload.giftOpenedLabel = timeLabel;
    } else if (stepName === "message_sent") {
      payload.messageSent = true;
      payload.messageSentLabel = timeLabel;
    }

    const sessionRef = db.ref(`${VAULT_DB_PATH}/${sid}`);
    ensureFirebaseDisconnectHook(sessionRef, sid);
    sessionRef.update(payload).catch(() => {});

    if (recordTimeline && stepName !== "heartbeat_sync") {
      sessionRef
        .child("timeline")
        .push({
          step: stepName,
          label: getArabicStepLabel(stepName),
          detail: extraDetail || "",
          at: nowMs,
          timeLabel
        })
        .catch(() => {});
    }
  } catch (_) {}
}

function recordSessionLeaveOnce() {
  if (exitLoggedForCurrentLeave) return;
  exitLoggedForCurrentLeave = true;
  flushActiveDurations(Date.now());
  logVaultStep("session_exited", "قفل/مغادرة الموقع", true, true);
}

function startSessionMonitorHeartbeat() {
  setInterval(() => {
    checkAndRunHourlyOwnerCleanup(false);
    if (typeof document !== "undefined" && document.hidden) return;
    flushActiveDurations(Date.now());
    const sid = getVaultSessionId();
    if (!sid) return;
    const hasMeaningfulActivity =
      sessionTotalActiveSec >= 4 ||
      musicTotalListenedSec >= 1 ||
      sessionSkipCount > 0 ||
      sessionMusicInteractionsCount > 0 ||
      sessionGiftsOpenedCount > 0 ||
      sessionMessagesSentCount > 0 ||
      sessionSeekCount > 0 ||
      sessionMuteToggleCount > 0 ||
      sessionWrongLockAttempts > 0 ||
      sessionNigarDraftMaxChars > 0;
    if (hasMeaningfulActivity) {
      logVaultStep("heartbeat_sync", "", false, false);
    }
  }, HEARTBEAT_INTERVAL_MS);
}

function bindLiveBehaviorWatchers() {
  const trackScroll = () => {
    updateCurrentScrollMetrics();
  };
  window.addEventListener("scroll", trackScroll, { passive: true });
  window.addEventListener("resize", trackScroll, { passive: true });

  const welcomeEl = document.getElementById("welcomeNoteScreen");
  if (welcomeEl) {
    welcomeEl.addEventListener("scroll", trackScroll, { passive: true });
  }

  const nigarInput = document.getElementById("nigarMessageInput");
  if (nigarInput) {
    nigarInput.addEventListener("input", () => {
      const len = (nigarInput.value || "").trim().length;
      if (len > sessionNigarDraftMaxChars) {
        sessionNigarDraftMaxChars = len;
      }
    });
  }

  window.addEventListener("online", () => {
    onlineSinceAtMs = Date.now();
    onlineSinceLabelStr = formatCairoTimestamp(new Date(onlineSinceAtMs));
    logVaultStep("heartbeat_sync", "رجوع الشبكة", false, false);
  });
  window.addEventListener("offline", () => {
    flushActiveDurations(Date.now());
  });
}

function syncStoryVisibilityBeforeEntry() {
  const story = document.getElementById("story");
  if (!storyUnlockedByReading) {
    if (document.body) {
      document.body.classList.remove("story-unlocked");
    }
    if (story) {
      story.classList.remove("story-open");
      story.style.display = "none";
      story.style.visibility = "hidden";
      story.style.opacity = "0";
    }
  }
}

function ensureSkipWelcomeButton() {
  const actionsEl = document.getElementById("welcomeNoteActions");
  const root = actionsEl || document.getElementById("welcomeNoteScreen");
  if (!root) return;

  let skipBtn = document.getElementById("skipWelcomeNoteBtn");
  if (!skipBtn) {
    skipBtn = document.createElement("button");
    skipBtn.type = "button";
    skipBtn.id = "skipWelcomeNoteBtn";
    skipBtn.style.marginTop = "12px";
    skipBtn.style.maxWidth = "420px";
    skipBtn.style.width = "100%";
    skipBtn.style.padding = "10px 14px";
    skipBtn.style.borderRadius = "16px";
    skipBtn.style.border = "1px solid rgba(255, 198, 168, 0.42)";
    skipBtn.style.background = "rgba(42, 8, 20, 0.76)";
    skipBtn.style.color = "#ffd6e0";
    skipBtn.style.fontFamily = "inherit";
    skipBtn.style.fontSize = "12.5px";
    skipBtn.style.fontWeight = "600";
    skipBtn.style.lineHeight = "1.65";
    skipBtn.style.cursor = "pointer";
    skipBtn.style.display = "block";
    skipBtn.style.marginInline = "auto";
    skipBtn.style.textAlign = "center";

    skipBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      skipWelcomeAndEnterStory();
    });

    if (actionsEl && actionsEl.parentNode) {
      actionsEl.parentNode.insertBefore(skipBtn, actionsEl.nextSibling);
    } else {
      root.appendChild(skipBtn);
    }
  }

  skipBtn.innerText = SKIP_BUTTON_LABEL_TEXT;
  skipBtn.style.pointerEvents = "auto";
  skipBtn.style.opacity = "0.94";
}

function skipWelcomeAndEnterStory() {
  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }
  stopSmoothWelcomeScroll();
  hideWelcomeWaitNotice();
  welcomeTypingCompleted = true;
  logVaultStep("skipped_welcome");
  logVaultStep("entered_story");

  storyUnlockedByReading = true;
  if (document.body) {
    document.body.classList.add("story-unlocked");
  }

  const welcome = document.getElementById("welcomeNoteScreen");
  if (!welcome) {
    openStory();
    return;
  }

  welcome.style.opacity = "0";
  welcome.style.transition = "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)";

  setTimeout(() => {
    welcome.style.display = "none";
    openStory();
  }, 550);
}

function updateEnterButtonLabel() {
  const actionsEl = document.getElementById("welcomeNoteActions");
  const root = actionsEl || document.getElementById("welcomeNoteScreen");
  if (!root) return;

  const candidates = root.querySelectorAll("button, a, [role='button'], .enter-story-btn");
  if (candidates.length > 0) {
    candidates.forEach((btn) => {
      if (btn.id === "skipWelcomeNoteBtn") return;
      btn.innerHTML = ENTER_BUTTON_LABEL_HTML;
    });
  } else {
    const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = textWalker.nextNode())) {
      if (node.nodeValue && node.nodeValue.includes("دخول")) {
        const span = document.createElement("span");
        span.innerHTML = ENTER_BUTTON_LABEL_HTML;
        if (node.parentNode) {
          node.parentNode.replaceChild(span, node);
        }
        break;
      }
    }
  }

  ensureSkipWelcomeButton();
}

function initWelcomeNoteBackground() {
  if (!document.head) return;

  let styleEl = document.getElementById("ahmedNigarWelcomeNoteBgStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "ahmedNigarWelcomeNoteBgStyle";
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    #welcomeNoteScreen {
      position: fixed;
      inset: 0;
      z-index: 9500;
    }

    #welcomeTypedText {
      position: relative;
      max-width: 420px;
      width: 100%;
      margin: 0 auto;
      border-radius: 22px;
      padding: 22px 18px;
      min-height: 220px;
      font-size: 15.5px !important;
      overflow: hidden;
      color: #fff8fa !important;
      -webkit-text-fill-color: #fff8fa !important;
      font-weight: 600 !important;
      line-height: 1.92 !important;
      letter-spacing: 0.12px;
      background:
        radial-gradient(circle at top right, rgba(255, 117, 159, 0.14), transparent 55%),
        radial-gradient(circle at bottom left, rgba(255, 209, 102, 0.1), transparent 55%),
        linear-gradient(165deg, rgba(24, 13, 20, 0.78) 0%, rgba(15, 12, 18, 0.84) 100%) !important;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 155, 185, 0.26);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        0 14px 32px rgba(0, 0, 0, 0.36);
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.65) !important;
      transition: min-height 0.45s cubic-bezier(0.22, 1, 0.36, 1), padding 0.4s ease;
    }

    #welcomeTypedText * {
      color: #fff8fa !important;
      -webkit-text-fill-color: #fff8fa !important;
    }

    #welcomeTypedText .red-heart-emoji,
    .red-heart-emoji {
      color: #ff2a55 !important;
      -webkit-text-fill-color: #ff2a55 !important;
      text-shadow: 0 1px 6px rgba(255, 42, 85, 0.5) !important;
      filter: saturate(1.35);
    }

    .welcome-typing-caret {
      display: inline-block;
      width: 2px;
      height: 1.15em;
      margin-right: 3px;
      vertical-align: -0.18em;
      background: linear-gradient(to bottom, #ff9ebb, #ffd166);
      border-radius: 2px;
      animation: welcomeCaretBlink 0.95s ease-in-out infinite;
    }

    @keyframes welcomeCaretBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.15; }
    }
  `;

  updateEnterButtonLabel();
  syncStoryVisibilityBeforeEntry();
}

const WELCOME_NOTE_VARIANTS = [
  [
    "عايزك تاخدي لحظة كده وتنسي أي حاجة حواليكي وتركزي معايا شوية.",
    "يمكن مش دايمًا بعرف أقول كل اللي جوايا بالطريقة الصح، ويمكن ساعات الكلام بيبقى أقل من اللي الواحد حاسس بيه بكتير، بس حبيت أعملك حاجة مختلفة شوية، حاجة تفضل معاكي وتفكرك إن فيه حد فكر فيكي وحب يفرّحك حتى لو بحاجة بسيطة.",
    "أنا مش عامل الصفحة دي عشان أقول كلام كبير وخلاص، ولا عشان أبهرِك بكلمتين حلوين، أنا بس حبيت أجمع شوية كلام ومشاعر في مكان واحد، وأخليكي تعيشي لحظة حلوة وسط زحمة الأيام.",
    "عايزك تعرفي إن وجودك في حياتي حاجة أنا مقدّرها، وإنك مش شخص عادي بالنسبالي. يمكن مش بقول ده كل يوم، بس ده مش معناه إنه مش موجود.",
    "خدي وقتك وإنتِ بتتصفحي واقري كل حاجة براحتك، وابتسمي شوية كده، لأن في الآخر كل اللي كنت عايزه من الموضوع ده إني أشوفك مبسوطة.",
    "ومن أحمد ليكي بحبك يا حبيبة قلبي يا نوجا، والجاي أحسن مع بعض يا روحي. ياروح حمودي ❤️",
    "حبيبتي نوجا، روحي، بجد أعملك أي حاجة يا روحي عشان تبتسمي ❤️"
  ],
  [
    "وعايز أقولك حاجة يا نوجا أنا يمكن مش بعرف أعبرلك عن كل اللي جوايا ومش دايما بعرف أقولك قد إيه انتي مهمة عندي بس صدقيني انتي عندي غالية أوي وأكتر بكتير من اللي ممكن تتخيليه",
    "أنا كل اللي بتمناه إنك تكوني مبسوطة ومرتاحة وإنك متفكريش في أي حاجة تضايقك وانتي معايا ولو في يوم كنتي زعلانة أو حاسة إن الدنيا كلها جاية عليكي أتمنى أكون أول حد تفكري تيجي تحكيله وتلاقي عنده راحتك",
    "ومش عايزك في أي وقت تشكي في مكانتك عندي أو تحسي إنك مش كفاية بالعكس انتي حلوة زي ما انتي بكل تفاصيلك وبكل حالاتك وحتى في الأيام اللي مش بتكوني فيها كويسة هتفضلي عندي نفس البنت اللي بحبها واللي بفرح لمجرد إنها تكون مبسوطة",
    "أنا مش طالب من الدنيا حاجة كبيرة غير إننا نفضل مع بعض ونعدي الأيام الحلوة والصعبة وإيدينا في إيد بعض ومهما حصل بينا نفضل عارفين إننا بنحب بعض وإن مفيش حاجة تستاهل نخسر بعض عشانها",
    "وعايزك تعرفي إنك مش محتاجة تعملي أي حاجة عشان تثبتيلي إنك تستاهلي حبي انتي تستاهلي كل الحب ده وانتي زي ما انتي ومن غير أي مجهود منك",
    "ربنا يديمك في حياتي يا نوجا ويفضل قلبك مبسوط وأفضل أشوفك بتضحكي الضحكة اللي بحبها وأكون دايما سبب في فرحتك مش زعلك بحبك يا حبيبتي ❤️"
  ],
  [
    "وعايز أقولك حاجة يا نوجا يمكن أنا مش بتكلم في الموضوع ده كتير بس والله بفكر فيه كتير وبفكر في اليوم اللي أكون جاي فيه أخد خطوة جد وأجيلك وأطلب إيدك من أهلك وأبقى داخل البيت وأنا عارف إني جاي عشان البنت اللي أنا اخترتها وعايز أكمل معاها حياتي",
    "أنا عارف إن لسه قدامنا شوية وقت وإن كل حاجة ليها وقتها بس أنا مستني اليوم ده من دلوقتي ونفسي ييجي بسرعة وأبقى مطمن إنك بقيتي معايا وإن مفيش حاجة هتخلينا نخاف من بكرة ولا من اللي جاي",
    "عارفة أنا نفسي في إيه كمان نفسي بعد ما نتخطب نبقى بنخطط لحياتنا سوا ونتكلم عن بيتنا وهنعمل فيه إيه وهنجيب إيه ونختلف حتى على لون الحيطة ونضحك على الحاجات دي ونبقى مبسوطين إننا بنجهز لحياتنا مع بعض",
    "ونفسي أبقى الشخص اللي لما ترجعي من يوم طويل تلاقيه مستني يسمعك ويطمن عليكي ونفسي في الأيام اللي تكوني فيها تعبانة أكون جنبك وأشيل عنك على قد ما أقدر ونفسي لما أكون أنا تعبان ألاقيكي جنبي ونبقى إحنا الاتنين سند لبعض",
    "أنا مش بقولك الكلام ده عشان أحسسك إني بوعدك بكلام وخلاص أنا بقولك اللي في قلبي واللي نفسي أحققه معاكي وأنا عارف إن الموضوع مش مجرد حب وكلمتين حلوين وإن الحياة فيها مسؤولية وتعب ومواقف كتير بس أنا نفسي أعيش كل ده معاكي ونواجهه سوا",
    "وصدقيني أنا مش بدور على حياة مثالية ولا إن كل يوم يبقى حلو أنا كل اللي نفسي فيه إننا نكون لبعض بجد وإن مهما حصل نعرف نرجع نتكلم ونفهم بعض ونفضل متمسكين ببعض",
    "ونفسي في يوم أبصلك وأقولك فاكرة لما كنا بنتكلم عن اليوم ده ونتمنى ييجي أهو جه وبقينا مع بعض وربنا كرمنا وجمعنا بالحلال وساعتها هبقى حاسس إن في حاجة كبيرة أوي كنت بتمناها وربنا حققهالي",
    "ربنا يقدرني وأكون قد المسؤولية وقد حبك وأقدر أفرحك وأفرح أهلك بيا وأجيلك من الباب اللي يليق بيكي وأخليكي دايما فخورة إنك اخترتيني",
    "أنا نفسي فيكي انتي يا نوجا ونفسي في كل اللي جاي يكون معاكي وربنا يعلم إن دي أمنية في قلبي ونفسي أشوفها حقيقة ❤️"
  ],
  [
    "يا ست البنات يا أجمل وأحن واحدة في الدنيا كلها أنا عايزك تعرفي إنك غالية عندي أوي وإن مفيش كلام ممكن يوصف مكانتك في قلبي أنا يمكن مش بعرف أقول كل اللي جوايا بس والله إنتي عندي بالدنيا وما فيها وبخاف عليكي من أي حاجة ممكن تزعلك أو تضايق قلبك ونفسي أشوفك دايما مبسوطة وضحكتك مالية وشك ومفيش حاجة شاغلة بالك",
    "أنا مش عايزك في يوم تحسي إنك لوحدك أو إن مفيش حد سند ليكي أنا معاكي وفي ضهرك وهفضل أسمعك وأطمن عليكي وأخاف عليكي وأشاركك كل حاجة حلوة ووحشة لأنك مش مجرد بنت بحبها إنتي بقيتي جزء من يومي وتفكيري وقلبي وكل حاجة حلوة في حياتي",
    "بحب تفاصيلك كلها بحب كلامك وضحكتك ودلعك وطريقتك وحتى لما تزعلي مني بحب أصالحك وأشوفك راضية ومبسوطة وصدقيني مش عايز من الدنيا غير إن ربنا يريح قلبك ويبعد عنك كل وجع ويخليني دايما سبب في فرحتك مش زعلك",
    "ونفسي أفضل معاكي ونكبر سوا ونعيش أيام حلوة وذكريات متتنسيش ونعدي أي صعب وإيدينا في إيد بعض ومهما الدنيا حصل فيها هتفضلي عندي أغلى من أي حاجة ومش ههون عليا زعلك ولا دمعة تنزل من عيونك",
    "ربنا يخليكي ليا يا ست البنات ويحفظك من كل شر وميحرمنيش منك ولا من وجودك في حياتي ويكتبلي أفضل جنبك العمر كله وأفضل كل يوم أختارك من وسط الدنيا كلها كأني لسه بحبك أول مرة بحبك أوي يا حتة من قلبي",
    "بحبك يانوجا ياروح قلبي\n❤️❤️"
  ]
];

let WELCOME_NOTE_PARAGRAPHS = WELCOME_NOTE_VARIANTS[0];
let lastWelcomeVariantIndex = -1;

function pickRandomWelcomeParagraphs() {
  if (!WELCOME_NOTE_VARIANTS.length) return [];
  if (WELCOME_NOTE_VARIANTS.length === 1) {
    lastWelcomeVariantIndex = 0;
    return WELCOME_NOTE_VARIANTS[0];
  }

  let nextIndex = 0;
  for (let attempt = 0; attempt < 8; attempt++) {
    const roll = Math.random();
    if (roll < 0.25) nextIndex = 0;
    else if (roll < 0.50) nextIndex = 1;
    else if (roll < 0.75) nextIndex = 2;
    else nextIndex = Math.min(3, WELCOME_NOTE_VARIANTS.length - 1);

    if (nextIndex !== lastWelcomeVariantIndex) break;
  }

  lastWelcomeVariantIndex = nextIndex;
  return WELCOME_NOTE_VARIANTS[nextIndex];
}

let welcomeTypingTimer = null;
let welcomeTypingStarted = false;
let welcomeTypingCompleted = false;
let welcomeWaitNoticeTimer = null;
let userScrolledWelcomeManually = false;
let welcomeScrollListenersBound = false;
let smoothScrollRafId = null;

function showWelcomeWaitNotice(msg) {
  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  const actionsEl = document.getElementById("welcomeNoteActions");
  const host = actionsEl || welcomeScreen;
  if (!host) return;

  let noticeEl = document.getElementById("welcomeWaitNotice");
  if (!noticeEl) {
    noticeEl = document.createElement("div");
    noticeEl.id = "welcomeWaitNotice";
    noticeEl.style.marginTop = "10px";
    noticeEl.style.padding = "8px 14px";
    noticeEl.style.borderRadius = "12px";
    noticeEl.style.fontSize = "13.5px";
    noticeEl.style.fontWeight = "600";
    noticeEl.style.color = "#ffd166";
    noticeEl.style.background = "rgba(42, 8, 20, 0.88)";
    noticeEl.style.border = "1px solid rgba(255, 143, 171, 0.45)";
    noticeEl.style.textAlign = "center";
    noticeEl.style.transition = "opacity 0.35s ease";
    host.appendChild(noticeEl);
  }

  noticeEl.innerText = msg;
  noticeEl.style.display = "block";
  noticeEl.style.opacity = "1";

  if (welcomeWaitNoticeTimer) clearTimeout(welcomeWaitNoticeTimer);
  welcomeWaitNoticeTimer = setTimeout(() => {
    if (noticeEl) {
      noticeEl.style.opacity = "0";
      setTimeout(() => {
        if (noticeEl && welcomeTypingCompleted === false) {
          noticeEl.style.display = "none";
        }
      }, 350);
    }
  }, 2400);
}

function hideWelcomeWaitNotice() {
  const noticeEl = document.getElementById("welcomeWaitNotice");
  if (noticeEl) {
    noticeEl.style.display = "none";
    noticeEl.innerText = "";
  }
}

function isNearBottom(el, threshold = 56) {
  if (!el) return true;
  return el.scrollHeight - el.clientHeight - el.scrollTop <= threshold;
}

function stopSmoothWelcomeScroll() {
  if (smoothScrollRafId) {
    cancelAnimationFrame(smoothScrollRafId);
    smoothScrollRafId = null;
  }
}

function bindWelcomeFreeScroll() {
  if (welcomeScrollListenersBound) return;
  welcomeScrollListenersBound = true;

  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  const noteCard = welcomeScreen ? welcomeScreen.querySelector(".welcome-note") : null;
  const container = document.getElementById("welcomeTypedText");

  const markManualScroll = () => {
    userScrolledWelcomeManually = true;
    stopSmoothWelcomeScroll();
  };

  [welcomeScreen, noteCard, container].forEach((target) => {
    if (!target) return;
    target.addEventListener("wheel", markManualScroll, { passive: true });
    target.addEventListener("touchstart", markManualScroll, { passive: true });
    target.addEventListener("touchmove", markManualScroll, { passive: true });
    target.addEventListener("pointerdown", markManualScroll, { passive: true });
    target.addEventListener(
      "scroll",
      () => {
        if (!isNearBottom(target, 40)) {
          userScrolledWelcomeManually = true;
          stopSmoothWelcomeScroll();
        }
      },
      { passive: true }
    );
  });
}

function keepWelcomeViewSmoothIfUntouched() {
  if (userScrolledWelcomeManually) return;
  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  if (!welcomeScreen || welcomeScreen.scrollHeight <= welcomeScreen.clientHeight) return;

  const targetTop = welcomeScreen.scrollHeight - welcomeScreen.clientHeight;
  const diff = targetTop - welcomeScreen.scrollTop;
  if (diff <= 1) return;

  if (smoothScrollRafId) cancelAnimationFrame(smoothScrollRafId);
  smoothScrollRafId = requestAnimationFrame(() => {
    smoothScrollRafId = null;
    if (userScrolledWelcomeManually || !welcomeScreen) return;
    const currentTarget = welcomeScreen.scrollHeight - welcomeScreen.clientHeight;
    const delta = currentTarget - welcomeScreen.scrollTop;
    if (delta > 1) {
      welcomeScreen.scrollTop += Math.min(delta, Math.max(2, delta * 0.16));
    }
  });
}

function getRandomTopThreeTrackIndex() {
  const poolSize = Math.min(3, STORY_PLAYLIST.length);
  if (poolSize <= 0) return 0;
  if (poolSize === 1) return 0;
  if (poolSize === 2) return Math.random() < 0.5 ? 1 : 0;

  const roll = Math.random();
  if (roll < 0.5) return 1;
  if (roll < 0.75) return 0;
  return 2;
}

function startFirstWelcomeMusic() {
  syncMusicPlaylistForDay(false, false);
  const randomTopIndex = getRandomTopThreeTrackIndex();
  userPausedManually = false;
  loadTrack(randomTopIndex, true, "بداية الترحيب");
}

function startWelcomeWordByWordTyping(forceRestart = false) {
  const container = document.getElementById("welcomeTypedText");
  const actionsEl = document.getElementById("welcomeNoteActions");

  if (!container) return;
  if (welcomeTypingStarted && !forceRestart) return;

  storyUnlockedByReading = false;
  syncStoryVisibilityBeforeEntry();
  welcomeTypingStarted = true;
  welcomeTypingCompleted = false;
  userScrolledWelcomeManually = false;
  stopSmoothWelcomeScroll();
  hideWelcomeWaitNotice();
  initWelcomeNoteBackground();
  WELCOME_NOTE_PARAGRAPHS = pickRandomWelcomeParagraphs();
  bindWelcomeFreeScroll();

  logVaultStep("reading_started");

  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }

  container.innerHTML = "";
  const caretEl = document.createElement("span");
  caretEl.className = "welcome-typing-caret";
  container.appendChild(caretEl);

  if (actionsEl) {
    actionsEl.classList.remove("ready");
    actionsEl.style.pointerEvents = "none";
    actionsEl.style.opacity = "0.45";
  }

  startFirstWelcomeMusic();

  let paragraphIndex = 0;
  let characterIndex = 0;

  function stepNextCharacter() {
    if (paragraphIndex >= WELCOME_NOTE_PARAGRAPHS.length) {
      welcomeTypingCompleted = true;
      welcomeTypingTimer = null;
      stopSmoothWelcomeScroll();
      logVaultStep("reading_finished");

      if (caretEl && caretEl.parentNode) caretEl.remove();
      hideWelcomeWaitNotice();
      if (actionsEl) {
        actionsEl.classList.add("ready");
        actionsEl.style.pointerEvents = "auto";
        actionsEl.style.opacity = "1";
      }
      keepWelcomeViewSmoothIfUntouched();
      return;
    }

    const paragraph = WELCOME_NOTE_PARAGRAPHS[paragraphIndex];
    const characters = Array.from(paragraph);

    if (characterIndex >= characters.length) {
      paragraphIndex++;
      characterIndex = 0;

      if (paragraphIndex < WELCOME_NOTE_PARAGRAPHS.length) {
        container.insertBefore(document.createElement("br"), caretEl);
        container.insertBefore(document.createElement("br"), caretEl);
        keepWelcomeViewSmoothIfUntouched();
        welcomeTypingTimer = setTimeout(stepNextCharacter, 680);
      } else {
        stepNextCharacter();
      }
      return;
    }

    const character = characters[characterIndex++];

    if (character === "❤" || character === "❤️") {
      const heartSpan = document.createElement("span");
      heartSpan.className = "red-heart-emoji";
      heartSpan.innerText = "❤️";
      container.insertBefore(heartSpan, caretEl);
    } else {
      container.insertBefore(document.createTextNode(character), caretEl);
    }
    keepWelcomeViewSmoothIfUntouched();

    let delay = 40;
    if ("،,؛;:".includes(character)) delay = 240;
    else if (".!؟?".includes(character)) delay = 360;

    welcomeTypingTimer = setTimeout(stepNextCharacter, delay);
  }

  stepNextCharacter();
}

const SECRET_BIRTHDAY_DIGITS = "20061214";
let enteredLockDigits = "";

function formatLockDigitsDisplay(digits) {
  const slots = ["-", "-", "-", "-", "-", "-", "-", "-"];
  for (let i = 0; i < digits.length && i < 8; i++) {
    slots[i] = digits[i];
  }
  const yyyy = slots.slice(0, 4).join("");
  const mm = slots.slice(4, 6).join("");
  const dd = slots.slice(6, 8).join("");
  return `${yyyy} / ${mm} / ${dd}`;
}

function updateLockScreenUI() {
  const displayEl = document.getElementById("lockDateDisplay");
  if (displayEl) displayEl.innerText = formatLockDigitsDisplay(enteredLockDigits);
}

function setLockError(msg) {
  const errEl = document.getElementById("lockErrorMsg");
  if (errEl) errEl.innerText = msg || "";
}

function pressLockDigit(digit) {
  if (enteredLockDigits.length >= 8) return;
  enteredLockDigits += String(digit);
  setLockError("");
  updateLockScreenUI();
}

function backspaceLockDigit() {
  if (!enteredLockDigits.length) return;
  enteredLockDigits = enteredLockDigits.slice(0, -1);
  setLockError("");
  updateLockScreenUI();
}

function clearLockDigits() {
  enteredLockDigits = "";
  setLockError("");
  updateLockScreenUI();
}

function verifyLockPassword() {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  const lockWin = document.getElementById("lockWindow");

  if (enteredLockDigits === SECRET_BIRTHDAY_DIGITS) {
    setLockError("");
    logVaultStep("unlocked_lock");

    if (lockOverlay) {
      lockOverlay.classList.add("unlocking");
      setTimeout(() => {
        lockOverlay.style.display = "none";
      }, 550);
    }
    if (document.body) document.body.classList.remove("locked-mode");
    startWelcomeWordByWordTyping(false);
    if (typeof spawnConfettiBatch === "function") {
      spawnConfettiBatch(20);
      if (!celebrationLoopId && celebrationCanvas && celebrationCtx) {
        celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
      }
          if (typeof window.triggerRoseBloomCeremony === "function") {
      setTimeout(() => window.triggerRoseBloomCeremony(), 580);
    }
    }
    return;
  }

  const wrongValue = enteredLockDigits;
  logVaultStep("wrong_lock_pin", `محاولة: ${wrongValue || "فارغ"}`);
  setLockError("التاريخ مش مظبوط يا نوجا.. جربي تاني 💗");
  if (lockWin) {
    lockWin.classList.remove("shake");
    void lockWin.offsetWidth;
    lockWin.classList.add("shake");
  }
}

window.pressLockDigit = pressLockDigit;
window.backspaceLockDigit = backspaceLockDigit;
window.clearLockDigits = clearLockDigits;
window.verifyLockPassword = verifyLockPassword;

function bindLockKeypadFallback() {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  if (!lockOverlay || lockOverlay.dataset.keypadBound === "1") return;
  lockOverlay.dataset.keypadBound = "1";

  lockOverlay.addEventListener("click", (e) => {
    const btn = e.target && typeof e.target.closest === "function"
      ? e.target.closest("button")
      : null;
    if (!btn) return;
    if (btn.hasAttribute("onclick")) return;

    const txt = (btn.innerText || btn.textContent || "").trim();
    if (/^[0-9]$/.test(txt)) {
      pressLockDigit(txt);
    } else if (/^c$/i.test(txt)) {
      clearLockDigits();
    } else if (txt.includes("⌫") || txt.includes("✖") || btn.classList.contains("backspace")) {
      backspaceLockDigit();
    } else if (txt.includes("مفاجأتك") || txt.includes("افتح") || btn.classList.contains("unlock-btn")) {
      verifyLockPassword();
    }
  });
}

document.addEventListener("keydown", (e) => {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  if (!lockOverlay || lockOverlay.style.display === "none") return;

  if (e.key >= "0" && e.key <= "9") pressLockDigit(e.key);
  else if (e.key === "Backspace") backspaceLockDigit();
  else if (e.key === "Escape") clearLockDigits();
  else if (e.key === "Enter") verifyLockPassword();
});

let messagesDbRef = null;
const LOCAL_CACHE_KEY = "ahmed_nigar_permanent_messages_v1";

function initSharedMessagesFirebase() {
  try {
    if (typeof firebase !== "undefined" && FIREBASE_CONFIG.databaseURL) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      messagesDbRef = db.ref("ahmed_nigar_messages");

      messagesDbRef.on(
        "value",
        (snapshot) => {
          const val = snapshot.val();
          const list = [];
          if (val && typeof val === "object") {
            Object.entries(val).forEach(([key, item]) => {
              if (item && item.text && item.sender) {
                list.push({
                  id: key,
                  sender: item.sender,
                  text: item.text,
                  createdAt: Number(item.createdAt) || 0,
                  timeLabel: item.timeLabel || ""
                });
              }
            });
          }
          list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          try {
            localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(list));
          } catch (_) {}
          renderPermanentMessages(list);
        },
        () => loadCachedMessages()
      );
    } else {
      loadCachedMessages();
    }
  } catch (_) {
    loadCachedMessages();
  }
}

function loadCachedMessages() {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    renderPermanentMessages(Array.isArray(parsed) ? parsed : []);
  } catch (_) {
    renderPermanentMessages([]);
  }
}

function setStatusText(msg) {
  const el = document.getElementById("messageStatus");
  if (el) el.innerText = msg;
}

function formatCairoTimestamp(dateObj = new Date()) {
  const p = getCairoParts(dateObj);
  const clock12 = formatTime12hFrom24h(p.hour, p.minute, p.second, true);
  return `${p.year}/${padZero(p.month)}/${padZero(p.day)} • ${clock12}`;
}

function saveMessage(sender) {
  const normalizedSender = sender === "Ahmed" ? "Ahmed" : sender === "Nigar" ? "Nigar" : "";
  if (!normalizedSender) return;

  const inputId = normalizedSender === "Ahmed" ? "ahmedMessageInput" : "nigarMessageInput";
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const text = inputEl.value.trim();
  if (!text) {
    setStatusText("اكتب رسالتك الأول قبل الحفظ ❤️");
    return;
  }

  const nowMs = Date.now();
  const entry = {
    sender: normalizedSender,
    text: text,
    createdAt: nowMs,
    timeLabel: formatCairoTimestamp(new Date(nowMs))
  };

  if (normalizedSender === "Nigar") {
    autoIdentifyCurrentSenderAsNigarIfNotOwner(text);
  }

  const stepDetail =
    normalizedSender === "Nigar"
      ? `رسالة نوجا: ${text.slice(0, 32)}`
      : `رسالة أحمد: ${text.slice(0, 32)}`;

  if (messagesDbRef) {
    setStatusText("جاري حفظ الرسالة...");
    messagesDbRef
      .push(entry)
      .then(() => {
        inputEl.value = "";
        setStatusText("تم حفظ الرسالة ♾️❤️");
        logVaultStep("message_sent", stepDetail);
      })
      .catch(() => setStatusText("تعذر الحفظ الآن، جرب مرة تانية."));
  } else {
    loadCachedMessages();
    try {
      const raw = localStorage.getItem(LOCAL_CACHE_KEY);
      const current = raw ? JSON.parse(raw) : [];
      current.push({ id: "local_" + nowMs, ...entry });
      localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(current));
      renderPermanentMessages(current);
      inputEl.value = "";
      setStatusText("تم حفظ الرسالة ♾️❤️");
      logVaultStep("message_sent", stepDetail);
    } catch (_) {
      setStatusText("تعذر حفظ الرسالة حالياً.");
    }
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderPermanentMessages(messages) {
  const container = document.getElementById("savedMessagesList");
  if (!container) return;

  if (!Array.isArray(messages) || messages.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = messages
    .map((m) => {
      const isAhmed = m.sender === "Ahmed";
      const badgeText = isAhmed ? "أحمد عبد الرحمن ❤️" : "نوجا 🌸";
      const cardClass = isAhmed ? "msg-ahmed" : "msg-nigar";
      const timeFormatted = normalizeTimestampDisplay(m.timeLabel || "");
      return `
        <div class="permanent-msg-card ${cardClass}">
          <div class="msg-header">
            <span class="msg-sender">${badgeText}</span>
            <span class="msg-time" dir="ltr">${escapeHtml(timeFormatted)}</span>
          </div>
          <p class="msg-body">${escapeHtml(m.text)}</p>
        </div>
      `;
    })
    .join("");
}

function getCairoParts(dateObj = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: CAIRO_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const parts = formatter.formatToParts(dateObj);
  const map = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }

  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
    second: map.second
  };
}

function cairoDateTimeToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
  const localAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const cairoAtLocalAsUtc = getCairoParts(new Date(localAsUtcMs));
  const cairoShownAsUtcMs = Date.UTC(
    cairoAtLocalAsUtc.year,
    cairoAtLocalAsUtc.month - 1,
    cairoAtLocalAsUtc.day,
    cairoAtLocalAsUtc.hour,
    cairoAtLocalAsUtc.minute,
    cairoAtLocalAsUtc.second
  );
  const offsetMs = cairoShownAsUtcMs - localAsUtcMs;
  return localAsUtcMs - offsetMs;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerText = value;
}

function padZero(num) {
  return String(num).padStart(2, "0");
}

function splitDuration(ms) {
  const safeMs = Math.max(0, Number(ms) || 0);
  const totalSeconds = Math.floor(safeMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

const REGULAR_STORY_PLAYLIST = [
  { title: "يااجمل حلم ❤ حبك رزق _تامر عاشور", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_tamr_aashwr_hbk_rzk.mp3" },
  { title: "حبيبي يا _محمد فؤاد", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/02.Habibi_Ya.MP3" },
  { title: "أنا لحبيبي - فيروز", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/86ZW81qn.mp3" },
  { title: "بحس بيه_ رامي صبري", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/09.Bahess_Beeh.mp3" },
  { title: "أنا بعشقه — شاهيناز ضياء", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio/main/esm3.com.199873.mp3" },
  { title: "بيت كبير _ تامر عاشور", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m224415.mp3" },
  { title: "من اولها - لؤي", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com.Loai_Men.Awelha.mp3" },
  { title: "حلم سنين تامر _ تامر حسني", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/13.Helm%20Seneen_Nghmaty.Com.mp3" },
  { title: "عايشالك - اليسا", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.171194.mp3" },
  { title: "60 دقيقة حياة", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.277951.mp3" },
  { title: "سمعني نبضك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com.Salma.Rashid.Samany.Nabdak.mp3" },
  { title: "مكتوبة ليك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.274781.mp3" },
  { title: "أيامي بيك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.171261.mp3" },
  { title: "شوف كلمة من أربع حروف", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m285695.mp3" },
  { title: "بقيت معاك — محمد حماقي", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m280700.mp3" },
  { title: "عشان عيونك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.275444%20(1).mp3" },
  { title: "عينيا بتحبك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/tamer7osny3inayabat7abk%20(1).mp3" },
  { title: "الخصام ممنوع _رامز جلال", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/elkhosam-mamnoo.mp3" },
  { title: "ضحكتها مبتهزرش - تامر حسنى", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_tamr_hsni_dhktha_mbthzrsh.mp3" }, 
    { title: "يا جميلتي يا اميرتي - امين خطاب", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_amyn_khtab_ya_gmylty_ya_amyrty.mp3" }
];

const NIGAR_DAY_TRACK = {
  title: "كل سنة وأنتي طيبة يانوجا ❤",
  src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_mhmwd_alasyly_kl_snt_-_ealan_wady_dglt_llttwyr_alakary.mp3"
};

const VOLUME_STORAGE_KEY = "ahmed_nigar_player_volume_v5";
const DEFAULT_SWEET_VOLUME = 0.85;

let STORY_PLAYLIST = [...REGULAR_STORY_PLAYLIST];
let isNigarDayTrackActive = false;
let currentTrackIndex = 0;
let isSeekingTrack = false;
let lastSavedVolume = DEFAULT_SWEET_VOLUME;
let userPausedManually = false;
let seekTouchStartX = 0;
let seekTouchStartY = 0;
let isVerticalScrollGesture = false;

function getFirstTrackIndex() {
  return 0;
}

function loadSavedVolumePreference() {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) return parsed;
    }
  } catch (_) {}
  return DEFAULT_SWEET_VOLUME;
}

function saveVolumePreference(vol) {
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(vol));
  } catch (_) {}
}

function applySweetVolume(audioEl, targetVol) {
  if (!audioEl) return;
  const numeric = Number(targetVol);
  const clamped = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric)) : DEFAULT_SWEET_VOLUME;
  audioEl.volume = clamped;
  audioEl.muted = clamped === 0;
  if (clamped > 0) lastSavedVolume = clamped;
  saveVolumePreference(clamped);
  updateVolumeUI();
}

function isNigarsSpecialDay(cairo) {
  if (TEST_TODAY_MODE === true) return true;
  return Boolean(cairo && isSameMonthDay(cairo, NIGAR_BDAY.month, NIGAR_BDAY.day));
}

function isAhmedsSpecialDay(cairo) {
  if (TEST_TODAY_MODE === true) return true;
  return Boolean(cairo && isSameMonthDay(cairo, AHMED_BDAY.month, AHMED_BDAY.day));
}

function syncMusicPlaylistForDay(shouldAutoPlay = false, resetToFirst = false) {
  const cairo = getCairoParts(new Date());
  const nextActive = isNigarsSpecialDay(cairo);
  const modeChanged = nextActive !== isNigarDayTrackActive;
  isNigarDayTrackActive = nextActive;

  STORY_PLAYLIST = isNigarDayTrackActive ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  if (!STORY_PLAYLIST.length) STORY_PLAYLIST = [...REGULAR_STORY_PLAYLIST];

  const startIndex = getFirstTrackIndex();
  if (modeChanged || resetToFirst) {
    const audio = document.getElementById("storyAudio");
    const wasPlaying = audio ? !audio.paused : false;
    loadTrack(startIndex, Boolean(shouldAutoPlay || wasPlaying), "تحديث القائمة");
  } else {
    if (currentTrackIndex < 0 || currentTrackIndex >= STORY_PLAYLIST.length) currentTrackIndex = 0;
    setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${STORY_PLAYLIST.length}`);
  }
}

function setPlayerStatus(text) {
  const el = document.getElementById("playerStatusText");
  if (el) el.innerText = text || "";
}

function formatAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${padZero(mins)}:${padZero(secs)}`;
}

function updatePlayPauseButton() {
  const audio = document.getElementById("storyAudio");
  const btn = document.getElementById("playPauseBtn");
  if (!audio || !btn) return;
  btn.innerText = !audio.paused ? "⏸ إيقاف" : "▶ تشغيل";
}

function updateVolumeUI() {
  const audio = document.getElementById("storyAudio");
  const volBar = document.getElementById("playerVolumeBar");
  const volPercent = document.getElementById("volumePercent");
  const muteBtn = document.getElementById("muteBtn");
  if (!audio) return;

  const effectiveVol = audio.muted ? 0 : audio.volume;
  const pct = Math.round(effectiveVol * 100);

  if (volBar) volBar.value = String(effectiveVol);
  if (volPercent) volPercent.innerText = `${pct}%`;
  if (muteBtn) {
    if (audio.muted || audio.volume === 0) muteBtn.innerText = "🔇";
    else if (audio.volume < 0.45) muteBtn.innerText = "🔉";
    else muteBtn.innerText = "🔊";
  }
}

function loadTrack(index, shouldAutoPlay = false, switchReason = "اختيار") {
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  if (!audio || !STORY_PLAYLIST.length) return;

  const total = STORY_PLAYLIST.length;
  const prevIdx = currentTrackIndex;
  const hadPreviousTrack = Boolean(audio.src || lastListenedTrackTitle);
  const listenedBeforeThisSwitch = Math.round(currentTrackListenedSec);

  const nextIdx = ((index % total) + total) % total;
  currentTrackIndex = nextIdx;
  const track = STORY_PLAYLIST[currentTrackIndex];
  if (!track || !track.src) return;

  if (hadPreviousTrack && prevIdx !== nextIdx) {
    recordTrackSwitchEvent(prevIdx, nextIdx, switchReason, listenedBeforeThisSwitch);
  } else {
    currentTrackListenedSec = 0;
  }

  if (shouldAutoPlay && track.title) {
    lastListenedTrackTitle = track.title;
  }

  setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${total}`);
  setText("currentTrackTitle", track.title || "");
  setText("playerCurrentTime", "00:00");
  setText("playerDuration", "00:00");
  setPlayerStatus("");

  const seekBar = document.getElementById("playerSeekBar");
  if (seekBar) seekBar.value = "0";

  if (shouldAutoPlay) userPausedManually = false;

  audio.preload = "metadata";
  if (audio.src !== track.src) {
    audio.src = track.src;
    audio.load();
  } else if (shouldAutoPlay && audio.paused) {
    try {
      audio.currentTime = 0;
    } catch (_) {}
  }

  if (shouldAutoPlay) playCurrentTrack(true);
  else updatePlayPauseButton();
}

function playCurrentTrack(isAutoTrigger = false) {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  if (!audio.src) {
    loadTrack(currentTrackIndex, false, "تهيئة");
    if (!audio.src) return;
  }

  userPausedManually = false;
  const targetVol = lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME;
  applySweetVolume(audio, targetVol);

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        setPlayerStatus("");
        updatePlayPauseButton();
        const titleNow =
          (STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) || "";
        if (titleNow) lastListenedTrackTitle = titleNow;
        lastMusicTickMs = Date.now();
        logVaultStep("heartbeat_sync", "", false);
      })
      .catch(() => {
        updatePlayPauseButton();
        if (isAutoTrigger) setPlayerStatus("اضغطي على ▶ تشغيل لبدء الموسيقى ❤️");
      });
  } else {
    updatePlayPauseButton();
  }
}

function togglePlayPause() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  if (!audio.src) {
    loadTrack(currentTrackIndex, true, "تشغيل أولي");
    return;
  }

  if (audio.paused) {
    playCurrentTrack(false);
    logVaultStep("music_interacted", `تشغيل #${currentTrackIndex + 1}: ${STORY_PLAYLIST[currentTrackIndex]?.title || ""}`);
  } else {
    flushActiveDurations(Date.now());
    userPausedManually = true;
    audio.pause();
    updatePlayPauseButton();
    logVaultStep("music_interacted", `إيقاف #${currentTrackIndex + 1}: ${STORY_PLAYLIST[currentTrackIndex]?.title || ""}`);
  }
}

function nextTrack() {
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  const keepPlaying = audio ? !audio.paused || !userPausedManually : true;
  loadTrack(currentTrackIndex + 1, keepPlaying, "التالي");
}

function prevTrack() {
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  const keepPlaying = audio ? !audio.paused || !userPausedManually : true;
  loadTrack(currentTrackIndex - 1, keepPlaying, "السابق");
}

function toggleMute() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  sessionMuteToggleCount += 1;
  if (!audio.muted && audio.volume > 0) {
    lastSavedVolume = audio.volume;
    audio.muted = true;
    updateVolumeUI();
    logVaultStep("music_interacted", "كتم الصوت");
  } else {
    const restoreVol = lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME;
    applySweetVolume(audio, restoreVol);
    logVaultStep("music_interacted", "فك كتم الصوت");
  }
}

function initMusicPlayer() {
  const audio = document.getElementById("storyAudio");
  const seekBar = document.getElementById("playerSeekBar");
  const volBar = document.getElementById("playerVolumeBar");
  if (!audio) return;

  lastSavedVolume = loadSavedVolumePreference();
  audio.preload = "metadata";
  audio.volume = lastSavedVolume;
  audio.muted = lastSavedVolume === 0;
  updateVolumeUI();

  const cairo = getCairoParts(new Date());
  const specialDay = isNigarsSpecialDay(cairo);
  isNigarDayTrackActive = specialDay;
  STORY_PLAYLIST = specialDay ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  const initialIndex = getFirstTrackIndex();
  loadTrack(initialIndex, false, "تحميل أولي");

  audio.addEventListener("loadedmetadata", () => {
    setText("playerDuration", formatAudioTime(audio.duration));
  });

  audio.addEventListener("playing", () => {
    setPlayerStatus("");
    updatePlayPauseButton();
    const titleNow =
      (STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) || "";
    if (titleNow) lastListenedTrackTitle = titleNow;
    lastMusicTickMs = Date.now();
  });

  audio.addEventListener("timeupdate", () => {
    flushActiveDurations(Date.now());
    if (isSeekingTrack) return;
    setText("playerCurrentTime", formatAudioTime(audio.currentTime));
    if (seekBar && Number.isFinite(audio.duration) && audio.duration > 0) {
      seekBar.value = String((audio.currentTime / audio.duration) * 100);
    }
  });

  audio.addEventListener("play", () => {
    lastMusicTickMs = Date.now();
    updatePlayPauseButton();
  });

  audio.addEventListener("pause", () => {
    flushActiveDurations(Date.now());
    updatePlayPauseButton();
  });

  audio.addEventListener("ended", () => {
    flushActiveDurations(Date.now());
    sessionCompletedTracksCount += 1;
    if (isNigarDayTrackActive) {
      loadTrack(0, true, "انتهت وأُعيدت");
      return;
    }
    loadTrack(currentTrackIndex + 1, true, "انتهت وانتقل تلقائيًا");
  });

  audio.addEventListener("error", () => {
    flushActiveDurations(Date.now());
    updatePlayPauseButton();
  });

  if (seekBar) {
    seekBar.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || !e.touches.length) return;
        seekTouchStartX = e.touches[0].clientX;
        seekTouchStartY = e.touches[0].clientY;
        isVerticalScrollGesture = false;
      },
      { passive: true }
    );

    seekBar.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches || !e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - seekTouchStartX);
        const dy = Math.abs(e.touches[0].clientY - seekTouchStartY);

        if (dy > dx + 8) {
          isVerticalScrollGesture = true;
          isSeekingTrack = false;
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            seekBar.value = String((audio.currentTime / audio.duration) * 100);
          }
        }
      },
      { passive: true }
    );

    seekBar.addEventListener("input", () => {
      if (isVerticalScrollGesture) {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          seekBar.value = String((audio.currentTime / audio.duration) * 100);
        }
        return;
      }
      isSeekingTrack = true;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const previewTime = (Number(seekBar.value) / 100) * audio.duration;
        setText("playerCurrentTime", formatAudioTime(previewTime));
      }
    });

    seekBar.addEventListener("change", () => {
      if (isVerticalScrollGesture) {
        isVerticalScrollGesture = false;
        isSeekingTrack = false;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          seekBar.value = String((audio.currentTime / audio.duration) * 100);
        }
        return;
      }
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const pctVal = Number(seekBar.value);
        const targetTime = Math.max(
          0,
          Math.min(Math.max(0, audio.duration - 0.3), (pctVal / 100) * audio.duration)
        );
        try {
          audio.currentTime = targetTime;
        } catch (_) {}
        sessionSeekCount += 1;
        logVaultStep("music_interacted", `تقديم/إرجاع لـ ${Math.round(pctVal)}%`);
        if (!userPausedManually && audio.paused) audio.play().catch(() => {});
      }
      isSeekingTrack = false;
    });

    seekBar.addEventListener("touchend", () => {
      setTimeout(() => {
        isVerticalScrollGesture = false;
      }, 60);
    });
  }

  if (volBar) {
    volBar.addEventListener("input", () => {
      const nextVol = Math.max(0, Math.min(1, Number(volBar.value)));
      applySweetVolume(audio, nextVol);
    });
  }
}

function openStory() {
  if (!storyUnlockedByReading) {
    syncStoryVisibilityBeforeEntry();
    return;
  }

  if (document.body) document.body.classList.add("story-unlocked");

  const story = document.getElementById("story");
  const button = document.querySelector(".main-button");
  const audio = document.getElementById("storyAudio");

  if (story) {
    story.classList.add("story-open");
    story.style.display = "block";
    story.style.visibility = "visible";
    story.style.opacity = "1";
  }

  if (button) button.innerText = "حكايتنا اتفتحت ❤️";

  const cairo = getCairoParts(new Date());
  const nextActive = isNigarsSpecialDay(cairo);
  const modeChanged = nextActive !== isNigarDayTrackActive;
  isNigarDayTrackActive = nextActive;
  STORY_PLAYLIST = isNigarDayTrackActive ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];

  if (audio && !modeChanged && audio.src && !audio.paused) {
    setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${STORY_PLAYLIST.length}`);
    setText("currentTrackTitle", STORY_PLAYLIST[currentTrackIndex]?.title || "");
    updatePlayPauseButton();
  } else if (audio && !modeChanged && audio.src && !userPausedManually) {
    playCurrentTrack(true);
  } else {
    syncMusicPlaylistForDay(true, true);
  }

  setTimeout(() => {
    if (story) story.scrollIntoView({ behavior: "smooth", block: "start" });
    updateCurrentScrollMetrics();
  }, 150);
}

function enterOurStory() {
  if (welcomeTypingStarted && !welcomeTypingCompleted) {
    showWelcomeWaitNotice("استني يا روحي لما الكلام يخلص وتقريه كله الأول ❤️");
    return;
  }

  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }

  stopSmoothWelcomeScroll();
  logVaultStep("entered_story");
  storyUnlockedByReading = true;
  if (document.body) document.body.classList.add("story-unlocked");

  const welcome = document.getElementById("welcomeNoteScreen");
  if (!welcome) {
    openStory();
    return;
  }

  welcome.style.opacity = "0";
  welcome.style.transition = "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1)";

  setTimeout(() => {
    welcome.style.display = "none";
    openStory();
  }, 750);
}

const FIRST_MEETING_UTC_MS = cairoDateTimeToUtcMs(2026, 8, 11, 0, 0, 0);

function updateTimer() {
  const nowMs = Date.now();
  const elapsed = Math.max(0, nowMs - FIRST_MEETING_UTC_MS);
  const t = splitDuration(elapsed);

  setText("days", t.days);
  setText("hours", padZero(t.hours));
  setText("minutes", padZero(t.minutes));
  setText("seconds", padZero(t.seconds));
}

function initUltraCrispVisuals() {
  if (!document.body) return;
  document.body.style.textRendering = "geometricPrecision";
  document.body.style.webkitFontSmoothing = "antialiased";
}

function initSoftCounterColors() {
  if (!document.head || document.getElementById("ahmedNigarSoftCounterColors")) return;

  const styleEl = document.createElement("style");
  styleEl.id = "ahmedNigarSoftCounterColors";
  styleEl.textContent = `
    #days,
    #birthdayDays,
    #ahmedBirthdayDays {
      color: #ffd166 !important;
      text-shadow: 0 2px 10px rgba(255, 209, 102, 0.34);
    }

    #hours,
    #birthdayHours,
    #ahmedBirthdayHours {
      color: #ff8fab !important;
      text-shadow: 0 2px 10px rgba(255, 143, 171, 0.32);
    }

    #minutes,
    #birthdayMinutes,
    #ahmedBirthdayMinutes {
      color: #ffc6a8 !important;
      text-shadow: 0 2px 10px rgba(255, 198, 168, 0.28);
    }

    #seconds,
    #birthdaySeconds,
    #ahmedBirthdaySeconds {
      color: #ff6b8b !important;
      text-shadow: 0 2px 10px rgba(255, 107, 139, 0.34);
    }
  `;
  document.head.appendChild(styleEl);
}

function buildSideRail(sideClass, isLeft) {
  const rail = document.createElement("div");
  rail.className = sideClass;
  rail.style.position = "fixed";
  rail.style.top = "10%";
  rail.style.bottom = "10%";
  rail.style[isLeft ? "left" : "right"] = "3px";
  rail.style.width = "18px";
  rail.style.display = "flex";
  rail.style.flexDirection = "column";
  rail.style.alignItems = "center";
  rail.style.justifyContent = "space-between";
  rail.style.padding = "6px 0";
  rail.style.zIndex = "2";
  rail.style.pointerEvents = "none";

  const spine = document.createElement("div");
  spine.style.position = "absolute";
  spine.style.top = "4px";
  spine.style.bottom = "4px";
  spine.style.width = "2px";
  spine.style.borderRadius = "999px";
  spine.style.background = isLeft
    ? "linear-gradient(to bottom, rgba(255, 143, 171, 0.25), rgba(255, 117, 159, 0.95), rgba(255, 209, 102, 0.9), rgba(255, 77, 109, 0.25))"
    : "linear-gradient(to bottom, rgba(255, 77, 109, 0.25), rgba(255, 209, 102, 0.9), rgba(255, 117, 159, 0.95), rgba(255, 77, 109, 0.25))";
  rail.appendChild(spine);

  const sideBadges = isLeft
    ? ["💗", "✦", "🌹", "✦", "💕"]
    : ["🌹", "✦", "💗", "✦", "❤️"];

  sideBadges.forEach((glyph, idx) => {
    const badge = document.createElement("div");
    const isCenter = idx === 2;
    badge.innerText = glyph;
    badge.style.position = "relative";
    badge.style.width = isCenter ? "16px" : "13px";
    badge.style.height = isCenter ? "16px" : "13px";
    badge.style.borderRadius = "50%";
    badge.style.display = "flex";
    badge.style.alignItems = "center";
    badge.style.justifyContent = "center";
    badge.style.fontSize = isCenter ? "10px" : "8px";
    badge.style.lineHeight = "1";
    badge.style.color = idx % 2 === 1 ? "#ffd166" : "#ff85a1";
    badge.style.background = "rgba(42, 8, 20, 0.92)";
    badge.style.border = isCenter
      ? "1px solid rgba(255, 143, 171, 0.85)"
      : "1px solid rgba(255, 209, 102, 0.65)";
    badge.style.boxShadow = "0 0 8px rgba(255, 77, 109, 0.45)";
    rail.appendChild(badge);
  });

  return rail;
}

function initSideAccents() {
  if (!document.body || document.getElementById("ahmedNigarSideAccents")) return;

  const wrapper = document.createElement("div");
  wrapper.id = "ahmedNigarSideAccents";
  wrapper.style.position = "fixed";
  wrapper.style.inset = "0";
  wrapper.style.pointerEvents = "none";
  wrapper.style.userSelect = "none";
  wrapper.style.zIndex = "2";
  wrapper.style.overflow = "hidden";

  const leftRail = buildSideRail("side-accent-left", true);
  const rightRail = buildSideRail("side-accent-right", false);

  wrapper.appendChild(leftRail);
  wrapper.appendChild(rightRail);
  document.body.appendChild(wrapper);

  const applyResponsiveSpacing = () => {
    const isCompact = window.innerWidth <= 480;
    leftRail.style.left = isCompact ? "2px" : "4px";
    rightRail.style.right = isCompact ? "2px" : "4px";
  };

  applyResponsiveSpacing();
  window.addEventListener("resize", applyResponsiveSpacing);
}

const FLOATING_NAMES = ["نوجا", "احمد", "Noga", "Ahmed", "Nigar", "Ahmed 💗 Nigar"];
const FLOATING_SYMBOLS = ["❤️", "💕", "💗", "🌹", "✨"];
const FLOATING_NAME_STYLES = [
  { color: "#ff85a1", shadow: "0 1px 6px rgba(255, 117, 159, 0.42)", bg: "rgba(255, 117, 159, 0.12)", border: "rgba(255, 133, 161, 0.34)" },
  { color: "#ff4d6d", shadow: "0 1px 6px rgba(255, 77, 109, 0.45)", bg: "rgba(255, 77, 109, 0.12)", border: "rgba(255, 77, 109, 0.34)" },
  { color: "#ffd166", shadow: "0 1px 6px rgba(255, 209, 102, 0.38)", bg: "rgba(255, 209, 102, 0.12)", border: "rgba(255, 209, 102, 0.32)" },
  { color: "#ff2a55", shadow: "0 1px 6px rgba(255, 42, 85, 0.45)", bg: "rgba(255, 42, 85, 0.12)", border: "rgba(255, 42, 85, 0.34)" }
];

const MAX_FLOATING_HEARTS = 15;
const MAX_FLOATING_NAMES = 9;

function isPhoneViewport() {
  return typeof window !== "undefined" && window.innerWidth <= 600;
}

function createHeart() {
  if (!document.body) return;
  const activeHearts = document.querySelectorAll(".floating-heart");
  if (activeHearts.length >= MAX_FLOATING_HEARTS) return;

  const isPhone = isPhoneViewport();
  const heart = document.createElement("div");

  heart.className = "floating-heart";
  heart.innerText = FLOATING_SYMBOLS[Math.floor(Math.random() * FLOATING_SYMBOLS.length)];
  heart.style.left = (isPhone ? 7 + Math.random() * 82 : Math.random() * 94) + "vw";
  heart.style.fontSize = (isPhone ? 15 + Math.random() * 10 : 15 + Math.random() * 17) + "px";
  heart.style.zIndex = "1";
  heart.style.pointerEvents = "none";
  heart.style.userSelect = "none";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

function buildColoredCoupleLabel(containerEl) {
  const ahmedSpan = document.createElement("span");
  ahmedSpan.innerText = "Ahmed";
  ahmedSpan.style.color = "#ff9ebb";
  ahmedSpan.style.fontWeight = "700";

  const heartSpan = document.createElement("span");
  heartSpan.innerText = " 💗 ";
  heartSpan.style.color = "#ff2a55";

  const nigarSpan = document.createElement("span");
  nigarSpan.innerText = "Nigar";
  nigarSpan.style.color = "#ffd166";
  nigarSpan.style.fontWeight = "700";

  containerEl.appendChild(ahmedSpan);
  containerEl.appendChild(heartSpan);
  containerEl.appendChild(nigarSpan);
}

function createFloatingName() {
  if (!document.body) return;
  const activeNames = document.querySelectorAll(".floating-name");
  if (activeNames.length >= MAX_FLOATING_NAMES) return;

  const isPhone = isPhoneViewport();
  const nameEl = document.createElement("div");
  const pickedName = FLOATING_NAMES[Math.floor(Math.random() * FLOATING_NAMES.length)];
  const pickedStyle = FLOATING_NAME_STYLES[Math.floor(Math.random() * FLOATING_NAME_STYLES.length)];
  const isCoupleCombo = pickedName === "Ahmed 💗 Nigar";

  const minLeft = isPhone ? 9 : 8;
  const maxSpan = isPhone ? (isCoupleCombo ? 46 : 58) : 76;
  const startLeft = minLeft + Math.random() * maxSpan;
  const driftX = (Math.random() > 0.5 ? 1 : -1) * (isPhone ? 4 + Math.random() * 6 : 8 + Math.random() * 12);
  const tiltDeg = (Math.random() > 0.5 ? 1 : -1) * (isPhone ? 1 + Math.random() * 2 : 1.5 + Math.random() * 2.5);
  const durationMs = 7000 + Math.random() * 1800;

  nameEl.className = "floating-name";
  nameEl.dir = "ltr";

  if (isCoupleCombo) {
    buildColoredCoupleLabel(nameEl);
  } else {
    nameEl.innerText = pickedName;
    nameEl.style.color = pickedStyle.color;
  }

  nameEl.style.position = "fixed";
  nameEl.style.bottom = "-38px";
  nameEl.style.left = startLeft + "vw";
  nameEl.style.maxWidth = isPhone ? "76vw" : "none";
  nameEl.style.padding = isPhone ? (isCoupleCombo ? "3px 9px" : "2px 8px") : (isCoupleCombo ? "3px 10px" : "2px 9px");
  nameEl.style.borderRadius = "999px";
  nameEl.style.background = pickedStyle.bg;
  nameEl.style.border = `1px solid ${pickedStyle.border}`;
  nameEl.style.fontSize = (isPhone ? (isCoupleCombo ? 15.5 : 13.5 + Math.random() * 1.5) : (isCoupleCombo ? 15 : 13.5)) + "px";
  nameEl.style.fontWeight = "600";
  nameEl.style.letterSpacing = isPhone ? "0.3px" : "0.4px";
  nameEl.style.textShadow = pickedStyle.shadow;
  nameEl.style.pointerEvents = "none";
  nameEl.style.userSelect = "none";
  nameEl.style.whiteSpace = "nowrap";
  nameEl.style.zIndex = "1";
  nameEl.style.opacity = "0";
  nameEl.style.willChange = "transform, opacity";
  nameEl.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
  nameEl.style.transition = `transform ${durationMs}ms linear, opacity ${Math.round(durationMs * 0.2)}ms ease-in-out`;

  document.body.appendChild(nameEl);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      nameEl.style.opacity = "0.62";
      nameEl.style.transform = `translate3d(${driftX}px, -112vh, 0) rotate(${tiltDeg}deg)`;

      setTimeout(() => {
        nameEl.style.opacity = "0";
      }, Math.round(durationMs * 0.8));
    });
  });

  setTimeout(() => nameEl.remove(), durationMs + 250);
}

function isSameMonthDay(cairo, month, day) {
  return Boolean(cairo && cairo.month === month && cairo.day === day);
}

function getNextAnnualDateUtcMs(nowMs, cairo, month, day) {
  let targetYear = cairo.year;
  if (cairo.month > month || (cairo.month === month && cairo.day > day)) {
    targetYear = cairo.year + 1;
  }
  return {
    year: targetYear,
    utcMs: cairoDateTimeToUtcMs(targetYear, month, day, 0, 0, 0)
  };
}

let celebrationActive = false;
let celebrationCanvas = null;
let celebrationCtx = null;
let rockets = [];
let sparks = [];
let confettiPieces = [];
let celebrationLoopId = null;
let lastRocketLaunchMs = 0;

const CELEBRATION_COLORS = ["#ff2a55", "#ffb703", "#ffd6b0", "#ff759f", "#ffd166", "#ff4d6d"];

function initCelebrationCanvas() {
  celebrationCanvas = document.getElementById("celebrationCanvas");
  if (!celebrationCanvas || typeof celebrationCanvas.getContext !== "function") return;
  celebrationCtx = celebrationCanvas.getContext("2d");
  resizeCelebrationCanvas();
  window.addEventListener("resize", resizeCelebrationCanvas);
}

function resizeCelebrationCanvas() {
  if (!celebrationCanvas || !celebrationCtx) return;
  const dpr = Math.min(2, Number(window.devicePixelRatio) || 1);
  const cssWidth = window.innerWidth;
  const cssHeight = window.innerHeight;
  celebrationCanvas.width = Math.round(cssWidth * dpr);
  celebrationCanvas.height = Math.round(cssHeight * dpr);
  celebrationCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnRocket() {
  if (!celebrationCanvas) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  rockets.push({
    x: w * (0.15 + Math.random() * 0.7),
    y: h + 10,
    vx: (Math.random() - 0.5) * 2.2,
    vy: -(7.5 + Math.random() * 3.5),
    targetY: h * (0.16 + Math.random() * 0.34),
    color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)]
  });
}

function explodeRocket(rocket) {
  const count = 34;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 1.8 + Math.random() * 4.2;
    sparks.push({
      x: rocket.x,
      y: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.015 + Math.random() * 0.015,
      color: rocket.color,
      size: 2 + Math.random() * 2.2
    });
  }
}

function spawnConfettiBatch(amount = 14) {
  if (!celebrationCanvas) return;
  const w = window.innerWidth;
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: Math.random() * w,
      y: -15 - Math.random() * 40,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vy: 1.8 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 1.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.14,
      color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)]
    });
  }
}

function renderCelebrationFrame(nowMs) {
  if (!celebrationCanvas || !celebrationCtx) return;

  const w = window.innerWidth;
  const h = window.innerHeight;
  celebrationCtx.clearRect(0, 0, w, h);

  if (celebrationActive && nowMs - lastRocketLaunchMs > 1100) {
    spawnRocket();
    if (confettiPieces.length < 75) spawnConfettiBatch(8);
    lastRocketLaunchMs = nowMs;
  }

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.x += r.vx;
    r.y += r.vy;
    r.vy += 0.08;

    celebrationCtx.beginPath();
    celebrationCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
    celebrationCtx.fillStyle = r.color;
    celebrationCtx.fill();

    if (r.y <= r.targetY || r.vy >= 0) {
      explodeRocket(r);
      rockets.splice(i, 1);
    }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.05;
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    celebrationCtx.save();
    celebrationCtx.globalAlpha = Math.max(0, s.alpha);
    celebrationCtx.beginPath();
    celebrationCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    celebrationCtx.fillStyle = s.color;
    celebrationCtx.fill();
    celebrationCtx.restore();
  }

  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const c = confettiPieces[i];
    c.x += c.vx + Math.sin(c.angle) * 0.5;
    c.y += c.vy;
    c.angle += c.spin;

    if (c.y > h + 20) {
      confettiPieces.splice(i, 1);
      continue;
    }

    celebrationCtx.save();
    celebrationCtx.translate(c.x, c.y);
    celebrationCtx.rotate(c.angle);
    celebrationCtx.fillStyle = c.color;
    celebrationCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    celebrationCtx.restore();
  }

  if (celebrationActive || rockets.length > 0 || sparks.length > 0 || confettiPieces.length > 0) {
    celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
  } else {
    celebrationLoopId = null;
  }
}

function setCelebrationState(shouldCelebrate) {
  celebrationActive = Boolean(shouldCelebrate);
  if (celebrationActive) {
    if (!celebrationCanvas) initCelebrationCanvas();
    if (confettiPieces.length === 0) spawnConfettiBatch(24);
    if (!celebrationLoopId && celebrationCanvas && celebrationCtx) {
      celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
    }
  }
}

function updateBirthdayCountdown() {
  const nowMs = Date.now();
  const cairo = getCairoParts(new Date(nowMs));

  const countdownSection = document.getElementById("birthdaySection");
  const surpriseSection = document.getElementById("birthdaySurprise");
  const labelEl = document.getElementById("birthdayCountdownLabel");

  const ahmedCountdownSection = document.getElementById("ahmedBirthdaySection");
  const ahmedSurpriseSection = document.getElementById("ahmedBirthdaySurprise");
  const ahmedLabelEl = document.getElementById("ahmedBirthdayCountdownLabel");

  const isNigarBirthday = isNigarsSpecialDay(cairo);
  const isAhmedBirthday = isAhmedsSpecialDay(cairo);

  if (isNigarBirthday) {
    if (countdownSection) countdownSection.style.display = "none";
    if (surpriseSection) surpriseSection.style.display = "block";
  } else {
    if (countdownSection) countdownSection.style.display = "block";
    if (surpriseSection) surpriseSection.style.display = "none";

    const nextNigar = getNextAnnualDateUtcMs(nowMs, cairo, NIGAR_BDAY.month, NIGAR_BDAY.day);
    if (labelEl) labelEl.innerText = `فاضل على يوم ميلادك (${nextNigar.year})`;
    const b = splitDuration(nextNigar.utcMs - nowMs);
    setText("birthdayDays", b.days);
    setText("birthdayHours", padZero(b.hours));
    setText("birthdayMinutes", padZero(b.minutes));
    setText("birthdaySeconds", padZero(b.seconds));
  }

  const nextAhmed = getNextAnnualDateUtcMs(nowMs, cairo, AHMED_BDAY.month, AHMED_BDAY.day);
  if (isAhmedBirthday) {
    if (ahmedCountdownSection) ahmedCountdownSection.style.display = "none";
    if (ahmedSurpriseSection) ahmedSurpriseSection.style.display = "block";
  } else {
    if (ahmedCountdownSection) ahmedCountdownSection.style.display = "block";
    if (ahmedSurpriseSection) ahmedSurpriseSection.style.display = "none";

    if (ahmedLabelEl) ahmedLabelEl.innerText = `فاضل على عيد ميلادي (${nextAhmed.year})`;
    const a = splitDuration(nextAhmed.utcMs - nowMs);
    setText("ahmedBirthdayDays", a.days);
    setText("ahmedBirthdayHours", padZero(a.hours));
    setText("ahmedBirthdayMinutes", padZero(a.minutes));
    setText("ahmedBirthdaySeconds", padZero(a.seconds));
  }

  syncMusicPlaylistForDay(false, false);
  setCelebrationState(isNigarBirthday || isAhmedBirthday);
}

function openBirthdayGift(number) {
  const message = document.getElementById("birthdayGiftMessage");

  const gifts = {
    1: "🎁 الأولى ♥ وعد مني إني أفضل أقدّر وجودك وأفرح لفرحتك وأكون سند ليكي",
    2: "🎀 الثانية ♥ كل ذكرى حلوة بينا تستاهل تتعاش من جديد ولسه مستنينا ذكريات أجمل",
    3: "كل سنة وانتي طيبة يا حبيبتي وكل سنة وانتي أجمل حاجة في حياتي في يوم ميلادك عايز أوعدك إني هفضل معاكي وجنبك في كل وقت ومهما حصل مش هسيب إيدك وهكون سندك وأمانك في فرحك وزعلك وهتلاقيني دايما جنبك ومش هتواجهي أي حاجة لوحدك أوعدك إني أفضل متمسك بيكي وأختارك كل يوم وأعمل كل اللي أقدر عليه عشان أشوفك مبسوطة ونفسي أكون معاكي في كل عيد ميلاد جاي ونعيش عمرنا سوا ونحقق أحلامنا مع بعض وكل سنة وانتي حبيبتي وأجمل نصيب ليا ❤️\nان شاءلله ❤"
  };

  const giftLabels = { 1: "الهدية الأولى", 2: "الهدية الثانية", 3: "الهدية التالتة" };

  if (message && gifts[number]) {
    message.innerText = gifts[number];
    message.style.display = "block";
    const gLabel = giftLabels[number] || `هدية رقم ${number}`;
    if (!sessionGiftsOpenedLabels.includes(gLabel)) {
      sessionGiftsOpenedLabels.push(gLabel);
    }
    logVaultStep("gift_opened", gLabel);
  }
}

function classifyVaultRow(row) {
  const meta = row.deviceMeta || {};
  const fp = row.fingerprintKey || buildDeviceFingerprintKey(meta);
  const isOwner =
    Boolean(row.isOwnerDevice) ||
    (fp && Boolean(knownOwnerFingerprintsMap[fp]));

  if (isOwner) {
    return {
      category: "ahmed",
      title: `جهاز أحمد (${row.deviceInfo || meta.summary || "جهازك"})`,
      fingerprintKey: fp
    };
  }

  const nigarRecord = fp ? knownNigarFingerprintsMap[fp] : null;
  const isNigar =
    Boolean(nigarRecord) ||
    Boolean(row.isIdentifiedNigar) ||
    Boolean(row.identifiedAsNigar);

  if (isNigar) {
    const firstIdLabel =
      row.identifiedByMessageLabel || (nigarRecord && nigarRecord.firstIdentifiedLabel) || "";
    const firstMsgPrev =
      row.lastNigarMessagePreview || (nigarRecord && nigarRecord.firstMessagePreview) || "";
    return {
      category: "nigar",
      title: `نوجا — تليفون معروف ✓ (${row.deviceInfo || meta.summary || "جهاز نوجا"})`,
      fingerprintKey: fp,
      identifiedAtLabel: firstIdLabel,
      firstMessagePreview: firstMsgPrev
    };
  }

  return {
    category: "unassigned",
    title: `غير محدّد (${row.deviceInfo || meta.summary || "جهاز آخر"})`,
    fingerprintKey: fp
  };
}

function getReadingStatusText(r, category = "nigar") {
  if (category === "ahmed") {
    if (r.readingFinished) return "أتم القراءة";
    if (r.skippedWelcome) return "تخطى الترحيب";
    if (r.readingStarted) return "بدأ ولم يكمل";
    return "لم يبدأ";
  }
  if (r.readingFinished) return "أكملت القراءة بالكامل";
  if (r.skippedWelcome) return "تخطت القراءة";
  if (r.readingStarted) return "بدأت ولم تكمل بعد";
  return "لم تبدأ القراءة";
}

function buildSessionComparisonHtml(currentRow, previousRow, currentSerial, prevSerial) {
  if (!previousRow) {
    return `
      <div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(255,209,102,0.06);border:1px dashed rgba(255,209,102,0.28);font-size:11px;color:#ffd6e0;">
        <strong>مقارنة باللي قبلها:</strong> ده أول دخول مسجّل لنوجا في الفترة الحالية (لا يوجد دخول سابق للمقارنة).
      </div>
    `;
  }

  const curStart = Number(currentRow.sessionStartedAt || currentRow.lastSeenAt) || 0;
  const prevStart = Number(previousRow.sessionStartedAt || previousRow.lastSeenAt) || 0;
  const gapSec = curStart && prevStart ? Math.max(0, Math.round((curStart - prevStart) / 1000)) : 0;

  const curAdjStay = normalizeVaultDurationSec(currentRow.stayDurationSec || 0);
  const prevAdjStay = normalizeVaultDurationSec(previousRow.stayDurationSec || 0);
  const stayDiff = curAdjStay - prevAdjStay;

  const curAdjMusic = normalizeVaultDurationSec(currentRow.musicListenedSec || 0);
  const prevAdjMusic = normalizeVaultDurationSec(previousRow.musicListenedSec || 0);
  const musicDiff = curAdjMusic - prevAdjMusic;

  const scrollDiff = (Number(currentRow.maxScrollPercent) || 0) - (Number(previousRow.maxScrollPercent) || 0);
  const curSkip = Number(currentRow.skipCount) || (currentRow.skippedWelcome ? 1 : 0);
  const prevSkip = Number(previousRow.skipCount) || (previousRow.skippedWelcome ? 1 : 0);
  const skipDiff = curSkip - prevSkip;

  const curGifts = Number(currentRow.giftsOpenedCount) || (currentRow.giftOpened ? 1 : 0);
  const prevGifts = Number(previousRow.giftsOpenedCount) || (previousRow.giftOpened ? 1 : 0);
  const giftsDiff = curGifts - prevGifts;

  const curMsgs = Number(currentRow.messagesSentCount) || (currentRow.messageSent ? 1 : 0);
  const prevMsgs = Number(previousRow.messagesSentCount) || (previousRow.messageSent ? 1 : 0);
  const msgsDiff = curMsgs - prevMsgs;

  const prevTimeLabel = normalizeTimestampDisplay(
    previousRow.sessionStartedLabel || previousRow.lastSeenLabel || "-"
  );

  return `
    <div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(120,220,180,0.08);border:1px solid rgba(120,220,180,0.34);font-size:11px;line-height:1.75;color:#e8fff5;">
      <div style="font-weight:800;color:#9ef0c8;margin-bottom:2px;">مقارنة دخول (#${currentSerial}) باللي قبله (#${prevSerial} — <span dir="ltr">${escapeHtml(
        prevTimeLabel
      )}</span>):</div>
      <div><strong>الفرق الزمني بين الدخولين:</strong> ${escapeHtml(
        gapSec > 0 ? formatDurationHumanArabic(gapSec) : "أقل من ثانية / متقارب"
      )}</div>
      <div><strong>مدة القعدة (مضبوطة):</strong> ${escapeHtml(
        formatSignedDeltaDurationArabic(stayDiff)
      )} (الآن ${escapeHtml(formatDurationHumanArabic(curAdjStay))} مقابل ${escapeHtml(
        formatDurationHumanArabic(prevAdjStay)
      )})</div>
      <div><strong>سماع الموسيقى (مضبوط):</strong> ${escapeHtml(
        formatSignedDeltaDurationArabic(musicDiff)
      )} (الآن ${escapeHtml(formatDurationHumanArabic(curAdjMusic))} مقابل ${escapeHtml(
        formatDurationHumanArabic(prevAdjMusic)
      )})</div>
      <div><strong>التخطي:</strong> ${escapeHtml(
        formatSignedDeltaNumber(skipDiff, "مرة")
      )} | <strong>أقصى تمرير:</strong> ${escapeHtml(
        formatSignedDeltaNumber(scrollDiff, "%")
      )} | <strong>الهدايا:</strong> ${escapeHtml(
        formatSignedDeltaNumber(giftsDiff)
      )} | <strong>الرسائل:</strong> ${escapeHtml(formatSignedDeltaNumber(msgsDiff))}</div>
    </div>
  `;
}

function buildTrackSwitchesHtml(row) {
  const switches = Array.isArray(row.trackSwitches)
    ? row.trackSwitches
    : row.trackSwitches && typeof row.trackSwitches === "object"
    ? Object.values(row.trackSwitches)
    : [];
  if (!switches.length) return "";

  const lines = switches.slice(-15).map((sw) => {
    const adjStr = formatAdjustedDuration(sw.listenedSec || 0);
    const swTime = normalizeTimestampDisplay(sw.timeLabel || "");
    return `<li><span dir="ltr">${escapeHtml(swTime)}</span> — أغنية رقم <strong>#${
      sw.fromIndex || "?"
    }</strong> (${escapeHtml(sw.fromTitle || "")}) اتسمعت <strong>${escapeHtml(
      adjStr
    )}</strong> قبل التغيير -> إلى رقم <strong>#${sw.toIndex || "?"}</strong> (${escapeHtml(
      sw.toTitle || ""
    )}) [${escapeHtml(sw.reason || "")}]</li>`;
  });

  return `
    <div style="margin-top:6px;padding:6px 8px;border-radius:9px;background:rgba(255,209,102,0.08);border:1px solid rgba(255,209,102,0.35);">
      <div style="font-weight:700;color:#ffd166;margin-bottom:3px;">سجل تبديل الأغاني (${lines.length}):</div>
      <ul style="margin:0;padding-right:16px;font-size:11px;line-height:1.65;color:#fff3d6;">
        ${lines.join("")}
      </ul>
    </div>
  `;
}

function buildTimelineHtml(row) {
  const rawTl = row.timeline;
  if (!rawTl || typeof rawTl !== "object") return "";
  const items = Object.values(rawTl)
    .filter((x) => x && typeof x === "object")
    .sort((a, b) => (a.at || 0) - (b.at || 0));
  if (!items.length) return "";

  const recent = items.slice(-25).map((ev) => {
    const det = ev.detail ? ` (${escapeHtml(ev.detail)})` : "";
    const evTime = normalizeTimestampDisplay(ev.timeLabel || "");
    return `<li><span dir="ltr">${escapeHtml(evTime)}</span> — ${escapeHtml(
      ev.label || ev.step || ""
    )}${det}</li>`;
  });

  return `
    <div style="margin-top:6px;padding:6px 8px;border-radius:9px;background:rgba(0,0,0,0.28);border:1px dashed rgba(255,209,102,0.35);">
      <div style="font-weight:700;color:#ffd166;margin-bottom:3px;">سجل خطوات الجلسة بالتفصيل (${recent.length}):</div>
      <ul style="margin:0;padding-right:16px;font-size:11px;line-height:1.65;color:#ffecee;">
        ${recent.join("")}
      </ul>
    </div>
  `;
}

function buildNigarCumulativeSummaryHtml(nigarRows) {
  if (!nigarRows || !nigarRows.length) return "";
  let totalAdjStaySec = 0;
  let totalAdjMusicSec = 0;
  let totalSkips = 0;
  let totalGifts = 0;
  let totalMsgs = 0;
  let maxScroll = 0;

  nigarRows.forEach(({ row: r }) => {
    totalAdjStaySec += normalizeVaultDurationSec(r.stayDurationSec || 0);
    totalAdjMusicSec += normalizeVaultDurationSec(r.musicListenedSec || 0);
    totalSkips += Number(r.skipCount) || (r.skippedWelcome ? 1 : 0);
    totalGifts += Number(r.giftsOpenedCount) || (r.giftOpened ? 1 : 0);
    totalMsgs += Number(r.messagesSentCount) || (r.messageSent ? 1 : 0);
    const sp = Number(r.maxScrollPercent) || 0;
    if (sp > maxScroll) maxScroll = sp;
  });

  return `
    <div style="padding:9px 11px;margin-bottom:10px;border-radius:12px;background:rgba(255,209,102,0.12);border:1px solid rgba(255,209,102,0.45);font-size:11.5px;line-height:1.75;color:#fff3d6;">
      <div dir="rtl" style="font-weight:800;color:#ffd166;margin-bottom:2px;">ملخص نوجا الكامل في الفترة الحالية</div>
      <div dir="rtl" style="font-size:11px;color:#ffe6a7;margin-bottom:3px;">معامل الوقت: <span dir="ltr">${vaultTimeScale}x</span> • السقف: <span dir="ltr">${vaultMaxSecCap}ث</span></div>
      <div>عدد مرات الدخول: <strong>${nigarRows.length}</strong> | إجمالي القعدة: <strong>${escapeHtml(
        formatDurationHumanArabic(totalAdjStaySec)
      )}</strong></div>
      <div>إجمالي سماع الموسيقى: <strong>${escapeHtml(
        formatDurationHumanArabic(totalAdjMusicSec)
      )}</strong> | أقصى تمرير: <strong>${maxScroll}%</strong></div>
      <div>التخطي: <strong>${totalSkips}</strong> | الهدايا: <strong>${totalGifts}</strong> | الرسايل: <strong>${totalMsgs}</strong></div>
    </div>
  `;
}

function renderVaultModal(rows, metaInfo = {}) {
  let modal = document.getElementById("ahmedSecretVaultModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ahmedSecretVaultModal";
    modal.style.position = "fixed";
    modal.style.inset = "0";
    modal.style.zIndex = "30000";
    modal.style.background = "rgba(10, 2, 6, 0.92)";
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.style.padding = "16px";
    document.body.appendChild(modal);
  }

  const ownerMarked = isOwnerDeviceSaved();
  const classifiedList = rows.map((r) => ({ row: r, info: classifyVaultRow(r) }));
  const nigarItems = classifiedList.filter((item) => item.info.category === "nigar");
  const nigarCount = nigarItems.length;
  const ahmedCount = classifiedList.filter((item) => item.info.category === "ahmed").length;
  const hiddenCount = classifiedList.filter((item) => item.info.category === "unassigned").length;

  const nigarChronological = [...nigarItems].sort(
    (a, b) =>
      (Number(a.row.sessionStartedAt || a.row.lastSeenAt) || 0) -
      (Number(b.row.sessionStartedAt || b.row.lastSeenAt) || 0)
  );
  const nigarIndexMap = new Map();
  nigarChronological.forEach((item, i) => {
    nigarIndexMap.set(item.row, {
      serial: i + 1,
      prevRow: i > 0 ? nigarChronological[i - 1].row : null,
      prevSerial: i > 0 ? i : 0
    });
  });

  const visibleItems = classifiedList.filter((item) => {
    if (onlyShowNigarInVault) return item.info.category === "nigar";
    if (hideUnassignedInVault && item.info.category === "unassigned") return false;
    return true;
  });

  const lastWeeklyResetLabel = normalizeTimestampDisplay(
    metaInfo.lastWeeklyResetLabel || "تلقائي كل 7 أيام"
  );
  const nigarSummaryHtml = buildNigarCumulativeSummaryHtml(nigarItems);

  const rowsHtml = visibleItems.length
    ? visibleItems
        .map(({ row: r, info }) => {
          const meta = r.deviceMeta || {};
          const isAhmedCard = info.category === "ahmed";
          const nigarSeqInfo = info.category === "nigar" ? nigarIndexMap.get(r) : null;
          const entrySerial = nigarSeqInfo ? nigarSeqInfo.serial : 1;
          const prevNigarRow = nigarSeqInfo ? nigarSeqInfo.prevRow : null;
          const prevNigarSerial = nigarSeqInfo ? nigarSeqInfo.prevSerial : 0;

          const readingStatus = getReadingStatusText(r, info.category);
          const skipCount = Number(r.skipCount) || (r.skippedWelcome ? 1 : 0);
          const stayText = formatAdjustedDuration(r.stayDurationSec || 0);
          const welcomeSecText = formatAdjustedDuration(r.welcomeReadSec || 0);
          const storySecText = formatAdjustedDuration(r.storyStaySec || 0);
          const musicDurationText = formatAdjustedDuration(r.musicListenedSec || 0);

          const curTrackNum = Number(r.currentTrackIndex) || 1;
          const totalTracksNum = Number(r.totalPlaylistTracks) || REGULAR_STORY_PLAYLIST.length;
          const lastTrack = r.lastMusicTrackTitle || "لم تُشغّل أغنية بعد";
          const topTrack = r.topTrackTitle || lastTrack;
          const topTracksList = buildTopTracksSummaryText(r);
          const completedTracks = Number(r.completedTracksCount) || 0;
          const seekCount = Number(r.seekCount) || 0;
          const muteCount = Number(r.muteToggleCount) || 0;
          const wrongLockCount = Number(r.wrongLockAttempts) || 0;
          const returnCount = Number(r.returnCount) || 0;
          const scrollPct = Number(r.maxScrollPercent) || 0;
          const draftChars = Number(r.nigarDraftMaxChars) || 0;
          const storyDone = r.enteredStory ? "نعم" : "لا";
          const giftCount = Number(r.giftsOpenedCount) || (r.giftOpened ? 1 : 0);
          const giftsListStr = r.giftsOpenedList || (giftCount > 0 ? `${giftCount} هدية` : "لا يوجد");
          const msgCount = Number(r.messagesSentCount) || (r.messageSent ? 1 : 0);
          const frameTag = meta.isEmbeddedFrame ? "إطار مضمّن" : "صفحة كاملة";
          const orientTag = meta.orientation ? ` | ${meta.orientation}` : "";

          const openedAtStr = normalizeTimestampDisplay(
            r.sessionStartedLabel || r.lastSeenLabel || "-"
          );
          const prevVisitStr = r.previousVisitLabel
            ? normalizeTimestampDisplay(r.previousVisitLabel)
            : "أول زيارة مسجلة لهذا الجهاز";
          const onlineSinceStr = r.isOnlineNow
            ? normalizeTimestampDisplay(r.onlineSinceLabel || openedAtStr)
            : "غير متصلة الآن";
          const lastSeenFormatted = normalizeTimestampDisplay(r.lastSeenLabel || "-");
          const exitedFormatted = r.exitedLabel ? normalizeTimestampDisplay(r.exitedLabel) : "";
          const identifiedAtFormatted = info.identifiedAtLabel
            ? normalizeTimestampDisplay(info.identifiedAtLabel)
            : "";

          const exitInfo = exitedFormatted
            ? isAhmedCard
              ? `خرج/قفل: ${exitedFormatted}`
              : `خرجت/قفلت: ${exitedFormatted}`
            : r.isOnlineNow
            ? isAhmedCard
              ? `متصل الآن (منذ ${onlineSinceStr})`
              : `متصلة الآن (منذ ${onlineSinceStr})`
            : `آخر ظهور: ${lastSeenFormatted}`;

          const envDetails = `اللغة: ${meta.language || "-"} | المنطقة: ${meta.timezone || "-"} | لمس: ${
            meta.touchCapable ? "نعم" : "لا"
          } | الشبكة: ${meta.networkType || "-"} | ${frameTag}${orientTag}`;

          const cardBg =
            info.category === "nigar"
              ? "#3d1222"
              : isAhmedCard
              ? "#210b13"
              : "#2d0d18";
          const cardBorder =
            info.category === "nigar"
              ? "#ffd166"
              : isAhmedCard
              ? "#96683e66"
              : "#e8be7688";

          const pinBtnHtml =
            !isAhmedCard && info.fingerprintKey
              ? `<button type="button" class="pin-nigar-device-btn" data-fp="${escapeHtml(
                  info.fingerprintKey
                )}" data-sum="${escapeHtml(
                  r.deviceInfo || ""
                )}" style="margin-top:7px;padding:5px 10px;border-radius:10px;border:1px solid #ffd166;background:${
                  info.category === "nigar" ? "#5c1a30" : "#3a1120"
                };color:#ffe6a7;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;">
                  ${info.category === "nigar" ? "تليفون نوجا محفوظ تلقائيًا ✓" : "تثبيت هذا الجهاز كـ (نوجا)"}
                </button>`
              : "";

          const identifiedBanner =
            info.category === "nigar"
              ? `<div style="margin-top:4px;padding:5px 8px;border-radius:8px;background:rgba(255,209,102,0.14);color:#ffe6a7;font-size:11px;">
                  <strong>تمييز نوجا:</strong> جهاز معروف تلقائيًا (دخول رقم ${entrySerial} من ${nigarCount} في الفترة الحالية)${
                    identifiedAtFormatted
                      ? ` • أول تعرف: <span dir="ltr">${escapeHtml(identifiedAtFormatted)}</span>`
                      : ""
                  }${
                    info.firstMessagePreview
                      ? ` • رسالة التعرف: «${escapeHtml(info.firstMessagePreview)}»`
                      : ""
                  }
                </div>`
              : "";

          const comparisonHtml =
            info.category === "nigar"
              ? buildSessionComparisonHtml(r, prevNigarRow, entrySerial, prevNigarSerial)
              : "";

          const nigarDeepStats =
            info.category === "nigar"
              ? `
                <div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(255,209,102,0.09);border:1px solid rgba(255,209,102,0.28);font-size:11.5px;line-height:1.75;">
                  <div><strong>فتحت الجلسة:</strong> <span dir="ltr">${escapeHtml(openedAtStr)}</span> | <strong>آخر مرة فتحت قبلها:</strong> <span dir="ltr">${escapeHtml(prevVisitStr)}</span></div>
                  <div><strong>متصلة من إمتى:</strong> <span dir="ltr">${escapeHtml(onlineSinceStr)}</span> | <strong>آخر ظهور:</strong> <span dir="ltr">${escapeHtml(lastSeenFormatted)}</span></div>
                  <div><strong>القراءة:</strong> ${escapeHtml(readingStatus)} | <strong>تخطت:</strong> ${skipCount} مرة | <strong>أقصى تمرير:</strong> ${scrollPct}%</div>
                  <div><strong>قعدت في الموقع:</strong> ${escapeHtml(stayText)} (ترحيب: ${escapeHtml(
                    welcomeSecText
                  )} • حكاية: ${escapeHtml(storySecText)})</div>
                  <div><strong>دخول الحكاية:</strong> ${storyDone} | <strong>رجوع للتبويب:</strong> ${returnCount} | <strong>أخطاء القفل:</strong> ${wrongLockCount}</div>
                  <div><strong>حالة الخروج:</strong> <span dir="ltr">${escapeHtml(exitInfo)}</span></div>
                  <div><strong>مدة سماع الموسيقى:</strong> ${escapeHtml(musicDurationText)} (أغنية مكتملة: ${completedTracks} • تقديم/إرجاع: ${seekCount} • كتم: ${muteCount})</div>
                  <div><strong>الأغنية الحالية:</strong> رقم <strong>#${curTrackNum}</strong> من ${totalTracksNum} — ${escapeHtml(lastTrack)}</div>
                  <div><strong>الأكثر سماعًا:</strong> ${escapeHtml(topTrack)}</div>
                  ${
                    topTracksList
                      ? `<div><strong>تفصيل الأغاني:</strong> ${escapeHtml(topTracksList)}</div>`
                      : ""
                  }
                  <div><strong>الهدايا:</strong> ${giftCount} (${escapeHtml(
                    giftsListStr
                  )}) | <strong>الرسائل المرسلة:</strong> ${msgCount} (أقصى كتابة: ${draftChars} حرف)</div>
                </div>
              `
              : `
                <div>فتح الجلسة: <strong dir="ltr">${escapeHtml(openedAtStr)}</strong> | آخر زيارة سابقة: <strong dir="ltr">${escapeHtml(prevVisitStr)}</strong></div>
                <div>حالة القراءة: <strong>${escapeHtml(readingStatus)}</strong> | تخطي: <strong>${skipCount}</strong> | دخول الحكاية: <strong>${storyDone}</strong> | تمرير: <strong>${scrollPct}%</strong></div>
                <div>مدة القعدة: <strong>${escapeHtml(stayText)}</strong> | سماع الموسيقى: <strong>${escapeHtml(
                  musicDurationText
                )}</strong></div>
                <div>الحالة: <strong dir="ltr">${escapeHtml(exitInfo)}</strong></div>
              `;

          const switchesHtml = info.category === "nigar" ? buildTrackSwitchesHtml(r) : "";
          const timelineHtml = info.category === "nigar" ? buildTimelineHtml(r) : "";

          return `
            <div style="padding:10px 12px;margin-bottom:8px;border-radius:12px;background:${cardBg};border:1px solid ${cardBorder};font-size:12px;line-height:1.8;color:#fce8e8;">
              <div style="display:flex;justify-content:space-between;gap:6px;font-weight:800;color:#f5d6b0;">
                <span>${escapeHtml(info.title)}</span>
                <span dir="ltr">${escapeHtml(lastSeenFormatted)}</span>
              </div>
              ${identifiedBanner}
              <div style="color:#ffd6e0;">${escapeHtml(envDetails)}</div>
              ${comparisonHtml}
              ${nigarDeepStats}
              <div>آخر خطوة: <strong>${escapeHtml(r.lastStepAr || r.lastStep || "-")}</strong></div>
              ${switchesHtml}
              ${timelineHtml}
              ${pinBtnHtml}
            </div>
          `;
        })
        .join("")
    : `<div style="padding:16px;text-align:center;color:#e7c9cb;">لا توجد جلسات لنوجا حاليًا (اضغط «إظهار الكل» لعرض باقي الجلسات).</div>`;

  modal.innerHTML = `
    <div style="width:100%;max-width:440px;max-height:82vh;overflow-y:auto;background:#1d0810;border:1.5px solid #e8be76;border-radius:20px;padding:16px;direction:rtl;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="color:#f9dfa8;font-size:15px;">لوحة المتابعة — تركيز كامل على نوجا</strong>
        <button type="button" id="closeSecretVaultBtn" style="padding:4px 12px;border-radius:12px;border:1px solid #e8be76;background:#4a1726;color:#fff0df;cursor:pointer;">إغلاق</button>
      </div>
      <div style="font-size:11px;color:#e7c9cb;margin-bottom:8px;text-align:center;">
        تصفير رسائل جلسات أحمد كل ساعة تلقائيًا لتجنب الزحمة • أسبوعي كل 7 أيام (<span dir="ltr">${escapeHtml(
          lastWeeklyResetLabel
        )}</span>)
      </div>
      ${nigarSummaryHtml}
      <div style="display:flex;justify-content:space-around;gap:6px;padding:8px;margin-bottom:10px;border-radius:12px;background:#2b0c17;border:1px solid rgba(232,190,118,0.4);font-size:11.5px;color:#ffd6e0;">
        <span>دخول نوجا: <strong style="color:#ffd166;">${nigarCount}</strong></span>
        <span>جهاز أحمد: <strong style="color:#ff9ebb;">${ahmedCount}</strong></span>
        <span>غير محدّد: <strong style="color:#e7c9cb;">${hiddenCount}</strong></span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        <div dir="rtl" style="padding:8px 9px;border-radius:12px;background:#280b15;border:1px solid rgba(255,209,102,0.42);font-size:11.5px;color:#ffe6a7;">
          <div style="margin-bottom:6px;font-weight:700;">ضبط الوقت (مثلاً 20 ← 8 = 0.4) وتهدئة الأرقام العالية (مثل 20 أو 23 ← 7/8/10):</div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span>معامل:</span>
            <input type="number" id="vaultTimeScaleInput" step="0.05" min="0.05" max="10" value="${vaultTimeScale}" style="width:62px;padding:4px 6px;border-radius:8px;border:1px solid #e8be76;background:#19060d;color:#fff3d6;font-family:inherit;font-size:12px;text-align:center;" />
            <span>سقف (ث):</span>
            <input type="number" id="vaultMaxCapInput" step="1" min="5" max="600" value="${vaultMaxSecCap}" style="width:58px;padding:4px 6px;border-radius:8px;border:1px solid #e8be76;background:#19060d;color:#fff3d6;font-family:inherit;font-size:12px;text-align:center;" />
            <button type="button" id="applyVaultTimeScaleBtn" style="padding:5px 10px;border-radius:9px;border:1px solid #ffd166;background:#4a1726;color:#ffe6a7;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;">تطبيق</button>
            <button type="button" id="presetCalmTimeBtn" style="padding:5px 8px;border-radius:9px;border:1px solid rgba(158,240,200,0.55);background:#173228;color:#b8f7d8;font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;">ضبط هادئ (0.4 / 8)</button>
          </div>
        </div>
        <button type="button" id="toggleOnlyNigarBtn" style="width:100%;padding:8px;border-radius:12px;border:1px solid #ffd166;background:#451324;color:#ffe6a7;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">
          ${onlyShowNigarInVault ? "الوضع الحالي: نوجا فقط (تركيز كامل) — إظهار الكل" : "الوضع الحالي: عرض الكل — تركيز على نوجا فقط"}
        </button>
        <button type="button" id="cleanOwnerHourlyNowBtn" style="width:100%;padding:7px;border-radius:12px;border:1px solid rgba(255,209,102,0.55);background:#2d0d18;color:#ffd166;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">
          تصفير وإزالة جلسات أحمد الآن (تتم تلقائيًا كل ساعة)
        </button>
        <button type="button" id="toggleOwnerDeviceBtn" style="width:100%;padding:8px;border-radius:12px;border:1px solid #e8be76;background:#36101c;color:#f5d6b0;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;">
          ${ownerMarked ? "هذا الجهاز متعلّم كـ (جهاز أحمد) — إلغاء التعلّم" : "علّم هذا الجهاز كـ (جهاز أحمد)"}
        </button>
        <button type="button" id="resetVaultNowBtn" style="width:100%;padding:7px;border-radius:12px;border:1px solid rgba(255,107,139,0.55);background:#3a0d19;color:#ffb3c1;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">
          تصفير السجل بالكامل الآن وبدء أسبوع جديد
        </button>
      </div>
      <div>${rowsHtml}</div>
    </div>
  `;

  const applyScaleBtn = document.getElementById("applyVaultTimeScaleBtn");
  const scaleInput = document.getElementById("vaultTimeScaleInput");
  const capInput = document.getElementById("vaultMaxCapInput");
  if (applyScaleBtn && scaleInput) {
    applyScaleBtn.onclick = () => {
      saveVaultTimeScale(scaleInput.value);
      if (capInput) saveVaultMaxSecCap(capInput.value);
      openSecretVaultWithPin(true);
    };
  }

  const calmPresetBtn = document.getElementById("presetCalmTimeBtn");
  if (calmPresetBtn) {
    calmPresetBtn.onclick = () => {
      saveVaultTimeScale(0.4);
      saveVaultMaxSecCap(8);
      openSecretVaultWithPin(true);
    };
  }

  const onlyNigarBtn = document.getElementById("toggleOnlyNigarBtn");
  if (onlyNigarBtn) {
    onlyNigarBtn.onclick = () => {
      onlyShowNigarInVault = !onlyShowNigarInVault;
      hideUnassignedInVault = onlyShowNigarInVault;
      openSecretVaultWithPin(true);
    };
  }

  const cleanOwnerNowBtn = document.getElementById("cleanOwnerHourlyNowBtn");
  if (cleanOwnerNowBtn) {
    cleanOwnerNowBtn.onclick = () => {
      checkAndRunHourlyOwnerCleanup(true);
      setTimeout(() => openSecretVaultWithPin(true), 250);
    };
  }

  const closeBtn = document.getElementById("closeSecretVaultBtn");
  if (closeBtn) closeBtn.onclick = () => modal.remove();

  const markBtn = document.getElementById("toggleOwnerDeviceBtn");
  if (markBtn) {
    markBtn.onclick = () => {
      setOwnerDeviceSaved(!isOwnerDeviceSaved());
      openSecretVaultWithPin(true);
    };
  }

  const resetNowBtn = document.getElementById("resetVaultNowBtn");
  if (resetNowBtn) {
    resetNowBtn.onclick = () => {
      if (window.confirm("هل تريد مسح سجل الجلسات الحالي وبدء أسبوع جديد على نظافة؟")) {
        resetVaultNowManual();
      }
    };
  }

  modal.querySelectorAll(".pin-nigar-device-btn").forEach((btn) => {
    btn.onclick = () => {
      const fp = btn.getAttribute("data-fp") || "";
      const sum = btn.getAttribute("data-sum") || "";
      pinDeviceAsNigar(fp, sum, "manual");
      openSecretVaultWithPin(true);
    };
  });
}

function openSecretVaultWithPin(skipPrompt = false) {
  if (!skipPrompt) {
    const pin = window.prompt("أدخل الرقم السري الخاص بك:");
    if (pin !== SECRET_VAULT_PIN) return;
  }

  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();

    Promise.all([
      db.ref(VAULT_DB_PATH).once("value"),
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value"),
      db.ref(VAULT_META_PATH).once("value")
    ])
      .then(([actSnap, nigarSnap, ownerSnap, metaSnap]) => {
        const remoteNigar = nigarSnap.val() || {};
        knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
        knownOwnerFingerprintsMap = ownerSnap.val() || {};
        const metaInfo = metaSnap.val() || {};

        const val = actSnap.val();
        const list = [];
        if (val && typeof val === "object") {
          Object.values(val).forEach((item) => {
            if (item && typeof item === "object") list.push(item);
          });
        }
        list.sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));
        renderVaultModal(list, metaInfo);
      })
      .catch(() => {});
  } catch (_) {}
}

function isFirstMeetingDaysTrigger(target) {
  if (!target) return false;
  if (target.id === "days") return true;
  if (typeof target.closest === "function" && target.closest("#days")) return true;

  const daysEl = document.getElementById("days");
  const daysCard = daysEl ? daysEl.closest(".time-box, .counter-box, .stat-card, div") : null;
  if (daysCard && (target === daysCard || daysCard.contains(target))) {
    const isInsideBirthday =
      (typeof target.closest === "function" &&
        (target.closest("#birthdaySection") || target.closest("#ahmedBirthdaySection"))) ||
      false;
    if (!isInsideBirthday) return true;
  }
  return false;
}

function installDaysCounterVaultTrigger() {
  if (window.__ahmedDaysVaultTriggerInstalled) return;
  window.__ahmedDaysVaultTriggerInstalled = true;

  document.addEventListener("click", (e) => {
    if (!isFirstMeetingDaysTrigger(e.target)) return;

    daysTapCount += 1;
    if (daysTapTimer) clearTimeout(daysTapTimer);
    daysTapTimer = setTimeout(() => {
      daysTapCount = 0;
    }, 1800);

    if (daysTapCount >= DAYS_VAULT_REQUIRED_TAPS) {
      daysTapCount = 0;
      openSecretVaultWithPin(false);
    }
  });
}

function bootstrapApp() {
  sessionStartedAtMs = Date.now();
  sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
  onlineSinceAtMs = sessionStartedAtMs;
  onlineSinceLabelStr = sessionStartedLabelStr;
  lastHeartbeatTickMs = sessionStartedAtMs;
  exitLoggedForCurrentLeave = false;

  syncStoryVisibilityBeforeEntry();
  updateLockScreenUI();
  bindLockKeypadFallback();
  initWelcomeNoteBackground();
  initUltraCrispVisuals();
  initSoftCounterColors();
  initSideAccents();
  initMusicPlayer();
  initCelebrationCanvas();
  initSharedMessagesFirebase();
  installDaysCounterVaultTrigger();
  bindLiveBehaviorWatchers();
  syncKnownDevicesOnce();
  checkAndRunHourlyOwnerCleanup(false);
  checkAndRunWeeklyVaultCleanup();
  startSessionMonitorHeartbeat();
  updateTimer();
  updateBirthdayCountdown();
  createFloatingName();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      recordSessionLeaveOnce();
    } else {
      exitLoggedForCurrentLeave = false;
      sessionReturnCount += 1;
      const nowBack = Date.now();
      onlineSinceAtMs = nowBack;
      onlineSinceLabelStr = formatCairoTimestamp(new Date(nowBack));
      lastHeartbeatTickMs = nowBack;
      const audio = document.getElementById("storyAudio");
      if (audio && !audio.paused && !audio.ended) {
        lastMusicTickMs = nowBack;
      }
      logVaultStep("heartbeat_sync", `رجوع للموقع (رقم ${sessionReturnCount})`, false, false);
    }
  });

  window.addEventListener("pagehide", recordSessionLeaveOnce);
  window.addEventListener("beforeunload", recordSessionLeaveOnce);

  const lockOverlay = document.getElementById("birthdayLockScreen");
  const isLockVisible =
    lockOverlay &&
    window.getComputedStyle(lockOverlay).display !== "none" &&
    window.getComputedStyle(lockOverlay).visibility !== "hidden";

  if (!isLockVisible) {
    startWelcomeWordByWordTyping(false);
  }

  setInterval(updateTimer, 1000);
  setInterval(updateBirthdayCountdown, 1000);
  setInterval(createHeart, 950);
  setInterval(createFloatingName, 1650);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp, { once: true });
} else {
  bootstrapApp();
}
function initNigarGsapMotion() {
  if (typeof gsap === "undefined") return;

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from(".photo-frame", {
    opacity: 0,
    y: 24,
    duration: 0.75,
    stagger: 0.14,
    ease: "power3.out",
    clearProps: "transform"
  });

  if (typeof ScrollTrigger !== "undefined") {
    gsap.utils.toArray(".gallery-section, .promise-section, .final-section").forEach((sectionEl) => {
      gsap.from(sectionEl, {
        opacity: 0,
        y: 26,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 88%",
          once: true
        }
      });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNigarGsapMotion, { once: true });
} else {
  initNigarGsapMotion();
}
function initAhmedNigarLottie() {
  if (typeof lottie === "undefined") return;

  const heartContainer = document.getElementById("heartLottie");
  if (heartContainer && !heartContainer.dataset.lottieLoaded) {
    heartContainer.dataset.lottieLoaded = "1";
    const heartAnim = lottie.loadAnimation({
      container: heartContainer,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "ahmed-nigar-heart.json"
    });
    heartAnim.addEventListener("data_failed", () => {
      heartContainer.style.display = "none";
    });
  }

  const roseContainer = document.getElementById("roseLottie");
  if (roseContainer && !roseContainer.dataset.lottieLoaded) {
    roseContainer.dataset.lottieLoaded = "1";
    const roseAnim = lottie.loadAnimation({
      container: roseContainer,
      renderer: "svg",
      loop: false,
      autoplay: false,
      path: "ahmed-nigar-rose.json"
    });
    roseAnim.addEventListener("data_failed", () => {
      roseContainer.style.display = "none";
    });

    const surpriseSection = document.getElementById("birthdaySurprise");
    let rosePlayed = false;
    const playRoseOnce = () => {
      if (rosePlayed) return;
      rosePlayed = true;
      roseAnim.goToAndPlay(0, true);
    };

    if ("IntersectionObserver" in window && surpriseSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              playRoseOnce();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(surpriseSection);
    }

    if (typeof window.openBirthdayGift === "function") {
      const originalGiftFn = window.openBirthdayGift;
      window.openBirthdayGift = function (...args) {
        playRoseOnce();
        return originalGiftFn.apply(this, args);
      };
    }
  }
}
(function () {
  const SECRET_CODE = "20061214";
  let bloomStarted = false;
  let rafId = null;
  let welcomeShownOnce = false;

  const RANDOM_LOVE_MESSAGES = [
    "وجودك في حياتي أهدى وأجمل حاجة حصلتلي يا نوجا.",
    "كل يوم بيعدي وإنتي معايا بيفكرني إن الجاي أحلى.",
    "لو الدنيا لفت بينا، قلبي دايماً عارف طريقه عندك.",
    "من أحمد ليكي بحبك يا حبيبة قلبي يا نوجا والجاي أحسن مع بعض يا روحي."
  ];

  function drawRoseBloom(ctx, cx, cy, progress, time) {
    const p = Math.max(0, Math.min(1, progress));
    const t = time * 0.001;

    const PI = Math.PI;
    const TAU = PI * 2;

    const clamp = (v) => Math.max(0, Math.min(1, v));
    const mix = (a, b, v) => a + (b - a) * v;

    const smooth = (a, b, v) => {
      const x = clamp((v - a) / (b - a));
      return x * x * (3 - 2 * x);
    };

    const rand = (n) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const glow = (x, y, radius, color, blur) => {
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = blur;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      ctx.restore();
    };

    ctx.save();
    ctx.translate(cx, cy);

    const breath = 1 + Math.sin(t * 1.1) * 0.003;
    ctx.scale(breath, breath);

    // ==========================================
    // 1. STEM - GREEN PARTICLE STRUCTURE
    // ==========================================

    const stemProgress = smooth(0, 0.2, p);

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-7, 95, 7, 190, 2, 310);

    ctx.strokeStyle = "rgba(20,180,65,0.18)";
    ctx.lineWidth = 8;
    ctx.shadowColor = "#32ff65";
    ctx.shadowBlur = 14;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-7, 95, 7, 190, 2, 310);

    ctx.strokeStyle = "#55ed6d";
    ctx.lineWidth = 1.5;
    ctx.shadowBlur = 5;
    ctx.stroke();

    for (let i = 0; i < 250; i++) {
      const u = rand(i + 900);
      const v = rand(i + 1200);

      const y = 22 + u * 288 * stemProgress;
      const centerX = -7 * Math.sin(u * PI) + 2 * u;
      const x = centerX + (v - 0.5) * 5;

      const pulse = 0.55 + 0.45 * Math.sin(t * 2 + i * 0.31);

      glow(x, y, 0.45 + pulse * 0.55, `rgba(104,255,128,${0.35 + pulse * 0.5})`, 2.5);
    }

    for (let i = 0; i < 55; i++) {
      const u = i / 55;
      const y = 24 + u * 280 * stemProgress;
      const x = -7 * Math.sin(u * PI) + 2 * u - 1;

      glow(x, y, 0.7, "rgba(190,255,180,0.85)", 3);
    }

    for (let i = 0; i < 3; i++) {
      const y = 100 + i * 75;
      const side = i % 2 === 0 ? 1 : -1;

      ctx.beginPath();
      ctx.moveTo(side * 2, y);
      ctx.quadraticCurveTo(side * 10, y - 3, side * 15, y - 12);

      ctx.strokeStyle = "#64ed75";
      ctx.lineWidth = 1.2;
      ctx.shadowColor = "#42ff68";
      ctx.shadowBlur = 4;
      ctx.stroke();
    }

    ctx.restore();

    // ==========================================
    // 2. LEAVES - PARTICLE TEXTURE AND VEINS
    // ==========================================

    function drawLeaf(x, y, angle, length, width, id) {
      const reveal = smooth(0.08, 0.55, p);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(reveal, reveal);

      const path = new Path2D();

      path.moveTo(0, 0);
      path.bezierCurveTo(length * 0.18, -width * 1.35, length * 0.72, -width * 1.3, length, -2);
      path.bezierCurveTo(length * 0.7, width * 1.15, length * 0.2, width * 1.25, 0, 0);

      const gradient = ctx.createLinearGradient(0, -width, length, width);
      gradient.addColorStop(0, "#b6ff9b");
      gradient.addColorStop(0.25, "#51df6a");
      gradient.addColorStop(0.6, "#159c40");
      gradient.addColorStop(1, "#03451f");

      ctx.fillStyle = gradient;
      ctx.shadowColor = "#21ff58";
      ctx.shadowBlur = 8;
      ctx.fill(path);

      ctx.save();
      ctx.clip(path);

      for (let i = 0; i < 125; i++) {
        const u = rand(id * 1000 + i);
        const v = rand(id * 2000 + i + 30);

        const px = u * length;
        const py = (v - 0.5) * width * 2.2;
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.7);

        glow(px, py, 0.45 + pulse * 0.45, `rgba(145,255,150,${0.35 + pulse * 0.5})`, 2);
      }

      ctx.restore();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(length * 0.45, 1, length, -2);

      ctx.strokeStyle = "rgba(192,255,178,0.9)";
      ctx.lineWidth = 1;
      ctx.shadowColor = "#5cff7a";
      ctx.shadowBlur = 4;
      ctx.stroke();

      for (let i = 1; i <= 7; i++) {
        const u = i / 8;
        const vx = length * u;
        const w = Math.sin(u * PI) * width;

        ctx.beginPath();
        ctx.moveTo(vx, 0);
        ctx.quadraticCurveTo(vx + 7, -w * 0.5, vx + 17, -w * 0.85);

        ctx.strokeStyle = "rgba(160,255,165,0.42)";
        ctx.lineWidth = 0.65;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(vx, 0);
        ctx.quadraticCurveTo(vx + 7, w * 0.5, vx + 17, w * 0.8);
        ctx.stroke();
      }

      ctx.restore();
    }

    drawLeaf(-2, 125, -0.1, 112, 35, 1);
    drawLeaf(2, 190, PI + 0.32, 83, 29, 2);
    drawLeaf(1, 240, -0.18, 72, 25, 3);

    // ==========================================
    // 3. GREEN LIGHT ORBIT
    // ==========================================

    const orbitReveal = smooth(0.2, 0.75, p);

    ctx.save();
    ctx.scale(orbitReveal, orbitReveal);

    const orbitAngle = t * 0.18;

    ctx.beginPath();
    ctx.ellipse(0, 142, 106, 65, -0.1 + Math.sin(t * 0.3) * 0.035, orbitAngle, orbitAngle + TAU * 0.91);

    ctx.strokeStyle = "rgba(75,255,105,0.12)";
    ctx.lineWidth = 7;
    ctx.shadowColor = "#42ff66";
    ctx.shadowBlur = 17;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 142, 106, 65, -0.1 + Math.sin(t * 0.3) * 0.035, orbitAngle, orbitAngle + TAU * 0.91);

    ctx.strokeStyle = "rgba(105,255,125,0.8)";
    ctx.lineWidth = 1.4;
    ctx.shadowBlur = 8;
    ctx.stroke();

    for (let i = 0; i < 95; i++) {
      const a = (i / 95) * TAU + orbitAngle;
      const x = Math.cos(a) * 106;
      const y = 142 + Math.sin(a) * 65;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 0.25);

      glow(x, y, 0.5 + pulse * 0.65, "rgba(135,255,150,0.9)", 4);
    }

    ctx.restore();

    // ==========================================
    // 4. CALYX - FLOWER BASE
    // ==========================================

    ctx.save();

    for (let i = 0; i < 7; i++) {
      const a = (i * TAU) / 7;

      ctx.save();
      ctx.rotate(a);

      const leafPath = new Path2D();
      leafPath.moveTo(0, 5);
      leafPath.quadraticCurveTo(16, 22, 5, 58);
      leafPath.quadraticCurveTo(-6, 30, 0, 5);

      const g = ctx.createLinearGradient(0, 5, 0, 58);
      g.addColorStop(0, "#a0ff86");
      g.addColorStop(0.5, "#24b84c");
      g.addColorStop(1, "#075326");

      ctx.fillStyle = g;
      ctx.fill(leafPath);

      ctx.strokeStyle = "rgba(130,255,150,0.65)";
      ctx.lineWidth = 0.9;
      ctx.stroke(leafPath);

      ctx.restore();
    }

    ctx.restore();

    // ==========================================
    // 5. PARTICLE PETAL ENGINE
    // ==========================================

    function drawParticlePetal(angle, distance, w, h, layer, id, scale) {
      ctx.save();

      ctx.rotate(angle);
      ctx.translate(0, -distance);
      ctx.scale(scale, scale);

      const path = new Path2D();

      path.moveTo(0, h * 0.56);
      path.bezierCurveTo(-w * 0.62, h * 0.5, -w * 1.05, -h * 0.12, -w * 0.76, -h * 0.61);
      path.bezierCurveTo(-w * 0.54, -h * 1.04, -w * 0.15, -h * 1.12, w * 0.06, -h * 0.94);
      path.bezierCurveTo(w * 0.48, -h * 1.13, w * 1.05, -h * 0.54, w * 0.76, -h * 0.08);
      path.bezierCurveTo(w * 0.56, h * 0.38, w * 0.23, h * 0.55, 0, h * 0.56);
      path.closePath();

      const colors = [
        ["#38000d", "#720018", "#a10028"],
        ["#510011", "#92001f", "#c00032"],
        ["#640014", "#ad002d", "#df1945"],
        ["#750018", "#bd1239", "#f02b50"],
        ["#8a001e", "#d01842", "#ff4266"],
        ["#a50029", "#e5244b", "#ff6680"],
        ["#bd1438", "#f53b5d", "#ff8797"]
      ];

      const color = colors[Math.min(layer, 6)];

      const gradient = ctx.createLinearGradient(-w, -h, w, h * 0.65);
      gradient.addColorStop(0, color[2]);
      gradient.addColorStop(0.3, color[1]);
      gradient.addColorStop(0.72, color[0]);
      gradient.addColorStop(1, "#1d0009");

      ctx.shadowColor = "rgba(255,15,65,0.35)";
      ctx.shadowBlur = 8 + layer;

      ctx.fillStyle = gradient;
      ctx.fill(path);

      ctx.shadowBlur = 0;

      const shade = ctx.createLinearGradient(0, -h, 0, h);
      shade.addColorStop(0, "rgba(255,95,120,0.12)");
      shade.addColorStop(0.5, "rgba(40,0,12,0.02)");
      shade.addColorStop(1, "rgba(12,0,5,0.42)");

      ctx.fillStyle = shade;
      ctx.fill(path);

      ctx.save();
      ctx.clip(path);

      const spacing = 5.2;

      for (let iy = -Math.ceil(h / spacing); iy <= Math.ceil(h / spacing); iy++) {
        for (let ix = -Math.ceil(w / spacing); ix <= Math.ceil(w / spacing); ix++) {
          const px = ix * spacing + (iy % 2) * 2.1;
          const py = iy * spacing;

          const noise = rand(id * 5000 + ix * 91 + iy * 137);
          const pulse = 0.55 + 0.45 * Math.sin(t * 1.5 + id * 0.4 + ix * 0.3 + iy * 0.21);
          const size = 0.55 + noise * 0.65;
          const edgeFactor = clamp(1 - Math.abs(px) / (w * 1.15));
          const alpha = 0.22 + pulse * 0.35 + edgeFactor * 0.15;

          if (noise > 0.12) {
            glow(
              px,
              py,
              size,
              `rgba(255,${Math.floor(35 + pulse * 90)},${Math.floor(65 + pulse * 80)},${alpha})`,
              1.8 + pulse * 1.7
            );
          }
        }
      }

      ctx.restore();

      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(0, h * 0.38);
        ctx.quadraticCurveTo(i * w * 0.28, -h * 0.15, i * w * 0.22, -h * 0.76);

        ctx.strokeStyle = "rgba(255,130,150,0.12)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(-w * 0.76, -h * 0.61);
      ctx.bezierCurveTo(-w * 0.54, -h * 1.04, -w * 0.15, -h * 1.12, w * 0.06, -h * 0.94);
      ctx.bezierCurveTo(w * 0.48, -h * 1.13, w * 1.05, -h * 0.54, w * 0.76, -h * 0.08);

      ctx.strokeStyle = "rgba(255,115,145,0.35)";
      ctx.lineWidth = 1.1;
      ctx.shadowColor = "#ff174b";
      ctx.shadowBlur = 6;
      ctx.stroke();

      ctx.restore();
    }

    // ==========================================
    // 6. OUTER PETAL LAYERS
    // ==========================================

    const layers = [
      { count: 9, radius: 68, width: 56, height: 75, start: 0.34, end: 0.96, phase: 0.15 },
      { count: 8, radius: 49, width: 49, height: 68, start: 0.24, end: 0.83, phase: 0.5 },
      { count: 7, radius: 33, width: 41, height: 58, start: 0.14, end: 0.68, phase: 0.2 },
      { count: 6, radius: 22, width: 34, height: 48, start: 0.06, end: 0.52, phase: 0.7 },
      { count: 6, radius: 14, width: 28, height: 39, start: 0.02, end: 0.39, phase: 0.3 }
    ];

    for (let layer = 0; layer < layers.length; layer++) {
      const L = layers[layer];
      const reveal = smooth(L.start, L.end, p);

      for (let i = 0; i < L.count; i++) {
        const angle = (i * TAU) / L.count + L.phase;
        const distance = L.radius * mix(0.12, 1, reveal);
        const scale = mix(0.48, 1, reveal);

        drawParticlePetal(angle, distance, L.width, L.height, layer, 100 + layer * 20 + i, scale);
      }
    }

    // ==========================================
    // 7. INNER CURLING PETALS
    // ==========================================

    const innerReveal = smooth(0, 0.45, p);

    for (let layer = 0; layer < 7; layer++) {
      const angle = layer * 0.91 + 0.3;
      const radius = 3 + layer * 2.5;

      ctx.save();
      ctx.rotate(angle);
      ctx.translate(radius, -radius * 0.3);
      ctx.rotate(-0.55 + layer * 0.08);

      const size = 17 - layer * 0.9;

      const g = ctx.createLinearGradient(-size, -size, size, size);
      g.addColorStop(0, "#ff8397");
      g.addColorStop(0.25, "#f32c55");
      g.addColorStop(0.65, "#a60029");
      g.addColorStop(1, "#30000b");

      ctx.scale(innerReveal, innerReveal);

      const spiral = new Path2D();
      spiral.moveTo(0, size);
      spiral.bezierCurveTo(-size * 1.4, size * 0.4, -size * 1.25, -size * 0.9, -size * 0.3, -size);
      spiral.bezierCurveTo(size * 0.8, -size * 1.3, size * 1.25, -size * 0.2, size * 0.55, size * 0.45);
      spiral.bezierCurveTo(size * 0.2, size * 0.9, -size * 0.1, size * 0.8, 0, size);
      spiral.closePath();

      ctx.fillStyle = g;
      ctx.shadowColor = "#ff164b";
      ctx.shadowBlur = 7;
      ctx.fill(spiral);

      ctx.strokeStyle = "rgba(255,130,150,0.45)";
      ctx.lineWidth = 1;
      ctx.stroke(spiral);

      ctx.save();
      ctx.clip(spiral);

      for (let i = 0; i < 42; i++) {
        const a = i * 2.399963;
        const r = Math.sqrt(i / 42) * size;
        glow(Math.cos(a) * r, Math.sin(a) * r, 0.7, "rgba(255,115,145,0.8)", 2.5);
      }

      ctx.restore();
      ctx.restore();
    }

    // ==========================================
    // 8. DEEP CENTRAL SPIRAL
    // ==========================================

    ctx.save();

    const coreScale = smooth(0, 0.3, p);
    ctx.scale(coreScale, coreScale);

    const coreGradient = ctx.createRadialGradient(-3, -5, 1, 0, 0, 21);
    coreGradient.addColorStop(0, "#170006");
    coreGradient.addColorStop(0.35, "#460010");
    coreGradient.addColorStop(0.7, "#9b0025");
    coreGradient.addColorStop(1, "#ed3458");

    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, TAU);
    ctx.fillStyle = coreGradient;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 110; i++) {
      const a = i * 0.105;
      const r = 0.3 + i * 0.115;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * 0.84;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "#ff6684";
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.shadowColor = "#ff174b";
    ctx.shadowBlur = 8;
    ctx.stroke();

    ctx.restore();

    // ==========================================
    // 9. GREEN FLOWER BASE HIGHLIGHT
    // ==========================================

    ctx.save();

    for (let i = 0; i < 32; i++) {
      const u = i / 32;
      const x = Math.cos(u * PI) * 22;
      const y = 16 + u * 28;
      glow(x, y, 0.7, "rgba(125,255,130,0.75)", 4);
    }

    ctx.restore();

    // ==========================================
    // 10. FLOATING RED PARTICLES
    // ==========================================

    for (let i = 0; i < 32; i++) {
      const a = i * 2.399963 + t * 0.035;
      const radius = 95 + rand(i + 3000) * 60;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius * 0.78;
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.8 + i);

      glow(x, y, 0.45 + pulse * 0.65, `rgba(255,80,115,${0.2 + pulse * 0.4})`, 4);
    }

    // ==========================================
    // 11. FINAL RED AND GREEN AMBIENT GLOW
    // ==========================================

    ctx.save();

    const redGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 115);
    redGlow.addColorStop(0, "rgba(255,0,55,0.055)");
    redGlow.addColorStop(0.55, "rgba(170,0,35,0.025)");
    redGlow.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = redGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 115, 0, TAU);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  window.drawRoseBloom = drawRoseBloom;

  function pickRandomMessage() {
    const pool = [];
    if (Array.isArray(window.loveMessages)) pool.push(...window.loveMessages);
    if (Array.isArray(window.randomMessages)) pool.push(...window.randomMessages);
    if (Array.isArray(window.nigarMessages)) pool.push(...window.nigarMessages);
    const list = pool.length ? pool : RANDOM_LOVE_MESSAGES;
    return list[Math.floor(Math.random() * list.length)];
  }

  function hideLocksOnly() {
    const selectors = [
      "#lockScreen", "#passwordLock", "#gateOverlay", ".lock-screen", ".password-gate", ".pin-lock"
    ];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.remove("is-open", "active", "show");
        el.style.display = "none";
      });
    });
  }

  function typeText(el, text, speed = 38, onDone) {
    if (!el) return;
    el.textContent = "";
    let i = 0;
    const timer = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        if (typeof onDone === "function") onDone();
      }
    }, speed);
  }

  function openWelcomeOnce() {
    if (welcomeShownOnce) return;
    welcomeShownOnce = true;

    const chosenMsg = pickRandomMessage();
    window.__selectedRoseMessage = chosenMsg;

    const existingWelcome = document.querySelector(
      "#welcomeModal, #welcomeOverlay, #welcomePopup, .welcome-modal, .welcome-popup"
    );

    if (existingWelcome) {
      existingWelcome.style.display = "flex";
      existingWelcome.classList.add("is-open", "active", "show");
      const target = existingWelcome.querySelector("[data-random-message], .random-message, p");
      if (target) {
        typeText(target, "أهلاً بيكي يا نوجا.. " + chosenMsg, 35);
      }
      return;
    }

    const card = document.createElement("div");
    card.id = "nogaWelcomeCard";
    card.style.cssText =
      "position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(9,5,18,0.92);backdrop-filter:blur(6px);";

    card.innerHTML = `
      <div style="max-width:420px;width:100%;padding:26px 22px;border-radius:22px;background:#190914;border:1px solid rgba(255,120,150,0.45);color:#fff2f6;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.6);">
        <div id="nogaWelcomeTitle" style="font-size:20px;font-weight:700;margin-bottom:12px;color:#ff9bb0;"></div>
        <div id="nogaWelcomeQuote" style="font-size:15px;line-height:1.8;min-height:64px;color:#ffe6ec;"></div>
        <button id="nogaWelcomeEnter" type="button" style="margin-top:18px;padding:10px 24px;border-radius:999px;border:1px solid rgba(255,120,150,0.7);background:#3a0c1d;color:#fff;font-size:14px;cursor:pointer;">
          دخول الموقع ✨
        </button>
      </div>
    `;

    document.body.appendChild(card);

    const titleEl = card.querySelector("#nogaWelcomeTitle");
    const quoteEl = card.querySelector("#nogaWelcomeQuote");
    const enterBtn = card.querySelector("#nogaWelcomeEnter");

    typeText(titleEl, "نورتي دنيتي يا نوجا ♥", 45, () => {
      typeText(quoteEl, chosenMsg, 32);
    });

    enterBtn.onclick = () => {
      card.remove();
    };
  }

  function ensureRoseOverlay() {
    let overlay = document.getElementById("roseBloomOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "roseBloomOverlay";
      overlay.style.cssText =
        "position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:#090512;overflow:hidden;";
      document.body.appendChild(overlay);
    }

    let canvas = document.getElementById("roseBloomCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "roseBloomCanvas";
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
      overlay.appendChild(canvas);
    }

    let continueBtn = document.getElementById("roseContinueBtn");
    if (!continueBtn) {
      continueBtn = document.createElement("button");
      continueBtn.id = "roseContinueBtn";
      continueBtn.type = "button";
      continueBtn.textContent = "كمّلي يا نوجا ♥";
      continueBtn.style.cssText =
        "position:absolute;bottom:34px;left:50%;transform:translateX(-50%);z-index:30;padding:12px 28px;border-radius:999px;border:1px solid rgba(255,130,160,0.8);background:rgba(58,10,28,0.9);color:#fff2f6;font-size:15px;opacity:0;pointer-events:none;transition:opacity 0.4s ease;cursor:pointer;";
      overlay.appendChild(continueBtn);
    }

    return { overlay, canvas, continueBtn };
  }

  function closeRoseAndGoWelcome() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    const overlay = document.getElementById("roseBloomOverlay");
    if (overlay) {
      overlay.classList.remove("is-open");
      overlay.style.display = "none";
    }
    openWelcomeOnce();
  }

  function startRoseScene(canvas, overlay, continueBtn) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || window.innerWidth || 360;
    const h = canvas.clientHeight || window.innerHeight || 640;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");

    const t0 = performance.now();
    let btnShown = false;

    continueBtn.onclick = (e) => {
      e.preventDefault();
      closeRoseAndGoWelcome();
    };

    function frame(now) {
      const elapsed = now - t0;
      const progress = Math.min(1, elapsed / 2400);

      if (!btnShown && elapsed >= 1500) {
        btnShown = true;
        continueBtn.style.opacity = "1";
        continueBtn.style.pointerEvents = "auto";
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      bg.addColorStop(0, "#260816");
      bg.addColorStop(0.6, "#100617");
      bg.addColorStop(1, "#06030b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (typeof window.drawRoseBloom === "function") {
        window.drawRoseBloom(ctx, w * 0.5, h * 0.34, progress, elapsed);
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  window.triggerRoseBloomCeremony = function () {
    if (bloomStarted) return;
    bloomStarted = true;
    hideLocksOnly();

    const { overlay, canvas, continueBtn } = ensureRoseOverlay();
    continueBtn.style.opacity = "0";
    continueBtn.style.pointerEvents = "none";
    overlay.style.display = "flex";
    requestAnimationFrame(() => overlay.classList.add("is-open"));
    startRoseScene(canvas, overlay, continueBtn);
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const label = (btn.textContent || "").trim();
    if (label.includes("أفتحي مفاجأتك") || label.includes("افتحي مفاجأتك")) {
      const digits = Array.from(document.querySelectorAll("input, [data-pin], .pin-display"))
        .map((el) => (el.value || el.textContent || "").replace(/\D/g, ""))
        .join("");
      if (digits.includes(SECRET_CODE)) {
        setTimeout(() => window.triggerRoseBloomCeremony(), 120);
      }
    }
  });
})();
