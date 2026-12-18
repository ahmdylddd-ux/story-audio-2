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
const VAULT_MESSAGES_PATH = "ahmed_nigar_messages";
const VAULT_SESSION_KEY = "ahmed_nigar_vault_session_v1";
const VAULT_OWNER_KEY = "ahmed_nigar_vault_owner_v1";
const VAULT_OWNER_RESET_MIGRATION_KEY = "ahmed_nigar_owner_reset_v3_done";
const LOCAL_NIGAR_FP_CACHE_KEY = "ahmed_nigar_known_nigar_fp_cache_v1";
const LOCAL_LAST_VISIT_CACHE_KEY = "ahmed_nigar_last_visit_cache_v1";
const LOCAL_TIME_SCALE_KEY = "ahmed_nigar_vault_time_scale_v1";
const LOCAL_MAX_CAP_KEY = "ahmed_nigar_vault_max_cap_v1";

// طبقة التتبع المتقدمة المنفصلة
const TRACKING_EVENTS_DB_PATH = "ahmed_nigar_tracking_events";
const TRACKING_QUEUE_STORAGE_KEY = "ahmed_nigar_tracking_queue_v1";
const TRACKING_SEEN_IDS_STORAGE_KEY = "ahmed_nigar_tracking_seen_ids_v1";
const TRACKING_MAX_QUEUE_SIZE = 250;
const TRACKING_FLUSH_INTERVAL_MS = 8000;

// ضبط الوقت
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
let vaultTabMode = "nigar"; // "nigar" | "strangers" | "all"
let hideUnassignedInVault = true;
let onlyShowNigarInVault = true;
let vaultTimeScale = loadVaultTimeScale();
let vaultMaxSecCap = loadVaultMaxSecCap();
let lastHourlyOwnerCleanupAtMs = 0;
let lastMidnightResetCheckMs = 0;
let lastMidnightDaySeen = "";
let midnightResetInProgress = false;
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

let trackingFlushing = false;
let trackingErrorsCount = 0;
let trackingSectionTimeSec = {
  lock: 0,
  welcome: 0,
  story: 0,
  gifts: 0,
  messages: 0
};
let trackingSectionMaxScroll = {
  lock: 0,
  welcome: 0,
  story: 0,
  gifts: 0,
  messages: 0
};
let trackingLastScrollBucketReported = -1;
let trackingSeenEventIdsSet = loadTrackingSeenEventIds();
let trackingErrorWatchersInstalled = false;

function getCairoDayKey(dateObj = new Date()) {
  const p = getCairoParts(dateObj);
  return `${p.year}-${padZero(p.month)}-${padZero(p.day)}`;
}

// تصفير يومي الساعة 12:00 منتصف الليل بتوقيت القاهرة للزحمة (النشاط + الأحداث + الرسائل)
// مع الحفاظ الكامل على قائمة أجهزة نوجا المعروفة
function checkAndRunMidnightCairoReset(forceNow = false) {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);

    const nowMs = Date.now();
    const cairoNow = getCairoParts(new Date(nowMs));
    const todayKey = `${cairoNow.year}-${padZero(cairoNow.month)}-${padZero(cairoNow.day)}`;

    const crossedMidnightInSession = Boolean(lastMidnightDaySeen && lastMidnightDaySeen !== todayKey);
    lastMidnightDaySeen = todayKey;

    if (!forceNow && !crossedMidnightInSession && nowMs - lastMidnightResetCheckMs < 25000) return;
    if (midnightResetInProgress) return;

    lastMidnightResetCheckMs = nowMs;
    const db = firebase.database();
    const metaRef = db.ref(VAULT_META_PATH);

    metaRef
      .once("value")
      .then((snap) => {
        const meta = snap.val() || {};
        const lastResetDayKey = meta.lastResetDayKey || "";
        const shouldReset = forceNow || crossedMidnightInSession || (lastResetDayKey && lastResetDayKey !== todayKey);

        if (shouldReset) {
          midnightResetInProgress = true;
          const resetLabel = formatCairoTimestamp(new Date(nowMs));
          try {
            localStorage.removeItem(TRACKING_QUEUE_STORAGE_KEY);
            localStorage.removeItem(LOCAL_CACHE_KEY);
          } catch (_) {}

          Promise.all([
            db.ref(VAULT_DB_PATH).remove(),
            db.ref(TRACKING_EVENTS_DB_PATH).remove(),
            db.ref(VAULT_MESSAGES_PATH).remove(),
            metaRef.update({
              lastResetDayKey: todayKey,
              lastResetAt: nowMs,
              lastResetLabel: resetLabel,
              lastWeeklyResetAt: nowMs,
              lastWeeklyResetLabel: resetLabel
            })
          ])
            .then(() => {
              renderPermanentMessages([]);
              // إعادة تسجيل الجلسة الحالية بعد التصفير اليومي
              sessionStartedAtMs = nowMs;
              sessionStartedLabelStr = resetLabel;
              onlineSinceAtMs = nowMs;
              onlineSinceLabelStr = resetLabel;
              lastHeartbeatTickMs = nowMs;
              sessionTotalActiveSec = 0;
              welcomeReadSec = 0;
              storyStaySec = 0;
              musicTotalListenedSec = 0;
              currentTrackListenedSec = 0;
              sessionSkipCount = 0;
              sessionMusicInteractionsCount = 0;
              sessionGiftsOpenedCount = 0;
              sessionMessagesSentCount = 0;
              sessionSeekCount = 0;
              sessionMuteToggleCount = 0;
              sessionWrongLockAttempts = 0;
              sessionUnlockCount = 0;
              sessionStoryOpenCount = 0;
              sessionCompletedTracksCount = 0;
              sessionMaxScrollPercent = 0;
              sessionNigarDraftMaxChars = 0;
              sessionGiftsOpenedLabels = [];
              trackListenSecondsMap = {};
              trackSwitchesList = [];
              logVaultStep("heartbeat_sync", "بداية يوم جديد بعد التصفير 12:00 ص", true, false);
            })
            .catch(() => {})
            .finally(() => {
              midnightResetInProgress = false;
            });
        } else if (!lastResetDayKey) {
          metaRef
            .update({
              lastResetDayKey: todayKey,
              lastResetAt: nowMs,
              lastResetLabel: formatCairoTimestamp(new Date(nowMs))
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        midnightResetInProgress = false;
      });
  } catch (_) {
    midnightResetInProgress = false;
  }
}

function loadTrackingSeenEventIds() {
  try {
    const raw = sessionStorage.getItem(TRACKING_SEEN_IDS_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.slice(-400) : []);
  } catch (_) {
    return new Set();
  }
}

function persistTrackingSeenEventIds() {
  try {
    const arr = Array.from(trackingSeenEventIdsSet).slice(-400);
    sessionStorage.setItem(TRACKING_SEEN_IDS_STORAGE_KEY, JSON.stringify(arr));
  } catch (_) {}
}

function loadTrackingQueue() {
  try {
    const raw = localStorage.getItem(TRACKING_QUEUE_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function saveTrackingQueue(arr) {
  try {
    const bounded = Array.isArray(arr) ? arr.slice(-TRACKING_MAX_QUEUE_SIZE) : [];
    localStorage.setItem(TRACKING_QUEUE_STORAGE_KEY, JSON.stringify(bounded));
  } catch (_) {}
}

function getActiveSiteSectionName() {
  try {
    const lockEl = document.getElementById("birthdayLockScreen");
    if (lockEl) {
      const st = window.getComputedStyle(lockEl);
      if (st.display !== "none" && st.visibility !== "hidden" && parseFloat(st.opacity || "1") > 0.1) {
        return "lock";
      }
    }
    const welcomeEl = document.getElementById("welcomeNoteScreen");
    if (welcomeEl) {
      const st = window.getComputedStyle(welcomeEl);
      if (st.display !== "none" && st.visibility !== "hidden" && parseFloat(st.opacity || "1") > 0.1) {
        return "welcome";
      }
    }
    const msgInput = document.getElementById("nigarMessageInput") || document.getElementById("ahmedMessageInput");
    if (msgInput && document.activeElement === msgInput) {
      return "messages";
    }
    const giftMsg = document.getElementById("birthdayGiftMessage");
    if (giftMsg && window.getComputedStyle(giftMsg).display !== "none") {
      const rect = giftMsg.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) return "gifts";
    }
    return "story";
  } catch (_) {
    return "story";
  }
}

function updateSectionScrollPercentages() {
  try {
    const welcomeEl = document.getElementById("welcomeNoteScreen");
    if (welcomeEl && welcomeEl.scrollHeight > welcomeEl.clientHeight) {
      const wPct = Math.min(
        100,
        Math.round(((welcomeEl.scrollTop + welcomeEl.clientHeight) / welcomeEl.scrollHeight) * 100)
      );
      if (wPct > trackingSectionMaxScroll.welcome) trackingSectionMaxScroll.welcome = wPct;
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
      const pct = Math.min(100, Math.round(((scrollTop + clientHeight) / scrollHeight) * 100));
      const sec = getActiveSiteSectionName();
      if (pct > (trackingSectionMaxScroll[sec] || 0)) {
        trackingSectionMaxScroll[sec] = pct;
      }
      if (storyUnlockedByReading && pct > trackingSectionMaxScroll.story) {
        trackingSectionMaxScroll.story = pct;
      }
    }
  } catch (_) {}
}

function recordTrackingEvent(eventType, details = {}, dedupeKey = "") {
  try {
    if (midnightResetInProgress) return;
    const nowMs = Date.now();
    const sid = getVaultSessionId();
    const deviceMeta = collectDetailedDeviceFingerprint();
    const cleanType = String(eventType || "unknown").replace(/[.#$/[\]]/g, "_");
    const eventId =
      dedupeKey ||
      `${sid}_${cleanType}_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;

    if (trackingSeenEventIdsSet.has(eventId)) return;
    trackingSeenEventIdsSet.add(eventId);
    persistTrackingSeenEventIds();

    const activeSection = getActiveSiteSectionName();
    updateSectionScrollPercentages();

    const eventRecord = {
      eventId,
      sessionId: sid,
      eventType: cleanType,
      section: activeSection,
      isOwnerDevice: Boolean(isOwnerDeviceSaved()),
      isIdentifiedNigar: Boolean(isCurrentDeviceKnownNigar(deviceMeta)),
      fingerprintKey: deviceMeta.fingerprintKey || "",
      deviceSummary: deviceMeta.summary || "",
      at: nowMs,
      timeLabel: formatCairoTimestamp(new Date(nowMs)),
      scrollPercent: Math.round(sessionMaxScrollPercent || 0),
      sectionScrollMap: { ...trackingSectionMaxScroll },
      sectionTimeMap: {
        lock: Math.round(trackingSectionTimeSec.lock || 0),
        welcome: Math.round(trackingSectionTimeSec.welcome || 0),
        story: Math.round(trackingSectionTimeSec.story || 0),
        gifts: Math.round(trackingSectionTimeSec.gifts || 0),
        messages: Math.round(trackingSectionTimeSec.messages || 0)
      },
      trackIndex: (currentTrackIndex || 0) + 1,
      trackTitle:
        (STORY_PLAYLIST && STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) ||
        lastListenedTrackTitle ||
        "",
      details: details && typeof details === "object" ? details : { value: String(details || "") }
    };

    const queue = loadTrackingQueue();
    queue.push(eventRecord);
    saveTrackingQueue(queue);
    flushTrackingQueue();
  } catch (_) {}
}

function flushTrackingQueue() {
  if (trackingFlushing || midnightResetInProgress) return;
  try {
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);

    const queue = loadTrackingQueue();
    if (!queue.length) return;

    trackingFlushing = true;
    const db = firebase.database();
    const batch = queue.slice(0, 25);
    const remaining = queue.slice(25);

    const writes = batch.map((ev) => {
      const safeKey = String(ev.eventId || Date.now()).replace(/[.#$/[\]]/g, "_");
      return db.ref(`${TRACKING_EVENTS_DB_PATH}/${ev.sessionId || "unknown"}/${safeKey}`).set(ev);
    });

    Promise.all(writes)
      .then(() => {
        saveTrackingQueue(remaining);
      })
      .catch(() => {})
      .finally(() => {
        trackingFlushing = false;
      });
  } catch (_) {
    trackingFlushing = false;
  }
}

function installTrackingErrorWatchers() {
  if (trackingErrorWatchersInstalled) return;
  trackingErrorWatchersInstalled = true;

  try {
    window.addEventListener("error", (ev) => {
      trackingErrorsCount += 1;
      recordTrackingEvent(
        "runtime_error",
        {
          message: String((ev && ev.message) || ""),
          filename: String((ev && ev.filename) || ""),
          lineno: Number((ev && ev.lineno) || 0),
          colno: Number((ev && ev.colno) || 0)
        },
        `err_${getVaultSessionId()}_${trackingErrorsCount}_${String((ev && ev.message) || "").slice(0, 24)}`
      );
    });

    window.addEventListener("unhandledrejection", (ev) => {
      trackingErrorsCount += 1;
      const reason = ev && ev.reason;
      const msg =
        typeof reason === "string"
          ? reason
          : (reason && (reason.message || String(reason))) || "unhandled_rejection";
      recordTrackingEvent(
        "promise_rejection",
        { message: msg.slice(0, 240) },
        `rej_${getVaultSessionId()}_${trackingErrorsCount}_${msg.slice(0, 24)}`
      );
    });
  } catch (_) {}
}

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

function runOneTimeOwnerResetMigration() {
  try {
    if (localStorage.getItem(VAULT_OWNER_RESET_MIGRATION_KEY) === "1") return;
    localStorage.setItem(VAULT_OWNER_RESET_MIGRATION_KEY, "1");

    const wasOwnerLocal = localStorage.getItem(VAULT_OWNER_KEY) === "1";
    localStorage.removeItem(VAULT_OWNER_KEY);

    const meta = collectDetailedDeviceFingerprint();
    if (
      wasOwnerLocal &&
      meta.fingerprintKey &&
      typeof firebase !== "undefined" &&
      FIREBASE_CONFIG.databaseURL
    ) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${meta.fingerprintKey}`).remove().catch(() => {});
    }
  } catch (_) {}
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
    const meta = collectDetailedDeviceFingerprint();
    const fp = meta.fingerprintKey || "";

    if (val && fp && knownNigarFingerprintsMap && knownNigarFingerprintsMap[fp]) {
      localStorage.setItem(VAULT_OWNER_KEY, "0");
      return;
    }

    localStorage.setItem(VAULT_OWNER_KEY, val ? "1" : "0");
    if (fp) {
      if (val) {
        knownOwnerFingerprintsMap[fp] = { markedAt: Date.now(), summary: meta.summary };
        delete knownNigarFingerprintsMap[fp];
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
      } else {
        delete knownOwnerFingerprintsMap[fp];
      }
    }
    if (fp && typeof firebase !== "undefined" && FIREBASE_CONFIG.databaseURL) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const db = firebase.database();
      const ownerRef = db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${fp}`);
      const nigarRef = db.ref(`${VAULT_NIGAR_DEVICES_PATH}/${fp}`);
      if (val) {
        ownerRef.set({ markedAt: Date.now(), summary: meta.summary }).catch(() => {});
        nigarRef.remove().catch(() => {});
      } else {
        ownerRef.remove().catch(() => {});
      }
    }
  } catch (_) {}
}

function pinDeviceAsNigar(fingerprintKey, summaryText, sourceLabel = "persistent_nigar", extraInfo = {}) {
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

    const currentMeta = collectDetailedDeviceFingerprint();
    if (currentMeta.fingerprintKey === fingerprintKey) {
      try {
        localStorage.setItem(VAULT_OWNER_KEY, "0");
      } catch (_) {}
    }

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
  if (!fp) return false;
  if (knownNigarFingerprintsMap && knownNigarFingerprintsMap[fp]) return true;
  if (isOwnerDeviceSaved()) return false;
  return Boolean(knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]);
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

// مزامنة دائمة لأجهزة نوجا المعروفة حتى بعد التصفير
function syncKnownDevicesOnce() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();

    Promise.all([
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value"),
      db.ref(VAULT_DB_PATH).once("value")
    ])
      .then(([nigarSnap, ownerSnap, actSnap]) => {
        const remoteNigar = nigarSnap.val() || {};
        knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };

        const actVal = actSnap.val() || {};
        Object.values(actVal).forEach((row) => {
          if (!row || typeof row !== "object") return;
          const fp = row.fingerprintKey || buildDeviceFingerprintKey(row.deviceMeta || {});
          const isKnownNigarRow = Boolean(row.isIdentifiedNigar) || Boolean(row.identifiedAsNigar);
          if (fp && isKnownNigarRow && !knownNigarFingerprintsMap[fp]) {
            knownNigarFingerprintsMap[fp] = {
              pinnedAt: Number(row.identifiedByMessageAt || row.lastSeenAt || Date.now()),
              firstIdentifiedLabel:
                row.identifiedByMessageLabel ||
                row.lastSeenLabel ||
                formatCairoTimestamp(new Date()),
              firstMessagePreview: row.lastNigarMessagePreview || "",
              label: "نوجا",
              source: "historical_sync",
              summary: row.deviceInfo || (row.deviceMeta && row.deviceMeta.summary) || ""
            };
          }
        });

        saveLocalNigarFpCache(knownNigarFingerprintsMap);

        const remoteOwners = ownerSnap.val() || {};
        const cleanedOwners = {};
        Object.entries(remoteOwners).forEach(([fp, val]) => {
          if (!knownNigarFingerprintsMap[fp]) cleanedOwners[fp] = val;
        });
        knownOwnerFingerprintsMap = cleanedOwners;

        const currentMeta = collectDetailedDeviceFingerprint();
        if (currentMeta.fingerprintKey && knownNigarFingerprintsMap[currentMeta.fingerprintKey]) {
          try {
            localStorage.setItem(VAULT_OWNER_KEY, "0");
          } catch (_) {}
          // إعادة تثبيت البصمة في Firebase لو كانت ناقصة بعد أي تنظيف
          if (!remoteNigar[currentMeta.fingerprintKey]) {
            pinDeviceAsNigar(
              currentMeta.fingerprintKey,
              currentMeta.summary,
              "persisted_cache_restore",
              knownNigarFingerprintsMap[currentMeta.fingerprintKey]
            );
          }
          logVaultStep("heartbeat_sync", "تعرّف دائم على جهاز نوجا المعروف", false, false);
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function autoIdentifyCurrentSenderAsNigarIfNotOwner(messagePreview = "") {
  try {
    const meta = collectDetailedDeviceFingerprint();
    const fp = meta.fingerprintKey;
    if (!fp) return;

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
          isOwnerDevice: false,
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
  recordTrackingEvent("track_switch", entry);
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
      if (pct > trackingSectionMaxScroll.welcome) trackingSectionMaxScroll.welcome = pct;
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
      const activeSec = getActiveSiteSectionName();
      if (docPct > (trackingSectionMaxScroll[activeSec] || 0)) {
        trackingSectionMaxScroll[activeSec] = docPct;
      }
      if (storyUnlockedByReading && docPct > trackingSectionMaxScroll.story) {
        trackingSectionMaxScroll.story = docPct;
      }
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

    const activeSecName = getActiveSiteSectionName();
    if (Object.prototype.hasOwnProperty.call(trackingSectionTimeSec, activeSecName)) {
      trackingSectionTimeSec[activeSecName] += dtSec;
    }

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
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value"),
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value")
    ])
      .then(([actSnap, ownerSnap, nigarSnap]) => {
        const actVal = actSnap.val() || {};
        const remoteOwners = ownerSnap.val() || {};
        const remoteNigar = nigarSnap.val() || {};
        knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };
        knownOwnerFingerprintsMap = remoteOwners;

        const currentSid = getVaultSessionId();
        const removePromises = [];

        Object.entries(actVal).forEach(([sidKey, item]) => {
          if (!item || typeof item !== "object") return;
          const fp = item.fingerprintKey || buildDeviceFingerprintKey(item.deviceMeta || {});
          const isKnownNigar =
            Boolean(fp && knownNigarFingerprintsMap[fp]) ||
            Boolean(item.isIdentifiedNigar) ||
            Boolean(item.identifiedAsNigar);
          if (isKnownNigar) return;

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
            .update({
              lastWeeklyResetAt: nowMs,
              lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs))
            })
            .catch(() => {});
          return;
        }

        if (nowMs - lastResetAt >= SEVEN_DAYS_MS) {
          Promise.all([
            db.ref(VAULT_DB_PATH).remove(),
            db.ref(TRACKING_EVENTS_DB_PATH).remove(),
            db.ref(VAULT_MESSAGES_PATH).remove()
          ])
            .then(() => {
              metaRef
                .update({
                  lastWeeklyResetAt: nowMs,
                  lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs)),
                  lastResetDayKey: getCairoDayKey(new Date(nowMs)),
                  lastResetAt: nowMs,
                  lastResetLabel: formatCairoTimestamp(new Date(nowMs)),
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

// تصفير فوري للزحمة فقط (النشاط + الأحداث + الرسائل) مع إبقاء أجهزة نوجا المعروفة
function resetVaultNowManual() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    const nowMs = Date.now();
    const label = formatCairoTimestamp(new Date(nowMs));
    try {
      localStorage.removeItem(TRACKING_QUEUE_STORAGE_KEY);
      localStorage.removeItem(LOCAL_CACHE_KEY);
    } catch (_) {}

    Promise.all([
      db.ref(VAULT_DB_PATH).remove(),
      db.ref(TRACKING_EVENTS_DB_PATH).remove(),
      db.ref(VAULT_MESSAGES_PATH).remove(),
      db.ref(VAULT_META_PATH).update({
        lastWeeklyResetAt: nowMs,
        lastWeeklyResetLabel: label,
        lastResetDayKey: getCairoDayKey(new Date(nowMs)),
        lastResetAt: nowMs,
        lastResetLabel: label,
        manualResetAt: nowMs
      })
    ])
      .then(() => {
        renderPermanentMessages([]);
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
    if (midnightResetInProgress) return;
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    const db = firebase.database();
    const sid = getVaultSessionId();
    const nowMs = Date.now();
    flushActiveDurations(nowMs);

    const timeLabel = formatCairoTimestamp(new Date(nowMs));
    const dayKey = getCairoDayKey(new Date(nowMs));
    const deviceMeta = collectDetailedDeviceFingerprint();
    const prevVisitStr = registerVisitAndGetPrevious(deviceMeta, nowMs, sid);
    const knownNigar = isCurrentDeviceKnownNigar(deviceMeta);
    const ownerFlag = knownNigar ? false : isOwnerDeviceSaved();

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
      dayKey,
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
      payload.isOwnerDevice = false;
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

    if (stepName === "unlocked_lock") payload.unlockedLabel = timeLabel;
    else if (stepName === "reading_started") { payload.readingStarted = true; payload.readingStartedLabel = timeLabel; }
    else if (stepName === "reading_finished") { payload.readingFinished = true; payload.readingFinishedLabel = timeLabel; }
    else if (stepName === "skipped_welcome") { payload.skippedWelcome = true; payload.skippedWelcomeLabel = timeLabel; }
    else if (stepName === "entered_story") { payload.enteredStory = true; payload.enteredStoryLabel = timeLabel; }
    else if (stepName === "music_interacted") { payload.musicInteracted = true; payload.musicInteractedLabel = timeLabel; }
    else if (stepName === "gift_opened") { payload.giftOpened = true; payload.giftOpenedLabel = timeLabel; }
    else if (stepName === "message_sent") { payload.messageSent = true; payload.messageSentLabel = timeLabel; }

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

    if (stepName !== "heartbeat_sync") {
      recordTrackingEvent(stepName, { detail: extraDetail || "", isExitingNow: Boolean(isExitingNow) });
    }
  } catch (_) {}
}

function recordSessionLeaveOnce() {
  if (exitLoggedForCurrentLeave) return;
  exitLoggedForCurrentLeave = true;
  flushActiveDurations(Date.now());
  logVaultStep("session_exited", "قفل/مغادرة الموقع", true, true);
  flushTrackingQueue();
}

function startSessionMonitorHeartbeat() {
  setInterval(() => {
    checkAndRunMidnightCairoReset(false);
    checkAndRunHourlyOwnerCleanup(false);
    flushTrackingQueue();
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

  setInterval(() => {
    flushTrackingQueue();
  }, TRACKING_FLUSH_INTERVAL_MS);
}

function bindLiveBehaviorWatchers() {
  const trackScroll = () => {
    updateCurrentScrollMetrics();
    const bucket = Math.floor((sessionMaxScrollPercent || 0) / 25) * 25;
    if (bucket >= 25 && bucket > trackingLastScrollBucketReported) {
      trackingLastScrollBucketReported = bucket;
      recordTrackingEvent(
        "scroll_milestone",
        { bucketPercent: bucket, maxScrollPercent: sessionMaxScrollPercent },
        `scroll_${getVaultSessionId()}_${bucket}`
      );
    }
  };
  window.addEventListener("scroll", trackScroll, { passive: true });
  window.addEventListener("resize", trackScroll, { passive: true });

  const welcomeEl = document.getElementById("welcomeNoteScreen");
  if (welcomeEl) welcomeEl.addEventListener("scroll", trackScroll, { passive: true });

  const nigarInput = document.getElementById("nigarMessageInput");
  if (nigarInput) {
    nigarInput.addEventListener("input", () => {
      const len = (nigarInput.value || "").trim().length;
      if (len > sessionNigarDraftMaxChars) {
        sessionNigarDraftMaxChars = len;
        recordTrackingEvent("nigar_draft_progress", { draftChars: len });
      }
    });
  }

  window.addEventListener("online", () => {
    onlineSinceAtMs = Date.now();
    onlineSinceLabelStr = formatCairoTimestamp(new Date(onlineSinceAtMs));
    recordTrackingEvent("network_online", { onlineSinceLabel: onlineSinceLabelStr });
    flushTrackingQueue();
    logVaultStep("heartbeat_sync", "رجوع الشبكة", false, false);
  });
  window.addEventListener("offline", () => {
    flushActiveDurations(Date.now());
    recordTrackingEvent("network_offline", { at: Date.now() });
  });
}

function syncStoryVisibilityBeforeEntry() {
  const story = document.getElementById("story");
  if (!storyUnlockedByReading) {
    if (document.body) document.body.classList.remove("story-unlocked");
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
    skipBtn.style.cssText =
      "margin-top:12px;max-width:420px;width:100%;padding:10px 14px;border-radius:16px;border:1px solid rgba(255,198,168,.42);background:rgba(42,8,20,.76);color:#ffd6e0;font-family:inherit;font-size:12.5px;font-weight:600;line-height:1.65;cursor:pointer;display:block;margin-inline:auto;text-align:center;";
    skipBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      skipWelcomeAndEnterStory();
    });
    if (actionsEl && actionsEl.parentNode) actionsEl.parentNode.insertBefore(skipBtn, actionsEl.nextSibling);
    else root.appendChild(skipBtn);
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
  if (document.body) document.body.classList.add("story-unlocked");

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
    #welcomeNoteScreen { position: fixed; inset: 0; z-index: 9500; }
    #welcomeTypedText {
      position: relative; max-width: 420px; width: 100%; margin: 0 auto;
      border-radius: 22px; padding: 22px 18px; min-height: 220px;
      font-size: 15.5px !important; overflow: hidden;
      color: #fff8fa !important; -webkit-text-fill-color: #fff8fa !important;
      font-weight: 600 !important; line-height: 1.92 !important;
      background: radial-gradient(circle at top right, rgba(255,117,159,.14), transparent 55%),
                  radial-gradient(circle at bottom left, rgba(255,209,102,.1), transparent 55%),
                  linear-gradient(165deg, rgba(24,13,20,.78) 0%, rgba(15,12,18,.84) 100%) !important;
      backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(255,155,185,.26);
      text-shadow: 0 1px 6px rgba(0,0,0,.65) !important;
    }
    #welcomeTypedText * { color: #fff8fa !important; -webkit-text-fill-color: #fff8fa !important; }
    #welcomeTypedText .red-heart-emoji, .red-heart-emoji {
      color: #ff2a55 !important; -webkit-text-fill-color: #ff2a55 !important;
    }
    .welcome-typing-caret {
      display: inline-block; width: 2px; height: 1.15em; margin-right: 3px;
      vertical-align: -0.18em; background: linear-gradient(to bottom, #ff9ebb, #ffd166);
      animation: welcomeCaretBlink 0.95s ease-in-out infinite;
    }
    @keyframes welcomeCaretBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }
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
    else if (roll < 0.5) nextIndex = 1;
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
    noticeEl.style.cssText =
      "margin-top:10px;padding:8px 14px;border-radius:12px;font-size:13.5px;font-weight:600;color:#ffd166;background:rgba(42,8,20,.88);border:1px solid rgba(255,143,171,.45);text-align:center;transition:opacity .35s ease;";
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
        if (noticeEl && welcomeTypingCompleted === false) noticeEl.style.display = "none";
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
  if (targetTop - welcomeScreen.scrollTop <= 1) return;

  if (smoothScrollRafId) cancelAnimationFrame(smoothScrollRafId);
  smoothScrollRafId = requestAnimationFrame(() => {
    smoothScrollRafId = null;
    if (userScrolledWelcomeManually || !welcomeScreen) return;
    const delta = welcomeScreen.scrollHeight - welcomeScreen.clientHeight - welcomeScreen.scrollTop;
    if (delta > 1) welcomeScreen.scrollTop += Math.min(delta, Math.max(2, delta * 0.16));
  });
}

function getRandomTopThreeTrackIndex() {
  const poolSize = Math.min(4, STORY_PLAYLIST.length);
  return poolSize > 0 ? Math.floor(Math.random() * poolSize) : 0;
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
  for (let i = 0; i < digits.length && i < 8; i++) slots[i] = digits[i];
  return `${slots.slice(0, 4).join("")} / ${slots.slice(4, 6).join("")} / ${slots.slice(6, 8).join("")}`;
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
      setTimeout(() => { lockOverlay.style.display = "none"; }, 550);
    }
    if (document.body) document.body.classList.remove("locked-mode");
    startWelcomeWordByWordTyping(false);
    if (typeof spawnConfettiBatch === "function") {
      spawnConfettiBatch(20);
      if (!celebrationLoopId && celebrationCanvas && celebrationCtx) {
        celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
      }
    }
    return;
  }

  logVaultStep("wrong_lock_pin", `محاولة: ${enteredLockDigits || "فارغ"}`);
  setLockError("التاريخ مش مظبوط يا نوجا.. جربي تاني 💗");
  if (lockWin) {
    lockWin.classList.remove("shake");
    void lockWin.offsetWidth;
    lockWin.classList.add("shake");
  }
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
      messagesDbRef = db.ref(VAULT_MESSAGES_PATH);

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
          try { localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(list)); } catch (_) {}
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
  return `${p.year}/${padZero(p.month)}/${padZero(p.day)} • ${formatTime12hFrom24h(p.hour, p.minute, p.second, true)}`;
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
  const entry = { sender: normalizedSender, text, createdAt: nowMs, timeLabel: formatCairoTimestamp(new Date(nowMs)) };

  if (normalizedSender === "Nigar") autoIdentifyCurrentSenderAsNigarIfNotOwner(text);

  const stepDetail = normalizedSender === "Nigar" ? `رسالة نوجا: ${text.slice(0, 32)}` : `رسالة أحمد: ${text.slice(0, 32)}`;

  if (messagesDbRef) {
    setStatusText("جاري حفظ الرسالة...");
    messagesDbRef.push(entry).then(() => {
      inputEl.value = "";
      setStatusText("تم حفظ الرسالة ♾️❤️");
      logVaultStep("message_sent", stepDetail);
    }).catch(() => setStatusText("تعذر الحفظ الآن، جرب مرة تانية."));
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
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function renderPermanentMessages(messages) {
  const container = document.getElementById("savedMessagesList");
  if (!container) return;
  if (!Array.isArray(messages) || messages.length === 0) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = messages.map((m) => {
    const isAhmed = m.sender === "Ahmed";
    return `
      <div class="permanent-msg-card ${isAhmed ? "msg-ahmed" : "msg-nigar"}">
        <div class="msg-header">
          <span class="msg-sender">${isAhmed ? "أحمد عبد الرحمن ❤️" : "نوجا 🌸"}</span>
          <span class="msg-time" dir="ltr">${escapeHtml(normalizeTimestampDisplay(m.timeLabel || ""))}</span>
        </div>
        <p class="msg-body">${escapeHtml(m.text)}</p>
      </div>
    `;
  }).join("");
}

function getCairoParts(dateObj = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: CAIRO_TZ,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  });
  const map = {};
  for (const p of formatter.formatToParts(dateObj)) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }
  return { year: map.year, month: map.month, day: map.day, hour: map.hour, minute: map.minute, second: map.second };
}

function cairoDateTimeToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
  const localAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const c = getCairoParts(new Date(localAsUtcMs));
  const cairoShownAsUtcMs = Date.UTC(c.year, c.month - 1, c.day, c.hour, c.minute, c.second);
  return localAsUtcMs - (cairoShownAsUtcMs - localAsUtcMs);
}

function setText(id, value) { const el = document.getElementById(id); if (el) el.innerText = value; }
function padZero(num) { return String(num).padStart(2, "0"); }

function splitDuration(ms) {
  const totalSeconds = Math.floor(Math.max(0, Number(ms) || 0) / 1000);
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
  { title: "انا لحبيبى - فيروز", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/86ZW81qn.mp3" },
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
  { title: "ضحكتها مبتهزرش - تامر حسنى", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_tamr_hsni_dhktha_mbthzrsh.mp3" }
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

function getFirstTrackIndex() { return 0; }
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
function saveVolumePreference(vol) { try { localStorage.setItem(VOLUME_STORAGE_KEY, String(vol)); } catch (_) {} }
function applySweetVolume(audioEl, targetVol) {
  if (!audioEl) return;
  const clamped = Number.isFinite(Number(targetVol)) ? Math.max(0, Math.min(1, Number(targetVol))) : DEFAULT_SWEET_VOLUME;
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
  if (modeChanged || resetToFirst) {
    const audio = document.getElementById("storyAudio");
    const wasPlaying = audio ? !audio.paused : false;
    loadTrack(getFirstTrackIndex(), Boolean(shouldAutoPlay || wasPlaying), "تحديث القائمة");
  } else {
    if (currentTrackIndex < 0 || currentTrackIndex >= STORY_PLAYLIST.length) currentTrackIndex = 0;
    setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${STORY_PLAYLIST.length}`);
  }
}
function setPlayerStatus(text) { const el = document.getElementById("playerStatusText"); if (el) el.innerText = text || ""; }
function formatAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const total = Math.floor(sec);
  return `${padZero(Math.floor(total / 60))}:${padZero(total % 60)}`;
}
function updatePlayPauseButton() {
  const audio = document.getElementById("storyAudio");
  const btn = document.getElementById("playPauseBtn");
  if (audio && btn) btn.innerText = !audio.paused ? "⏸ إيقاف" : "▶ تشغيل";
}
function updateVolumeUI() {
  const audio = document.getElementById("storyAudio");
  const volBar = document.getElementById("playerVolumeBar");
  const volPercent = document.getElementById("volumePercent");
  const muteBtn = document.getElementById("muteBtn");
  if (!audio) return;
  const effectiveVol = audio.muted ? 0 : audio.volume;
  if (volBar) volBar.value = String(effectiveVol);
  if (volPercent) volPercent.innerText = `${Math.round(effectiveVol * 100)}%`;
  if (muteBtn) muteBtn.innerText = audio.muted || audio.volume === 0 ? "🔇" : audio.volume < 0.45 ? "🔉" : "🔊";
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
  if (hadPreviousTrack && prevIdx !== nextIdx) recordTrackSwitchEvent(prevIdx, nextIdx, switchReason, listenedBeforeThisSwitch);
  else currentTrackListenedSec = 0;
  if (shouldAutoPlay && track.title) lastListenedTrackTitle = track.title;
  setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${total}`);
  setText("currentTrackTitle", track.title || "");
  setText("playerCurrentTime", "00:00");
  setText("playerDuration", "00:00");
  setPlayerStatus("");
  const seekBar = document.getElementById("playerSeekBar");
  if (seekBar) seekBar.value = "0";
  if (shouldAutoPlay) userPausedManually = false;
  audio.preload = "metadata";
  if (audio.src !== track.src) { audio.src = track.src; audio.load(); }
  else if (shouldAutoPlay && audio.paused) { try { audio.currentTime = 0; } catch (_) {} }
  if (shouldAutoPlay) playCurrentTrack(true);
  else updatePlayPauseButton();
}
function playCurrentTrack(isAutoTrigger = false) {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;
  if (!audio.src) { loadTrack(currentTrackIndex, false, "تهيئة"); if (!audio.src) return; }
  userPausedManually = false;
  applySweetVolume(audio, lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME);
  const p = audio.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      setPlayerStatus("");
      updatePlayPauseButton();
      const titleNow = (STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) || "";
      if (titleNow) lastListenedTrackTitle = titleNow;
      lastMusicTickMs = Date.now();
      recordTrackingEvent("track_play_started", { isAutoTrigger: Boolean(isAutoTrigger), trackIndex: currentTrackIndex + 1, trackTitle: titleNow });
      logVaultStep("heartbeat_sync", "", false);
    }).catch(() => {
      updatePlayPauseButton();
      if (isAutoTrigger) setPlayerStatus("اضغطي على ▶ تشغيل لبدء الموسيقى ❤️");
    });
  } else updatePlayPauseButton();
}
function togglePlayPause() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;
  if (!audio.src) { loadTrack(currentTrackIndex, true, "تشغيل أولي"); return; }
  if (audio.paused) { playCurrentTrack(false); logVaultStep("music_interacted", `تشغيل #${currentTrackIndex + 1}`); }
  else { flushActiveDurations(Date.now()); userPausedManually = true; audio.pause(); updatePlayPauseButton(); logVaultStep("music_interacted", `إيقاف #${currentTrackIndex + 1}`); }
}
function nextTrack() { flushActiveDurations(Date.now()); const audio = document.getElementById("storyAudio"); loadTrack(currentTrackIndex + 1, audio ? !audio.paused || !userPausedManually : true, "التالي"); }
function prevTrack() { flushActiveDurations(Date.now()); const audio = document.getElementById("storyAudio"); loadTrack(currentTrackIndex - 1, audio ? !audio.paused || !userPausedManually : true, "السابق"); }
function toggleMute() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;
  sessionMuteToggleCount += 1;
  if (!audio.muted && audio.volume > 0) { lastSavedVolume = audio.volume; audio.muted = true; updateVolumeUI(); logVaultStep("music_interacted", "كتم الصوت"); }
  else { applySweetVolume(audio, lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME); logVaultStep("music_interacted", "فك كتم الصوت"); }
}
function initMusicPlayer() {
  const audio = document.getElementById("storyAudio"), seekBar = document.getElementById("playerSeekBar"), volBar = document.getElementById("playerVolumeBar");
  if (!audio) return;
  lastSavedVolume = loadSavedVolumePreference();
  audio.preload = "metadata"; audio.volume = lastSavedVolume; audio.muted = lastSavedVolume === 0;
  updateVolumeUI();
  const specialDay = isNigarsSpecialDay(getCairoParts(new Date()));
  isNigarDayTrackActive = specialDay;
  STORY_PLAYLIST = specialDay ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  loadTrack(getFirstTrackIndex(), false, "تحميل أولي");
  audio.addEventListener("loadedmetadata", () => setText("playerDuration", formatAudioTime(audio.duration)));
  audio.addEventListener("playing", () => { setPlayerStatus(""); updatePlayPauseButton(); lastMusicTickMs = Date.now(); });
  audio.addEventListener("timeupdate", () => {
    flushActiveDurations(Date.now());
    if (isSeekingTrack) return;
    setText("playerCurrentTime", formatAudioTime(audio.currentTime));
    if (seekBar && Number.isFinite(audio.duration) && audio.duration > 0) seekBar.value = String((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener("play", () => { lastMusicTickMs = Date.now(); updatePlayPauseButton(); });
  audio.addEventListener("pause", () => { flushActiveDurations(Date.now()); updatePlayPauseButton(); });
  audio.addEventListener("ended", () => { flushActiveDurations(Date.now()); sessionCompletedTracksCount += 1; loadTrack(isNigarDayTrackActive ? 0 : currentTrackIndex + 1, true, "انتهت"); });
  if (seekBar) {
    seekBar.addEventListener("touchstart", (e) => { if (e.touches && e.touches.length) { seekTouchStartX = e.touches[0].clientX; seekTouchStartY = e.touches[0].clientY; isVerticalScrollGesture = false; } }, { passive: true });
    seekBar.addEventListener("touchmove", (e) => { if (e.touches && e.touches.length && Math.abs(e.touches[0].clientY - seekTouchStartY) > Math.abs(e.touches[0].clientX - seekTouchStartX) + 8) { isVerticalScrollGesture = true; isSeekingTrack = false; } }, { passive: true });
    seekBar.addEventListener("input", () => { if (!isVerticalScrollGesture) isSeekingTrack = true; });
    seekBar.addEventListener("change", () => {
      if (!isVerticalScrollGesture && Number.isFinite(audio.duration) && audio.duration > 0) {
        const pctVal = Number(seekBar.value);
        audio.currentTime = Math.max(0, Math.min(Math.max(0, audio.duration - 0.3), (pctVal / 100) * audio.duration));
        sessionSeekCount += 1;
        logVaultStep("music_interacted", `تقديم/إرجاع لـ ${Math.round(pctVal)}%`);
      }
      isVerticalScrollGesture = false; isSeekingTrack = false;
    });
  }
  if (volBar) volBar.addEventListener("input", () => applySweetVolume(audio, Number(volBar.value)));
}

function openStory() {
  if (!storyUnlockedByReading) { syncStoryVisibilityBeforeEntry(); return; }
  if (document.body) document.body.classList.add("story-unlocked");
  const story = document.getElementById("story"), button = document.querySelector(".main-button"), audio = document.getElementById("storyAudio");
  if (story) { story.classList.add("story-open"); story.style.display = "block"; story.style.visibility = "visible"; story.style.opacity = "1"; }
  if (button) button.innerText = "حكايتنا اتفتحت ❤️";
  const nextActive = isNigarsSpecialDay(getCairoParts(new Date())), modeChanged = nextActive !== isNigarDayTrackActive;
  isNigarDayTrackActive = nextActive;
  STORY_PLAYLIST = isNigarDayTrackActive ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  if (audio && !modeChanged && audio.src && !audio.paused) updatePlayPauseButton();
  else if (audio && !modeChanged && audio.src && !userPausedManually) playCurrentTrack(true);
  else syncMusicPlaylistForDay(true, true);
  setTimeout(() => { if (story) story.scrollIntoView({ behavior: "smooth", block: "start" }); updateCurrentScrollMetrics(); }, 150);
}
function enterOurStory() {
  if (welcomeTypingStarted && !welcomeTypingCompleted) { showWelcomeWaitNotice("استني يا روحي لما الكلام يخلص وتقريه كله الأول ❤️"); return; }
  if (welcomeTypingTimer) { clearTimeout(welcomeTypingTimer); welcomeTypingTimer = null; }
  stopSmoothWelcomeScroll(); logVaultStep("entered_story"); storyUnlockedByReading = true;
  if (document.body) document.body.classList.add("story-unlocked");
  const welcome = document.getElementById("welcomeNoteScreen");
  if (!welcome) { openStory(); return; }
  welcome.style.opacity = "0"; welcome.style.transition = "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1)";
  setTimeout(() => { welcome.style.display = "none"; openStory(); }, 750);
}

const FIRST_MEETING_UTC_MS = cairoDateTimeToUtcMs(2026, 8, 11, 0, 0, 0);
function updateTimer() { const t = splitDuration(Math.max(0, Date.now() - FIRST_MEETING_UTC_MS)); setText("days", t.days); setText("hours", padZero(t.hours)); setText("minutes", padZero(t.minutes)); setText("seconds", padZero(t.seconds)); }
function initUltraCrispVisuals() { if (document.body) { document.body.style.textRendering = "geometricPrecision"; document.body.style.webkitFontSmoothing = "antialiased"; } }
function initSoftCounterColors() {
  if (!document.head || document.getElementById("ahmedNigarSoftCounterColors")) return;
  const s = document.createElement("style"); s.id = "ahmedNigarSoftCounterColors";
  s.textContent = `#days,#birthdayDays,#ahmedBirthdayDays{color:#ffd166!important}#hours,#birthdayHours,#ahmedBirthdayHours{color:#ff8fab!important}#minutes,#birthdayMinutes,#ahmedBirthdayMinutes{color:#ffc6a8!important}#seconds,#birthdaySeconds,#ahmedBirthdaySeconds{color:#ff6b8b!important}`;
  document.head.appendChild(s);
}
function buildSideRail(sideClass, isLeft) {
  const rail = document.createElement("div"); rail.className = sideClass;
  rail.style.cssText = `position:fixed;top:10%;bottom:10%;${isLeft ? "left:3px" : "right:3px"};width:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 0;z-index:2;pointer-events:none;`;
  const spine = document.createElement("div"); spine.style.cssText = "position:absolute;top:4px;bottom:4px;width:2px;border-radius:999px;background:linear-gradient(to bottom,rgba(255,143,171,.25),rgba(255,209,102,.9),rgba(255,77,109,.25));";
  rail.appendChild(spine);
  (isLeft ? ["💗", "✦", "🌹", "✦", "💕"] : ["🌹", "✦", "💗", "✦", "❤️"]).forEach((glyph) => {
    const b = document.createElement("div"); b.innerText = glyph; b.style.cssText = "position:relative;width:15px;height:15px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;background:rgba(42,8,20,.92);border:1px solid rgba(255,209,102,.65);";
    rail.appendChild(b);
  });
  return rail;
}
function initSideAccents() {
  if (!document.body || document.getElementById("ahmedNigarSideAccents")) return;
  const w = document.createElement("div"); w.id = "ahmedNigarSideAccents"; w.style.cssText = "position:fixed;inset:0;pointer-events:none;user-select:none;z-index:2;overflow:hidden;";
  w.appendChild(buildSideRail("side-accent-left", true)); w.appendChild(buildSideRail("side-accent-right", false));
  document.body.appendChild(w);
}
const FLOATING_NAMES = ["نوجا", "احمد", "Noga", "Ahmed", "Nigar", "Ahmed 💗 Nigar"];
const FLOATING_SYMBOLS = ["❤️", "💕", "💗", "🌹", "✨"];
const FLOATING_NAME_STYLES = [
  { color: "#ff85a1", bg: "rgba(255,117,159,.12)", border: "rgba(255,133,161,.34)" },
  { color: "#ff4d6d", bg: "rgba(255,77,109,.12)", border: "rgba(255,77,109,.34)" },
  { color: "#ffd166", bg: "rgba(255,209,102,.12)", border: "rgba(255,209,102,.32)" },
  { color: "#ff2a55", bg: "rgba(255,42,85,.12)", border: "rgba(255,42,85,.34)" }
];
const MAX_FLOATING_HEARTS = 15, MAX_FLOATING_NAMES = 9;
function isPhoneViewport() { return typeof window !== "undefined" && window.innerWidth <= 600; }
function createHeart() {
  if (!document.body || document.querySelectorAll(".floating-heart").length >= MAX_FLOATING_HEARTS) return;
  const h = document.createElement("div"); h.className = "floating-heart";
  h.innerText = FLOATING_SYMBOLS[Math.floor(Math.random() * FLOATING_SYMBOLS.length)];
  h.style.cssText = `left:${isPhoneViewport() ? 7 + Math.random() * 82 : Math.random() * 94}vw;font-size:${15 + Math.random() * 14}px;z-index:1;pointer-events:none;user-select:none;`;
  document.body.appendChild(h); setTimeout(() => h.remove(), 6000);
}
function createFloatingName() {
  if (!document.body || document.querySelectorAll(".floating-name").length >= MAX_FLOATING_NAMES) return;
  const isPhone = isPhoneViewport(), nameEl = document.createElement("div");
  const pickedName = FLOATING_NAMES[Math.floor(Math.random() * FLOATING_NAMES.length)];
  const pickedStyle = FLOATING_NAME_STYLES[Math.floor(Math.random() * FLOATING_NAME_STYLES.length)];
  const durationMs = 7000 + Math.random() * 1800;
  nameEl.className = "floating-name"; nameEl.dir = "ltr"; nameEl.innerText = pickedName; nameEl.style.color = pickedStyle.color;
  nameEl.style.cssText += `position:fixed;bottom:-38px;left:${(isPhone ? 9 : 8) + Math.random() * (isPhone ? 55 : 76)}vw;padding:2px 9px;border-radius:999px;background:${pickedStyle.bg};border:1px solid ${pickedStyle.border};font-size:14px;font-weight:600;pointer-events:none;z-index:1;opacity:0;transition:transform ${durationMs}ms linear,opacity ${Math.round(durationMs * 0.2)}ms ease-in-out;`;
  document.body.appendChild(nameEl);
  requestAnimationFrame(() => requestAnimationFrame(() => { nameEl.style.opacity = "0.62"; nameEl.style.transform = "translate3d(0,-112vh,0)"; setTimeout(() => { nameEl.style.opacity = "0"; }, Math.round(durationMs * 0.8)); }));
  setTimeout(() => nameEl.remove(), durationMs + 250);
}
function isSameMonthDay(cairo, m, d) { return Boolean(cairo && cairo.month === m && cairo.day === d); }
function getNextAnnualDateUtcMs(nowMs, cairo, month, day) {
  const year = cairo.month > month || (cairo.month === month && cairo.day > day) ? cairo.year + 1 : cairo.year;
  return { year, utcMs: cairoDateTimeToUtcMs(year, month, day, 0, 0, 0) };
}

let celebrationActive = false, celebrationCanvas = null, celebrationCtx = null, rockets = [], sparks = [], confettiPieces = [], celebrationLoopId = null, lastRocketLaunchMs = 0;
const CELEBRATION_COLORS = ["#ff2a55", "#ffb703", "#ffd6b0", "#ff759f", "#ffd166", "#ff4d6d"];
function initCelebrationCanvas() { celebrationCanvas = document.getElementById("celebrationCanvas"); if (celebrationCanvas && typeof celebrationCanvas.getContext === "function") { celebrationCtx = celebrationCanvas.getContext("2d"); resizeCelebrationCanvas(); window.addEventListener("resize", resizeCelebrationCanvas); } }
function resizeCelebrationCanvas() { if (!celebrationCanvas || !celebrationCtx) return; const dpr = Math.min(2, Number(window.devicePixelRatio) || 1); celebrationCanvas.width = Math.round(window.innerWidth * dpr); celebrationCanvas.height = Math.round(window.innerHeight * dpr); celebrationCtx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function spawnRocket() { if (!celebrationCanvas) return; rockets.push({ x: window.innerWidth * (0.15 + Math.random() * 0.7), y: window.innerHeight + 10, vx: (Math.random() - 0.5) * 2.2, vy: -(7.5 + Math.random() * 3.5), targetY: window.innerHeight * (0.16 + Math.random() * 0.34), color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)] }); }
function explodeRocket(r) { for (let i = 0; i < 34; i++) { const a = (Math.PI * 2 * i) / 34, sp = 1.8 + Math.random() * 4.2; sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, alpha: 1, decay: 0.015 + Math.random() * 0.015, color: r.color, size: 2 + Math.random() * 2.2 }); } }
function spawnConfettiBatch(amount = 14) { if (!celebrationCanvas) return; for (let i = 0; i < amount; i++) confettiPieces.push({ x: Math.random() * window.innerWidth, y: -15 - Math.random() * 40, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, vy: 1.8 + Math.random() * 2.6, vx: (Math.random() - 0.5) * 1.8, angle: Math.random() * Math.PI * 2, spin: (Math.random() - 0.5) * 0.14, color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)] }); }
function renderCelebrationFrame(nowMs) {
  if (!celebrationCanvas || !celebrationCtx) return;
  const w = window.innerWidth, h = window.innerHeight;
  celebrationCtx.clearRect(0, 0, w, h);
  if (celebrationActive && nowMs - lastRocketLaunchMs > 1100) { spawnRocket(); if (confettiPieces.length < 75) spawnConfettiBatch(8); lastRocketLaunchMs = nowMs; }
  for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.x += r.vx; r.y += r.vy; r.vy += 0.08; celebrationCtx.beginPath(); celebrationCtx.arc(r.x, r.y, 3, 0, Math.PI * 2); celebrationCtx.fillStyle = r.color; celebrationCtx.fill(); if (r.y <= r.targetY || r.vy >= 0) { explodeRocket(r); rockets.splice(i, 1); } }
  for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.vx *= 0.985; s.alpha -= s.decay; if (s.alpha <= 0) { sparks.splice(i, 1); continue; } celebrationCtx.save(); celebrationCtx.globalAlpha = Math.max(0, s.alpha); celebrationCtx.beginPath(); celebrationCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2); celebrationCtx.fillStyle = s.color; celebrationCtx.fill(); celebrationCtx.restore(); }
  for (let i = confettiPieces.length - 1; i >= 0; i--) { const c = confettiPieces[i]; c.x += c.vx + Math.sin(c.angle) * 0.5; c.y += c.vy; c.angle += c.spin; if (c.y > h + 20) { confettiPieces.splice(i, 1); continue; } celebrationCtx.save(); celebrationCtx.translate(c.x, c.y); celebrationCtx.rotate(c.angle); celebrationCtx.fillStyle = c.color; celebrationCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); celebrationCtx.restore(); }
  if (celebrationActive || rockets.length || sparks.length || confettiPieces.length) celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
  else celebrationLoopId = null;
}
function setCelebrationState(shouldCelebrate) { celebrationActive = Boolean(shouldCelebrate); if (celebrationActive) { if (!celebrationCanvas) initCelebrationCanvas(); if (!confettiPieces.length) spawnConfettiBatch(24); if (!celebrationLoopId && celebrationCanvas && celebrationCtx) celebrationLoopId = requestAnimationFrame(renderCelebrationFrame); } }

function updateBirthdayCountdown() {
  const nowMs = Date.now(), cairo = getCairoParts(new Date(nowMs));
  const countdownSection = document.getElementById("birthdaySection"), surpriseSection = document.getElementById("birthdaySurprise"), labelEl = document.getElementById("birthdayCountdownLabel");
  const ahmedCountdownSection = document.getElementById("ahmedBirthdaySection"), ahmedSurpriseSection = document.getElementById("ahmedBirthdaySurprise"), ahmedLabelEl = document.getElementById("ahmedBirthdayCountdownLabel");
  const isNigarBirthday = isNigarsSpecialDay(cairo), isAhmedBirthday = isAhmedsSpecialDay(cairo);
  if (isNigarBirthday) { if (countdownSection) countdownSection.style.display = "none"; if (surpriseSection) surpriseSection.style.display = "block"; }
  else {
    if (countdownSection) countdownSection.style.display = "block"; if (surpriseSection) surpriseSection.style.display = "none";
    const nextNigar = getNextAnnualDateUtcMs(nowMs, cairo, NIGAR_BDAY.month, NIGAR_BDAY.day);
    if (labelEl) labelEl.innerText = `فاضل على يوم ميلادك (${nextNigar.year})`;
    const b = splitDuration(nextNigar.utcMs - nowMs);
    setText("birthdayDays", b.days); setText("birthdayHours", padZero(b.hours)); setText("birthdayMinutes", padZero(b.minutes)); setText("birthdaySeconds", padZero(b.seconds));
  }
  const nextAhmed = getNextAnnualDateUtcMs(nowMs, cairo, AHMED_BDAY.month, AHMED_BDAY.day);
  if (isAhmedBirthday) { if (ahmedCountdownSection) ahmedCountdownSection.style.display = "none"; if (ahmedSurpriseSection) ahmedSurpriseSection.style.display = "block"; }
  else {
    if (ahmedCountdownSection) ahmedCountdownSection.style.display = "block"; if (ahmedSurpriseSection) ahmedSurpriseSection.style.display = "none";
    if (ahmedLabelEl) ahmedLabelEl.innerText = `فاضل على عيد ميلادي (${nextAhmed.year})`;
    const a = splitDuration(nextAhmed.utcMs - nowMs);
    setText("ahmedBirthdayDays", a.days); setText("ahmedBirthdayHours", padZero(a.hours)); setText("ahmedBirthdayMinutes", padZero(a.minutes)); setText("ahmedBirthdaySeconds", padZero(a.seconds));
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
    message.innerText = gifts[number]; message.style.display = "block";
    const gLabel = giftLabels[number] || `هدية رقم ${number}`;
    if (!sessionGiftsOpenedLabels.includes(gLabel)) sessionGiftsOpenedLabels.push(gLabel);
    logVaultStep("gift_opened", gLabel);
  }
}

function classifyVaultRow(row) {
  const meta = row.deviceMeta || {};
  const fp = row.fingerprintKey || buildDeviceFingerprintKey(meta);
  const nigarRecord = fp ? knownNigarFingerprintsMap[fp] : null;
  const isKnownNigar =
    Boolean(nigarRecord) || Boolean(row.isIdentifiedNigar) || Boolean(row.identifiedAsNigar);

  if (isKnownNigar) {
    return {
      category: "nigar",
      title: `نوجا — معروفة دائمًا ✓ (${row.deviceInfo || meta.summary || "جهاز نوجا"})`,
      fingerprintKey: fp,
      identifiedAtLabel: row.identifiedByMessageLabel || (nigarRecord && nigarRecord.firstIdentifiedLabel) || "",
      firstMessagePreview: row.lastNigarMessagePreview || (nigarRecord && nigarRecord.firstMessagePreview) || ""
    };
  }

  const isOwner = Boolean(row.isOwnerDevice) || (fp && Boolean(knownOwnerFingerprintsMap[fp]));
  if (isOwner) {
    return { category: "ahmed", title: `جهاز أحمد (${row.deviceInfo || meta.summary || "جهازك"})`, fingerprintKey: fp };
  }

  return { category: "unassigned", title: `زائر غريب / غير محدّد (${row.deviceInfo || meta.summary || "جهاز آخر"})`, fingerprintKey: fp };
}

function getReadingStatusText(r, category = "nigar") {
  if (category === "ahmed") return r.readingFinished ? "أتم القراءة" : r.skippedWelcome ? "تخطى الترحيب" : r.readingStarted ? "بدأ ولم يكمل" : "لم يبدأ";
  return r.readingFinished ? "أكملت القراءة بالكامل" : r.skippedWelcome ? "تخطت القراءة" : r.readingStarted ? "بدأت ولم تكمل بعد" : "لم تبدأ القراءة";
}

function buildSessionComparisonHtml(currentRow, previousRow, currentSerial, prevSerial) {
  if (!previousRow) return `<div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(255,209,102,0.06);border:1px dashed rgba(255,209,102,0.28);font-size:11px;color:#ffd6e0;"><strong>مقارنة باللي قبلها:</strong> أول دخول مسجّل في الفترة الحالية.</div>`;
  const curStart = Number(currentRow.sessionStartedAt || currentRow.lastSeenAt) || 0;
  const prevStart = Number(previousRow.sessionStartedAt || previousRow.lastSeenAt) || 0;
  const gapSec = curStart && prevStart ? Math.max(0, Math.round((curStart - prevStart) / 1000)) : 0;
  const curAdjStay = normalizeVaultDurationSec(currentRow.stayDurationSec || 0);
  const prevAdjStay = normalizeVaultDurationSec(previousRow.stayDurationSec || 0);
  const curAdjMusic = normalizeVaultDurationSec(currentRow.musicListenedSec || 0);
  const prevAdjMusic = normalizeVaultDurationSec(previousRow.musicListenedSec || 0);
  const prevTimeLabel = normalizeTimestampDisplay(previousRow.sessionStartedLabel || previousRow.lastSeenLabel || "-");
  return `<div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(120,220,180,0.08);border:1px solid rgba(120,220,180,0.34);font-size:11px;line-height:1.75;color:#e8fff5;"><div style="font-weight:800;color:#9ef0c8;">مقارنة (#${currentSerial}) باللي قبله (#${prevSerial} — <span dir="ltr">${escapeHtml(prevTimeLabel)}</span>):</div><div>الفرق: ${escapeHtml(gapSec > 0 ? formatDurationHumanArabic(gapSec) : "متقارب")} • القعدة: ${escapeHtml(formatSignedDeltaDurationArabic(curAdjStay - prevAdjStay))} • الموسيقى: ${escapeHtml(formatSignedDeltaDurationArabic(curAdjMusic - prevAdjMusic))}</div></div>`;
}

function buildTrackSwitchesHtml(row) {
  const switches = Array.isArray(row.trackSwitches) ? row.trackSwitches : row.trackSwitches && typeof row.trackSwitches === "object" ? Object.values(row.trackSwitches) : [];
  if (!switches.length) return "";
  return `<div style="margin-top:6px;padding:6px 8px;border-radius:9px;background:rgba(255,209,102,0.08);border:1px solid rgba(255,209,102,0.35);"><div style="font-weight:700;color:#ffd166;margin-bottom:3px;">سجل تبديل الأغاني (${switches.length}):</div><ul style="margin:0;padding-right:16px;font-size:11px;line-height:1.65;color:#fff3d6;">${switches.slice(-15).map((sw) => `<li><span dir="ltr">${escapeHtml(normalizeTimestampDisplay(sw.timeLabel || ""))}</span> — #${sw.fromIndex || "?"} (${escapeHtml(sw.fromTitle || "")}) -> #${sw.toIndex || "?"} (${escapeHtml(sw.toTitle || "")}) [${escapeHtml(sw.reason || "")}]</li>`).join("")}</ul></div>`;
}

function buildTimelineHtml(row) {
  const rawTl = row.timeline;
  if (!rawTl || typeof rawTl !== "object") return "";
  const items = Object.values(rawTl).filter((x) => x && typeof x === "object").sort((a, b) => (a.at || 0) - (b.at || 0));
  if (!items.length) return "";
  return `<div style="margin-top:6px;padding:6px 8px;border-radius:9px;background:rgba(0,0,0,0.28);border:1px dashed rgba(255,209,102,0.35);"><div style="font-weight:700;color:#ffd166;margin-bottom:3px;">سجل خطوات الجلسة (${items.slice(-25).length}):</div><ul style="margin:0;padding-right:16px;font-size:11px;line-height:1.65;color:#ffecee;">${items.slice(-25).map((ev) => `<li><span dir="ltr">${escapeHtml(normalizeTimestampDisplay(ev.timeLabel || ""))}</span> — ${escapeHtml(ev.label || ev.step || "")}${ev.detail ? ` (${escapeHtml(ev.detail)})` : ""}</li>`).join("")}</ul></div>`;
}

function buildNigarCumulativeSummaryHtml(nigarRows) {
  if (!nigarRows || !nigarRows.length) return "";
  let totalAdjStaySec = 0, totalAdjMusicSec = 0, totalSkips = 0, totalGifts = 0, totalMsgs = 0, maxScroll = 0;
  nigarRows.forEach(({ row: r }) => {
    totalAdjStaySec += normalizeVaultDurationSec(r.stayDurationSec || 0);
    totalAdjMusicSec += normalizeVaultDurationSec(r.musicListenedSec || 0);
    totalSkips += Number(r.skipCount) || (r.skippedWelcome ? 1 : 0);
    totalGifts += Number(r.giftsOpenedCount) || (r.giftOpened ? 1 : 0);
    totalMsgs += Number(r.messagesSentCount) || (r.messageSent ? 1 : 0);
    if ((Number(r.maxScrollPercent) || 0) > maxScroll) maxScroll = Number(r.maxScrollPercent) || 0;
  });
  return `<div style="padding:9px 11px;margin-bottom:10px;border-radius:12px;background:rgba(255,209,102,0.12);border:1px solid rgba(255,209,102,0.45);font-size:11.5px;line-height:1.75;color:#fff3d6;"><div style="font-weight:800;color:#ffd166;">ملخص نوجا اليومي</div><div>دخول: <strong>${nigarRows.length}</strong> • قعدة: <strong>${escapeHtml(formatDurationHumanArabic(totalAdjStaySec))}</strong> • موسيقى: <strong>${escapeHtml(formatDurationHumanArabic(totalAdjMusicSec))}</strong> • تمرير: <strong>${maxScroll}%</strong> • تخطي: <strong>${totalSkips}</strong> • هدايا: <strong>${totalGifts}</strong> • رسائل: <strong>${totalMsgs}</strong></div></div>`;
}

function renderVaultModal(rows, metaInfo = {}) {
  let modal = document.getElementById("ahmedSecretVaultModal");
  if (!modal) {
    modal = document.createElement("div"); modal.id = "ahmedSecretVaultModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:30000;background:rgba(10,2,6,0.92);display:flex;align-items:center;justify-content:center;padding:16px;";
    document.body.appendChild(modal);
  }

  const ownerMarked = isOwnerDeviceSaved();
  const classifiedList = rows.map((r) => ({ row: r, info: classifyVaultRow(r) }));
  const nigarItems = classifiedList.filter((item) => item.info.category === "nigar");
  const strangerItems = classifiedList.filter((item) => item.info.category === "unassigned");
  const ahmedItems = classifiedList.filter((item) => item.info.category === "ahmed");

  const nigarChronological = [...nigarItems].sort((a, b) => (Number(a.row.sessionStartedAt || a.row.lastSeenAt) || 0) - (Number(b.row.sessionStartedAt || b.row.lastSeenAt) || 0));
  const nigarIndexMap = new Map();
  nigarChronological.forEach((item, i) => nigarIndexMap.set(item.row, { serial: i + 1, prevRow: i > 0 ? nigarChronological[i - 1].row : null, prevSerial: i > 0 ? i : 0 }));

  const visibleItems = classifiedList.filter((item) => {
    if (vaultTabMode === "nigar") return item.info.category === "nigar";
    if (vaultTabMode === "strangers") return item.info.category === "unassigned";
    return true;
  });

  const lastResetLabel = normalizeTimestampDisplay(metaInfo.lastResetLabel || metaInfo.lastWeeklyResetLabel || "تلقائي 12:00 ص القاهرة");
  const nigarSummaryHtml = buildNigarCumulativeSummaryHtml(nigarItems);

  const rowsHtml = visibleItems.length
    ? visibleItems.map(({ row: r, info }) => {
        const meta = r.deviceMeta || {};
        const isAhmedCard = info.category === "ahmed";
        const isNigarCard = info.category === "nigar";
        const nigarSeqInfo = isNigarCard ? nigarIndexMap.get(r) : null;
        const entrySerial = nigarSeqInfo ? nigarSeqInfo.serial : 1;
        const prevNigarRow = nigarSeqInfo ? nigarSeqInfo.prevRow : null;
        const prevNigarSerial = nigarSeqInfo ? nigarSeqInfo.prevSerial : 0;

        const openedAtStr = normalizeTimestampDisplay(r.sessionStartedLabel || r.lastSeenLabel || "-");
        const prevVisitStr = r.previousVisitLabel ? normalizeTimestampDisplay(r.previousVisitLabel) : "أول زيارة مسجلة";
        const onlineSinceStr = r.isOnlineNow ? normalizeTimestampDisplay(r.onlineSinceLabel || openedAtStr) : "غير متصلة الآن";
        const lastSeenFormatted = normalizeTimestampDisplay(r.lastSeenLabel || "-");
        const exitedFormatted = r.exitedLabel ? normalizeTimestampDisplay(r.exitedLabel) : "";
        const exitInfo = exitedFormatted ? `خرج/قفل: ${exitedFormatted}` : r.isOnlineNow ? `متصل الآن (منذ ${onlineSinceStr})` : `آخر ظهور: ${lastSeenFormatted}`;

        const cardBg = isNigarCard ? "#3d1222" : isAhmedCard ? "#210b13" : "#2d0d18";
        const cardBorder = isNigarCard ? "#ffd166" : isAhmedCard ? "#96683e66" : "#ff4d6d";
        const pinBtnHtml = !isAhmedCard && info.fingerprintKey
          ? `<button type="button" class="pin-nigar-device-btn" data-fp="${escapeHtml(info.fingerprintKey)}" data-sum="${escapeHtml(r.deviceInfo || "")}" style="margin-top:7px;padding:5px 10px;border-radius:10px;border:1px solid #ffd166;background:${isNigarCard ? "#5c1a30" : "#3a1120"};color:#ffe6a7;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;">${isNigarCard ? "جهاز نوجا معروف دائمًا ✓" : "تثبيت هذا الجهاز كـ (نوجا)"}</button>`
          : "";

        return `
          <div style="padding:10px 12px;margin-bottom:8px;border-radius:12px;background:${cardBg};border:1px solid ${cardBorder};font-size:12px;line-height:1.8;color:#fce8e8;">
            <div style="display:flex;justify-content:space-between;gap:6px;font-weight:800;color:#f5d6b0;"><span>${escapeHtml(info.title)}</span><span dir="ltr">${escapeHtml(lastSeenFormatted)}</span></div>
            <div style="color:#ffd6e0;">الشبكة: ${escapeHtml(meta.networkType || "-")} • اللغة: ${escapeHtml(meta.language || "-")} • الشاشة: ${escapeHtml(meta.viewport || "-")}</div>
            ${isNigarCard ? buildSessionComparisonHtml(r, prevNigarRow, entrySerial, prevNigarSerial) : ""}
            <div>فتح: <strong dir="ltr">${escapeHtml(openedAtStr)}</strong> • سابق: <strong dir="ltr">${escapeHtml(prevVisitStr)}</strong> • قراءة: <strong>${escapeHtml(getReadingStatusText(r, info.category))}</strong> • تمرير: <strong>${Number(r.maxScrollPercent) || 0}%</strong></div>
            <div>قعدة: <strong>${escapeHtml(formatAdjustedDuration(r.stayDurationSec || 0))}</strong> • موسيقى: <strong>${escapeHtml(formatAdjustedDuration(r.musicListenedSec || 0))}</strong> (${escapeHtml(r.topTrackTitle || r.lastMusicTrackTitle || "-")})</div>
            <div>هدايا: <strong>${Number(r.giftsOpenedCount) || 0}</strong> • رسائل: <strong>${Number(r.messagesSentCount) || 0}</strong> • تخطي: <strong>${Number(r.skipCount) || 0}</strong> • أخطاء قفل: <strong>${Number(r.wrongLockAttempts) || 0}</strong></div>
            <div>الحالة: <strong dir="ltr">${escapeHtml(exitInfo)}</strong> • آخر خطوة: <strong>${escapeHtml(r.lastStepAr || r.lastStep || "-")}</strong></div>
            ${isNigarCard ? buildTrackSwitchesHtml(r) + buildTimelineHtml(r) : ""}
            ${pinBtnHtml}
          </div>
        `;
      }).join("")
    : `<div style="padding:16px;text-align:center;color:#e7c9cb;">لا توجد جلسات في هذا التبويب حاليًا.</div>`;

  modal.innerHTML = `
    <div style="width:100%;max-width:440px;max-height:84vh;overflow-y:auto;background:#1d0810;border:1.5px solid #e8be76;border-radius:20px;padding:16px;direction:rtl;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:#f9dfa8;font-size:15px;">لوحة المتابعة اليومية</strong>
        <button type="button" id="closeSecretVaultBtn" style="padding:4px 12px;border-radius:12px;border:1px solid #e8be76;background:#4a1726;color:#fff0df;cursor:pointer;">إغلاق</button>
      </div>
      <div style="font-size:11px;color:#ffd166;margin-bottom:8px;text-align:center;">تصفير يومي 12:00 ص (القاهرة) للزحمة • آخر تصفير: <span dir="ltr">${escapeHtml(lastResetLabel)}</span></div>
      ${nigarSummaryHtml}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;">
        <button type="button" class="vault-tab-btn" data-tab="nigar" style="padding:7px;border-radius:10px;border:1px solid #ffd166;background:${vaultTabMode === "nigar" ? "#6d1b35" : "#280b15"};color:#fff3d6;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">نوجا (${nigarItems.length})</button>
        <button type="button" class="vault-tab-btn" data-tab="strangers" style="padding:7px;border-radius:10px;border:1px solid #ff4d6d;background:${vaultTabMode === "strangers" ? "#6d1b35" : "#280b15"};color:#ffd6e0;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">الغرباء (${strangerItems.length})</button>
        <button type="button" class="vault-tab-btn" data-tab="all" style="padding:7px;border-radius:10px;border:1px solid #e8be76;background:${vaultTabMode === "all" ? "#6d1b35" : "#280b15"};color:#f5d6b0;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">الكل (${classifiedList.length})</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px;">
        <div style="padding:8px 9px;border-radius:12px;background:#280b15;border:1px solid rgba(255,209,102,0.42);font-size:11.5px;color:#ffe6a7;display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span>معامل:</span><input type="number" id="vaultTimeScaleInput" step="0.05" min="0.05" max="10" value="${vaultTimeScale}" style="width:60px;padding:4px;border-radius:8px;border:1px solid #e8be76;background:#19060d;color:#fff3d6;text-align:center;" />
          <span>سقف:</span><input type="number" id="vaultMaxCapInput" step="1" min="5" max="600" value="${vaultMaxSecCap}" style="width:56px;padding:4px;border-radius:8px;border:1px solid #e8be76;background:#19060d;color:#fff3d6;text-align:center;" />
          <button type="button" id="applyVaultTimeScaleBtn" style="padding:5px 10px;border-radius:9px;border:1px solid #ffd166;background:#4a1726;color:#ffe6a7;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;">تطبيق</button>
          <button type="button" id="presetCalmTimeBtn" style="padding:5px 8px;border-radius:9px;border:1px solid rgba(158,240,200,0.55);background:#173228;color:#b8f7d8;font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;">هادئ (0.4/8)</button>
        </div>
        <button type="button" id="cleanOwnerHourlyNowBtn" style="width:100%;padding:7px;border-radius:12px;border:1px solid rgba(255,209,102,0.55);background:#2d0d18;color:#ffd166;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">تصفير وإزالة جلسات أحمد الآن (${ahmedItems.length})</button>
        <button type="button" id="toggleOwnerDeviceBtn" style="width:100%;padding:8px;border-radius:12px;border:1px solid #e8be76;background:#36101c;color:#f5d6b0;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;">${ownerMarked ? "هذا الجهاز متعلّم كـ (جهاز أحمد) — إلغاء التعلّم" : "علّم هذا الجهاز كـ (جهاز أحمد)"}</button>
        <button type="button" id="resetVaultNowBtn" style="width:100%;padding:7px;border-radius:12px;border:1px solid rgba(255,107,139,0.55);background:#3a0d19;color:#ffb3c1;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;">تصفير الزحمة والرسائل الآن (مع حفظ أجهزة نوجا)</button>
      </div>
      <div>${rowsHtml}</div>
    </div>
  `;

  modal.querySelectorAll(".vault-tab-btn").forEach((b) => { b.onclick = () => { vaultTabMode = b.getAttribute("data-tab") || "nigar"; onlyShowNigarInVault = vaultTabMode === "nigar"; hideUnassignedInVault = vaultTabMode !== "strangers"; openSecretVaultWithPin(true); }; });
  const applyScaleBtn = document.getElementById("applyVaultTimeScaleBtn");
  if (applyScaleBtn) applyScaleBtn.onclick = () => { saveVaultTimeScale(document.getElementById("vaultTimeScaleInput").value); saveVaultMaxSecCap(document.getElementById("vaultMaxCapInput").value); openSecretVaultWithPin(true); };
  const calmPresetBtn = document.getElementById("presetCalmTimeBtn");
  if (calmPresetBtn) calmPresetBtn.onclick = () => { saveVaultTimeScale(0.4); saveVaultMaxSecCap(8); openSecretVaultWithPin(true); };
  const cleanOwnerNowBtn = document.getElementById("cleanOwnerHourlyNowBtn");
  if (cleanOwnerNowBtn) cleanOwnerNowBtn.onclick = () => { checkAndRunHourlyOwnerCleanup(true); setTimeout(() => openSecretVaultWithPin(true), 250); };
  const closeBtn = document.getElementById("closeSecretVaultBtn");
  if (closeBtn) closeBtn.onclick = () => modal.remove();
  const markBtn = document.getElementById("toggleOwnerDeviceBtn");
  if (markBtn) markBtn.onclick = () => { setOwnerDeviceSaved(!isOwnerDeviceSaved()); openSecretVaultWithPin(true); };
  const resetNowBtn = document.getElementById("resetVaultNowBtn");
  if (resetNowBtn) resetNowBtn.onclick = () => { if (window.confirm("تصفير الزحمة والرسائل الآن؟ أجهزة نوجا المعروفة هتفضل محفوظة.")) resetVaultNowManual(); };
  modal.querySelectorAll(".pin-nigar-device-btn").forEach((btn) => { btn.onclick = () => { pinDeviceAsNigar(btn.getAttribute("data-fp") || "", btn.getAttribute("data-sum") || "", "manual"); openSecretVaultWithPin(true); }; });
}

function openSecretVaultWithPin(skipPrompt = false) {
  if (!skipPrompt && window.prompt("أدخل الرقم السري الخاص بك:") !== SECRET_VAULT_PIN) return;
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.database();
    Promise.all([
      db.ref(VAULT_DB_PATH).once("value"),
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value"),
      db.ref(VAULT_META_PATH).once("value")
    ]).then(([actSnap, nigarSnap, ownerSnap, metaSnap]) => {
      const remoteNigar = nigarSnap.val() || {};
      knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };

      const actVal = actSnap.val() || {};
      Object.values(actVal).forEach((row) => {
        if (!row || typeof row !== "object") return;
        const fp = row.fingerprintKey || buildDeviceFingerprintKey(row.deviceMeta || {});
        if (fp && (row.isIdentifiedNigar || row.identifiedAsNigar) && !knownNigarFingerprintsMap[fp]) {
          knownNigarFingerprintsMap[fp] = {
            pinnedAt: Number(row.identifiedByMessageAt || row.lastSeenAt || Date.now()),
            firstIdentifiedLabel: row.identifiedByMessageLabel || row.lastSeenLabel || formatCairoTimestamp(new Date()),
            firstMessagePreview: row.lastNigarMessagePreview || "",
            label: "نوجا",
            source: "historical_sync",
            summary: row.deviceInfo || (row.deviceMeta && row.deviceMeta.summary) || ""
          };
        }
      });

      saveLocalNigarFpCache(knownNigarFingerprintsMap);

      const remoteOwners = ownerSnap.val() || {};
      const cleanedOwners = {};
      Object.entries(remoteOwners).forEach(([fp, val]) => {
        if (!knownNigarFingerprintsMap[fp]) cleanedOwners[fp] = val;
      });
      knownOwnerFingerprintsMap = cleanedOwners;

      const list = Object.values(actVal).filter((x) => x && typeof x === "object").sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));
      renderVaultModal(list, metaSnap.val() || {});
    }).catch(() => {});
  } catch (_) {}
}

function isFirstMeetingDaysTrigger(target) {
  if (!target) return false;
  if (target.id === "days" || (typeof target.closest === "function" && target.closest("#days"))) return true;
  const daysEl = document.getElementById("days");
  const daysCard = daysEl ? daysEl.closest(".time-box, .counter-box, .stat-card, div") : null;
  if (daysCard && (target === daysCard || daysCard.contains(target))) {
    const isInsideBirthday = (typeof target.closest === "function" && (target.closest("#birthdaySection") || target.closest("#ahmedBirthdaySection"))) || false;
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
    daysTapTimer = setTimeout(() => { daysTapCount = 0; }, 1800);
    if (daysTapCount >= DAYS_VAULT_REQUIRED_TAPS) { daysTapCount = 0; openSecretVaultWithPin(false); }
  });
}

function bootstrapApp() {
  sessionStartedAtMs = Date.now();
  sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
  onlineSinceAtMs = sessionStartedAtMs;
  onlineSinceLabelStr = sessionStartedLabelStr;
  lastHeartbeatTickMs = sessionStartedAtMs;
  lastMidnightDaySeen = getCairoDayKey(new Date(sessionStartedAtMs));
  exitLoggedForCurrentLeave = false;

  runOneTimeOwnerResetMigration();
  installTrackingErrorWatchers();
  syncStoryVisibilityBeforeEntry();
  updateLockScreenUI();
  initWelcomeNoteBackground();
  initUltraCrispVisuals();
  initSoftCounterColors();
  initMusicPlayer();
  initCelebrationCanvas();
  initSharedMessagesFirebase();
  installDaysCounterVaultTrigger();
  bindLiveBehaviorWatchers();
  syncKnownDevicesOnce();
  checkAndRunMidnightCairoReset(false);
  checkAndRunHourlyOwnerCleanup(false);
  checkAndRunWeeklyVaultCleanup();
  startSessionMonitorHeartbeat();
  flushTrackingQueue();
  recordTrackingEvent("session_boot", { startedLabel: sessionStartedLabelStr });
  updateTimer();
  updateBirthdayCountdown();
  createFloatingName();
  initSideAccents();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) recordSessionLeaveOnce();
    else {
      exitLoggedForCurrentLeave = false;
      sessionReturnCount += 1;
      const nowBack = Date.now();
      onlineSinceAtMs = nowBack;
      onlineSinceLabelStr = formatCairoTimestamp(new Date(nowBack));
      lastHeartbeatTickMs = nowBack;
      const audio = document.getElementById("storyAudio");
      if (audio && !audio.paused && !audio.ended) lastMusicTickMs = nowBack;
      checkAndRunMidnightCairoReset(false);
      recordTrackingEvent("session_returned", { returnCount: sessionReturnCount });
      flushTrackingQueue();
      logVaultStep("heartbeat_sync", `رجوع للموقع (رقم ${sessionReturnCount})`, false, false);
    }
  });

  window.addEventListener("pagehide", recordSessionLeaveOnce);
  window.addEventListener("beforeunload", recordSessionLeaveOnce);

  const lockOverlay = document.getElementById("birthdayLockScreen");
  const isLockVisible = lockOverlay && window.getComputedStyle(lockOverlay).display !== "none" && window.getComputedStyle(lockOverlay).visibility !== "hidden";
  if (!isLockVisible) startWelcomeWordByWordTyping(false);

  setInterval(updateTimer, 1000);
  setInterval(updateBirthdayCountdown, 1000);
  setInterval(createHeart, 950);
  setInterval(createFloatingName, 1650);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootstrapApp, { once: true });
else bootstrapApp();
