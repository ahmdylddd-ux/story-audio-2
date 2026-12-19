(() => {
  "use strict";

  const CAIRO_TZ = "Africa/Cairo";
  const VAULT_PIN = "20061214";
  const RELATIONSHIP_START = new Date("2026-08-11T00:00:00+02:00");

  // ضع بيانات مشروع Firebase الخاص بك هنا لتفعيل المزامنة السحابية الكاملة
  const FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "",
    databaseURL: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };

  const TRACKS = [
    {
      title: "أنا لحبيبي — فيروز",
      artist: "Fairuz • Classic",
      url: "https://cdn.pixabay.com/audio/2022/10/25/audio_946b0939c8.mp3",
      cover: "https://i.postimg.cc/SQMP7pWy/file-0000000087648210abb61924bbd281da.png"
    },
    {
      title: "عشان عيونك",
      artist: "Romantic Selection",
      url: "https://cdn.pixabay.com/audio/2023/03/28/audio_2700b695b5.mp3",
      cover: "https://i.postimg.cc/SQMP7pWy/file-0000000087648210abb61924bbd281da.png"
    },
    {
      title: "عينيا بتحبك",
      artist: "Golden Memories",
      url: "https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8a73467.mp3",
      cover: "https://i.postimg.cc/SQMP7pWy/file-0000000087648210abb61924bbd281da.png"
    }
  ];

  const LOVE_LETTER_TEXT =
    "يا نوجا، من أول يوم جمعنا فيه القدر في 11 أغسطس 2026 وأنا حاسس إن الدنيا بقى ليها معنى أهدى وأجمل. كل تفصيلة صغيرة بينا ليها قيمة كبيرة عندي، وفي كل 14 ديسمبر بجدد دعائي إن ربنا يحفظك ويخليكي ليا دايماً.";

  // State
  let pinBuffer = "";
  let currentTrackIndex = 0;
  let isShuffle = false;
  let fadeTimer = null;
  let dbRef = null;

  // Elements
  const lockScreen = document.getElementById("lockScreen");
  const appShell = document.getElementById("appShell");
  const pinDots = Array.from(document.querySelectorAll("#pinDots span"));
  const pinError = document.getElementById("pinError");
  const lockCard = document.querySelector(".lock-card");

  // ================= LOTTIE INIT =================
  function initAhmedNigarLottie() {
    if (!window.lottie) return;
    const lockEl = document.getElementById("lockLottie");
    const heroEl = document.getElementById("heroLottie");

    if (lockEl && !lockEl.dataset.loaded) {
      window.lottie.loadAnimation({
        container: lockEl,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "https://assets10.lottiefiles.com/packages/lf20_touohzu0.json"
      });
      lockEl.dataset.loaded = "1";
    }

    if (heroEl && !heroEl.dataset.loaded) {
      window.lottie.loadAnimation({
        container: heroEl,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "https://assets2.lottiefiles.com/packages/lf20_t24tpvcu.json"
      });
      heroEl.dataset.loaded = "1";
    }
  }

  // ================= LOCKSCREEN =================
  function renderPinDots() {
    pinDots.forEach((dot, idx) => dot.classList.toggle("filled", idx < pinBuffer.length));
  }

  function unlockVault() {
    recordVaultAccess("unlock");
    lockScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    initAhmedNigarLottie();
    animateLetter();
    runEntranceGSAP();
    fireConfetti();
  }

  function handlePinInput(digit) {
    if (pinBuffer.length >= VAULT_PIN.length) return;
    pinBuffer += digit;
    pinError.textContent = "";
    renderPinDots();

    if (pinBuffer.length === VAULT_PIN.length) {
      if (pinBuffer === VAULT_PIN) {
        setTimeout(unlockVault, 180);
      } else {
        pinError.textContent = "الرمز السري غير صحيح";
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        pinBuffer = "";
        renderPinDots();
      }
    }
  }

  document.getElementById("keypad").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const key = btn.dataset.key;
    const action = btn.dataset.action;

    if (key) handlePinInput(key);
    if (action === "clear") {
      pinBuffer = "";
      pinError.textContent = "";
      renderPinDots();
    }
    if (action === "back") {
      pinBuffer = pinBuffer.slice(0, -1);
      renderPinDots();
    }
  });

  document.getElementById("lockNowBtn").addEventListener("click", () => {
    pinBuffer = "";
    renderPinDots();
    appShell.classList.add("hidden");
    lockScreen.classList.remove("hidden");
  });

  // ================= NAVIGATION & GSAP =================
  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.target === id);
    });
  }

  document.querySelectorAll(".nav-pill").forEach((pill) => {
    pill.addEventListener("click", () => scrollToSection(pill.dataset.target));
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => scrollToSection(btn.dataset.jump));
  });

  document.querySelectorAll(".card-d").forEach((card) => {
    card.addEventListener("click", () => scrollToSection(card.dataset.open));
  });

  function runEntranceGSAP() {
    if (!window.gsap) return;
    gsap.from(".cover-b-content > *", {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: "power3.out"
    });
  }

  // ================= COUNTERS (CAIRO TZ) =================
  function getCairoDateKey(date = new Date()) {
    return new Intl.DateTimeFormat("en-CA", { timeZone: CAIRO_TZ }).format(date);
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const days = Math.floor(totalSec / 86400);
    const hrs = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${days}d ${hrs}:${mins}:${secs}`;
  }

  function updateCounters() {
    const now = new Date();
    const relEl = document.getElementById("relCounter");
    const bdayEl = document.getElementById("bdayCounter");

    if (relEl) relEl.textContent = formatDuration(now - RELATIONSHIP_START);

    const year = Number(
      new Intl.DateTimeFormat("en-US", { timeZone: CAIRO_TZ, year: "numeric" }).format(now)
    );
    let nextBday = new Date(`${year}-12-14T00:00:00+02:00`);
    if (now > nextBday) nextBday = new Date(`${year + 1}-12-14T00:00:00+02:00`);
    if (bdayEl) bdayEl.textContent = formatDuration(nextBday - now);
  }

  setInterval(updateCounters, 1000);
  updateCounters();

  // ================= LETTER ANIMATION =================
  let letterTimer = null;
  function animateLetter() {
    const target = document.getElementById("animatedLetter");
    if (!target) return;
    clearInterval(letterTimer);
    target.textContent = "";
    const words = LOVE_LETTER_TEXT.split(" ");
    let i = 0;
    letterTimer = setInterval(() => {
      target.textContent += (i === 0 ? "" : " ") + words[i];
      i += 1;
      if (i >= words.length) clearInterval(letterTimer);
    }, 65);
  }
  document.getElementById("replayLetterBtn").addEventListener("click", animateLetter);

  // ================= LIGHTBOX & GIFT =================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  document.querySelectorAll(".polaroid").forEach((fig) => {
    fig.addEventListener("click", () => {
      const img = fig.querySelector("img");
      lightboxImg.src = img.src;
      lightboxCaption.textContent = fig.dataset.caption || "";
      lightbox.classList.remove("hidden");
    });
  });

  document.getElementById("closeLightbox").addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });

  const giftModal = document.getElementById("giftModal");
  document.getElementById("giftRevealBtn").addEventListener("click", () => {
    giftModal.classList.remove("hidden");
    fireConfetti();
  });
  document.getElementById("closeGift").addEventListener("click", () => giftModal.classList.add("hidden"));

  function fireConfetti() {
    if (typeof window.confetti === "function") {
      window.confetti({ particleCount: 90, spread: 75, origin: { y: 0.65 } });
    }
  }

  // ================= FROST CANVAS =================
  const frostCanvas = document.getElementById("frostCanvas");
  const frostCtx = frostCanvas.getContext("2d");
  let isErasing = false;

  function drawFrost() {
    frostCtx.globalCompositeOperation = "source-over";
    const grad = frostCtx.createLinearGradient(0, 0, frostCanvas.width, frostCanvas.height);
    grad.addColorStop(0, "#d8e6f3");
    grad.addColorStop(1, "#8ea7bf");
    frostCtx.fillStyle = grad;
    frostCtx.fillRect(0, 0, frostCanvas.width, frostCanvas.height);
    frostCtx.fillStyle = "#1b1418";
    frostCtx.font = "600 16px Tajawal, sans-serif";
    frostCtx.textAlign = "center";
    frostCtx.fillText("مرّر إصبعك هنا لمسح الصقيع", frostCanvas.width / 2, frostCanvas.height / 2 + 6);
  }

  function eraseFrost(clientX, clientY) {
    const rect = frostCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * frostCanvas.width;
    const y = ((clientY - rect.top) / rect.height) * frostCanvas.height;
    frostCtx.globalCompositeOperation = "destination-out";
    frostCtx.beginPath();
    frostCtx.arc(x, y, 24, 0, Math.PI * 2);
    frostCtx.fill();
  }

  drawFrost();
  frostCanvas.addEventListener("pointerdown", (e) => { isErasing = true; eraseFrost(e.clientX, e.clientY); });
  window.addEventListener("pointermove", (e) => { if (isErasing) eraseFrost(e.clientX, e.clientY); });
  window.addEventListener("pointerup", () => { isErasing = false; });
  document.getElementById("resetFrostBtn").addEventListener("click", drawFrost);

  // ================= MUSIC PLAYER A (SMOOTH FADE) =================
  const audio = document.getElementById("audioEngine");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const progressBar = document.getElementById("progressBar");
  const playlistEl = document.getElementById("playlistEl");

  function formatTime(sec) {
    if (!Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderPlaylist() {
    playlistEl.innerHTML = "";
    TRACKS.forEach((t, idx) => {
      const li = document.createElement("li");
      li.className = idx === currentTrackIndex ? "active" : "";
      li.innerHTML = `<span>${t.title}</span><small>${t.artist}</small>`;
      li.addEventListener("click", () => loadTrack(idx, true));
      playlistEl.appendChild(li);
    });
  }

  function fadeVolume(targetVol, durationMs, cb) {
    clearInterval(fadeTimer);
    const startVol = audio.volume;
    const steps = 16;
    const stepMs = durationMs / steps;
    let step = 0;
    fadeTimer = setInterval(() => {
      step += 1;
      audio.volume = Math.max(0, Math.min(1, startVol + ((targetVol - startVol) * step) / steps));
      if (step >= steps) {
        clearInterval(fadeTimer);
        if (cb) cb();
      }
    }, stepMs);
  }

  function loadTrack(idx, autoPlay = false) {
    currentTrackIndex = (idx + TRACKS.length) % TRACKS.length;
    const track = TRACKS[currentTrackIndex];
    audio.src = track.url;
    document.getElementById("trackTitle").textContent = track.title;
    document.getElementById("trackArtist").textContent = track.artist;
    document.getElementById("playerCoverImg").src = track.cover;
    renderPlaylist();

    if (autoPlay) {
      audio.volume = 0;
      audio.play().then(() => {
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        fadeVolume(0.9, 650);
      }).catch(() => {});
    }
  }

  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      if (!audio.src) loadTrack(currentTrackIndex, false);
      audio.volume = 0;
      audio.play().then(() => {
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        fadeVolume(0.9, 600);
      }).catch(() => {});
    } else {
      fadeVolume(0, 450, () => {
        audio.pause();
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      });
    }
  });

  document.getElementById("prevTrackBtn").addEventListener("click", () => loadTrack(currentTrackIndex - 1, true));
  document.getElementById("nextTrackBtn").addEventListener("click", () => {
    if (isShuffle) {
      loadTrack(Math.floor(Math.random() * TRACKS.length), true);
    } else {
      loadTrack(currentTrackIndex + 1, true);
    }
  });
  document.getElementById("shuffleBtn").addEventListener("click", (e) => {
    isShuffle = !isShuffle;
    e.currentTarget.style.borderColor = isShuffle ? "var(--gold)" : "";
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById("currentTime").textContent = formatTime(audio.currentTime);
    document.getElementById("durationTime").textContent = formatTime(audio.duration);
  });

  progressBar.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  });

  audio.addEventListener("ended", () => document.getElementById("nextTrackBtn").click());
  loadTrack(0, false);

  // ================= FIREBASE + AUTOMATED VAULT =================
  function getDeviceTag() {
    const ua = navigator.userAgent;
    if (/Mobile|Android|iPhone/i.test(ua)) return "Mobile";
    return "Desktop";
  }

  function initFirebase() {
    if (!window.firebase || !FIREBASE_CONFIG.databaseURL) return;
    const app = firebase.initializeApp(FIREBASE_CONFIG);
    dbRef = firebase.database(app).ref("ahmed_nigar_vault");
    listenRemoteMessages();
  }

  function recordVaultAccess(eventType) {
    const dayKey = getCairoDateKey();
    const storageKey = "ahmed_nigar_vault_v1";
    const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (data.dayKey !== dayKey) {
      data.dayKey = dayKey;
      data.todayVisits = 0;
      data.logs = [];
    }
    data.todayVisits = (data.todayVisits || 0) + 1;
    data.totalUnlocks = (data.totalUnlocks || 0) + 1;
    const entry = `${new Date().toLocaleTimeString("ar-EG", { timeZone: CAIRO_TZ })} • ${eventType} (${getDeviceTag()})`;
    data.logs = [entry, ...(data.logs || [])].slice(0, 25);
    localStorage.setItem(storageKey, JSON.stringify(data));

    renderVaultStats(data);
    if (dbRef) {
      dbRef.child(`logs/${dayKey}`).push({ eventType, device: getDeviceTag(), ts: Date.now() });
    }
  }

  function renderVaultStats(data) {
    document.getElementById("todayVisitsCount").textContent = data.todayVisits || 0;
    document.getElementById("totalUnlocksCount").textContent = data.totalUnlocks || 0;
    document.getElementById("deviceTag").textContent = getDeviceTag();
    const list = document.getElementById("vaultLogList");
    list.innerHTML = (data.logs || []).map((item) => `<li>${item}</li>`).join("");
  }

  function renderMessages(items) {
    const container = document.getElementById("messagesList");
    container.innerHTML = items
      .map((m) => `<div class="msg-item"><strong>${escapeHtml(m.sender)}:</strong> ${escapeHtml(m.text)}</div>`)
      .join("");
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function listenRemoteMessages() {
    if (!dbRef) return;
    dbRef.child("messages").limitToLast(30).on("value", (snap) => {
      const val = snap.val() || {};
      renderMessages(Object.values(val).reverse());
    });
  }

  document.getElementById("messageForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const sender = document.getElementById("senderInput").value.trim();
    const text = document.getElementById("messageInput").value.trim();
    if (!sender || !text) return;

    const localKey = "ahmed_nigar_messages_v1";
    const msgs = JSON.parse(localStorage.getItem(localKey) || "[]");
    const msgObj = { sender, text, ts: Date.now() };
    msgs.unshift(msgObj);
    localStorage.setItem(localKey, JSON.stringify(msgs.slice(0, 30)));
    renderMessages(msgs);

    if (dbRef) dbRef.child("messages").push(msgObj);
    document.getElementById("messageInput").value = "";
  });

  // ================= AMBIENT PARTICLES =================
  const ambientCanvas = document.getElementById("ambientCanvas");
  const actx = ambientCanvas.getContext("2d");
  const particles = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    vy: 0.0002 + Math.random() * 0.0005,
    alpha: 0.2 + Math.random() * 0.5
  }));

  function resizeAmbient() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeAmbient);
  resizeAmbient();

  function tickAmbient() {
    actx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    particles.forEach((p) => {
      p.y -= p.vy;
      if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
      actx.beginPath();
      actx.arc(p.x * ambientCanvas.width, p.y * ambientCanvas.height, p.r, 0, Math.PI * 2);
      actx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
      actx.fill();
    });
    requestAnimationFrame(tickAmbient);
  }
  tickAmbient();

  // Boot
  initFirebase();
  const savedMsgs = JSON.parse(localStorage.getItem("ahmed_nigar_messages_v1") || "[]");
  if (savedMsgs.length) renderMessages(savedMsgs);
  const savedVault = JSON.parse(localStorage.getItem("ahmed_nigar_vault_v1") || "{}");
  renderVaultStats(savedVault);
})();
