/* ============================================================
   A small story about us — main.js
   Vanilla JS. No dependencies. Mobile-first.
   ============================================================ */
(() => {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     CONFIG — edit these to personalise the site
     ============================================================ */
  const CONFIG = {
    // When you first said hello — drives the countdown.
    startDate: "2026-02-14T20:00:00",

    reasons: [
      { icon: "😊", title: "Your Smile",      back: "It can improve even my worst day." },
      { icon: "😄", title: "Your Laugh",      back: "I would recognize it in a crowded room." },
      { icon: "🤍", title: "Your Kindness",   back: "The way you care about people makes me admire you even more." },
      { icon: "🌀", title: "Your Weirdness",  back: "Honestly, this might be my favorite part." },
      { icon: "🚀", title: "Your Ambition",   back: "You make me want to dream bigger." },
      { icon: "✨", title: "Your Confidence", back: "You walk into a room and somehow make it brighter." },
      { icon: "❤", title: "Your Heart",      back: "You care deeply, even when nobody is watching." },
      { icon: "🔎", title: "Your Honesty",    back: "I always know where I stand with you." },
      { icon: "💭", title: "Your Curiosity",  back: "You make ordinary conversations feel extraordinary." },
      { icon: "🎧", title: "Your Voice",      back: "My favorite notification is hearing from you." },
      { icon: "🌤", title: "Your Energy",     back: "You make life feel a little lighter." },
      { icon: "💌", title: "Everything Else", back: "The truth is, I ran out of cards before I ran out of reasons." },
    ],

    memories: [
      { emoji: "☕", title: "The Coffee Date",  text: "We stayed long after our drinks were finished because neither of us wanted the conversation to end." },
      { emoji: "🌧", title: "The Rainy Walk",   text: "Neither of us brought an umbrella. Neither of us cared." },
      { emoji: "🌙", title: "The Midnight Call", text: "What was supposed to be ten minutes turned into two hours." },
      { emoji: "😆", title: "The Random Tuesday", text: "Nothing special happened. We just laughed a lot. Somehow it became one of my favorite memories." },
      { emoji: "🚗", title: "The Road Trip",    text: "The destination was great. The company was better." },
      { emoji: "🌅", title: "The Sunset",       text: "We barely spoke. We didn't need to." },
    ],

    playlist: [
      { title: "Something About Us",  artist: "the one that started it",   dur: "3:51" },
      { title: "Lover, You",          artist: "for the late-night calls",  dur: "4:12" },
      { title: "Golden Hour",         artist: "the sunset song",           dur: "3:30" },
      { title: "Sweet Disposition",   artist: "for the road trips",        dur: "3:53" },
      { title: "Can't Help Falling",  artist: "you already know",          dur: "3:00" },
      { title: "Our Song (untitled)", artist: "still being written",       dur: "∞" },
    ],

    map: [
      { x: 22, y: 64, emoji: "☕", label: "The little café where it all began." },
      { x: 48, y: 38, emoji: "🌳", label: "The park bench we keep coming back to." },
      { x: 70, y: 70, emoji: "🌧", label: "The street corner we got caught in the rain." },
      { x: 84, y: 32, emoji: "🌅", label: "The spot where we watched the sun go down." },
    ],

    scrapbook: [
      { type: "note",   kicker: "sticky note",   text: "You make ordinary days feel like something worth keeping." },
      { type: "ticket", kicker: "ticket stub",   text: "Admit two — to wherever we're going next." },
      { type: "quote",  kicker: "overheard",     text: "\"That's so us,\" — both of us, constantly." },
      { type: "note",   kicker: "to-do list",    text: "1. See you again  2. Repeat forever" },
      { type: "ticket", kicker: "boarding pass",  text: "Destination: the rest of it, together." },
      { type: "quote",  kicker: "a thought",     text: "I keep finding new favorite versions of you." },
    ],

    secretNotes: [
      "You looked really beautiful that day.",
      "I still think about that conversation.",
      "You're my favorite plot twist.",
      "I hope you know how special you are.",
      "I smile at my phone when it's you.",
      "You feel like home already.",
    ],
  };

  /* ============================================================
     AMBIENT MUSIC — generated with Web Audio (no asset needed)
     ============================================================ */
  const Music = (() => {
    let ctx = null, master = null, playing = false, loopTimer = null;
    // A gentle, warm chord progression in A major-ish.
    const chords = [
      [220.00, 277.18, 329.63], // A  C# E
      [196.00, 246.94, 293.66], // G  B  D
      [174.61, 220.00, 261.63], // F  A  C
      [196.00, 246.94, 329.63], // G  B  E
    ];
    let step = 0;

    function ensure() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);
    }

    function voice(freq, t, dur) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      // gentle detuned partial for warmth
      const o2 = ctx.createOscillator();
      o2.type = "triangle";
      o2.frequency.value = freq * 2.001;
      const g2 = ctx.createGain();
      g2.gain.value = 0.12;
      o2.connect(g2).connect(g);

      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.8);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(master);
      o.start(t); o2.start(t);
      o.stop(t + dur + 0.1); o2.stop(t + dur + 0.1);
    }

    function schedule() {
      if (!playing) return;
      const now = ctx.currentTime;
      const chord = chords[step % chords.length];
      const dur = 4.2;
      chord.forEach((f, i) => voice(f, now + i * 0.04, dur));
      // a soft high sparkle
      voice(chord[0] * 4, now + 1.6, 2.2);
      step++;
      loopTimer = setTimeout(schedule, 3800);
    }

    function start() {
      ensure();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      playing = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.4);
      schedule();
    }

    function stop() {
      playing = false;
      if (loopTimer) clearTimeout(loopTimer);
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      }
    }

    // a celebratory swell for the YES
    function swell() {
      ensure();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const notes = [329.63, 415.30, 493.88, 659.25, 880.0];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, now + i * 0.12);
        g.gain.linearRampToValueAtTime(0.22, now + i * 0.12 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 1.8);
        o.connect(g).connect(master || ctx.destination);
        o.start(now + i * 0.12);
        o.stop(now + i * 0.12 + 2);
      });
      if (master) master.gain.linearRampToValueAtTime(0.6, now + 0.5);
    }

    return {
      toggle() {
        if (playing) { stop(); return false; }
        start(); return true;
      },
      isPlaying: () => playing,
      start, stop, swell,
    };
  })();

  const audioBtn = $("#audioToggle");
  function syncAudioBtn(on) {
    audioBtn.classList.toggle("playing", on);
    audioBtn.setAttribute("aria-pressed", String(on));
    $(".audio-label", audioBtn).textContent = on ? "playing" : "music";
  }
  audioBtn.addEventListener("click", () => syncAudioBtn(Music.toggle()));

  /* ============================================================
     LOADER → STORY
     ============================================================ */
  const loader   = $("#loader");
  const story    = $("#story");
  const beginBtn = $("#beginBtn");

  setTimeout(() => beginBtn.classList.add("show"), 2600);

  function enterStory() {
    loader.classList.add("hide");
    story.setAttribute("aria-hidden", "false");
    audioBtn.hidden = false;
    // try to start music (user gesture present)
    if (!Music.isPlaying()) syncAudioBtn(Music.toggle());
    startHearts();
    setTimeout(() => { $("#hero")?.querySelectorAll(".reveal").forEach(el => el.classList.add("in")); }, 200);
  }
  beginBtn.addEventListener("click", enterStory);
  // auto-advance if they don't tap, but keep loader if they want to read
  setTimeout(() => { if (!loader.classList.contains("hide")) { /* leave for manual */ } }, 6000);

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  function observeReveals() { $$(".reveal:not(.in)").forEach((el) => io.observe(el)); }

  /* ============================================================
     SMOOTH-SCROLL CTAs
     ============================================================ */
  $$("[data-scroll-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $(btn.dataset.scrollTo)?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    });
  });

  /* ============================================================
     PROGRESS RAIL + hearts pacing
     ============================================================ */
  const progressFill = $("#progressFill");
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progressFill.style.width = p + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ============================================================
     FLOATING HEARTS (sparse)
     ============================================================ */
  const heartsLayer = $("#heartsLayer");
  const HEART_CHARS = ["❤", "♥", "🤍"];
  let heartTimer = null;
  function spawnHeart() {
    if (document.hidden) return;
    const el = document.createElement("span");
    el.className = "float-heart";
    el.textContent = HEART_CHARS[(Math.random() * HEART_CHARS.length) | 0];
    el.style.left = (5 + Math.random() * 90) + "vw";
    el.style.fontSize = (0.7 + Math.random() * 1.1) + "rem";
    const dur = 9 + Math.random() * 7;
    el.style.animationDuration = dur + "s";
    el.style.color = Math.random() > 0.5 ? "var(--rose)" : "var(--gold-soft)";
    heartsLayer.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 200);
  }
  function startHearts() {
    if (prefersReduced || heartTimer) return;
    heartTimer = setInterval(spawnHeart, 2600); // sparing
  }

  /* ============================================================
     BUILD: reason flip cards
     ============================================================ */
  function buildReasons() {
    const grid = $("#reasonsGrid");
    CONFIG.reasons.forEach((r, i) => {
      const card = document.createElement("div");
      card.className = "flip reveal";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", r.title + ". Tap to reveal.");
      card.innerHTML = `
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <div>
              <div class="flip-icon">${r.icon}</div>
              <h3>${r.title}</h3>
              <div class="tapcue">tap</div>
            </div>
          </div>
          <div class="flip-face flip-back">${r.back}</div>
        </div>`;
      const flip = () => card.classList.toggle("flipped");
      card.addEventListener("click", flip);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      grid.appendChild(card);
    });
  }

  /* ============================================================
     BUILD: polaroids + memory modal
     ============================================================ */
  let memModal;
  function buildMemories() {
    const wrap = $("#polaroidScatter");
    CONFIG.memories.forEach((m) => {
      const p = document.createElement("button");
      p.className = "polaroid reveal";
      p.type = "button";
      p.innerHTML = `
        <div class="polaroid-img"><span class="pi-emoji">${m.emoji}</span></div>
        <div class="polaroid-cap">${m.title}</div>`;
      p.addEventListener("click", () => openMemory(m));
      wrap.appendChild(p);
    });

    memModal = document.createElement("div");
    memModal.className = "mem-modal";
    memModal.setAttribute("role", "dialog");
    memModal.setAttribute("aria-modal", "true");
    memModal.innerHTML = `
      <button class="mem-modal-close" aria-label="Close">×</button>
      <div class="mem-modal-card">
        <div class="mem-modal-img"></div>
        <h3 class="mem-modal-title"></h3>
        <p class="mem-modal-text"></p>
      </div>`;
    document.body.appendChild(memModal);
    const close = () => { memModal.classList.remove("open"); document.body.classList.remove("no-scroll"); };
    memModal.addEventListener("click", (e) => { if (e.target === memModal || e.target.classList.contains("mem-modal-close")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }
  function openMemory(m) {
    $(".mem-modal-img", memModal).textContent = m.emoji;
    $(".mem-modal-title", memModal).textContent = m.title;
    $(".mem-modal-text", memModal).textContent = m.text;
    memModal.classList.add("open");
    document.body.classList.add("no-scroll");
  }

  /* ============================================================
     BUILD: playlist
     ============================================================ */
  function buildPlaylist() {
    const list = $("#playlistList");
    CONFIG.playlist.forEach((s) => {
      const li = document.createElement("li");
      li.className = "reveal";
      li.innerHTML = `
        <span class="pl-note">♪</span>
        <span class="pl-meta">
          <span class="pl-title">${s.title}</span>
          <span class="pl-artist">${s.artist}</span>
        </span>
        <span class="pl-dur">${s.dur}</span>`;
      list.appendChild(li);
    });
  }

  /* ============================================================
     BUILD: memory map
     ============================================================ */
  function buildMap() {
    const canvas = $("#mapCanvas");
    const readout = $("#mapReadout");
    // connect pins with faint roads
    CONFIG.map.forEach((pin, i) => {
      if (i > 0) {
        const a = CONFIG.map[i - 1], b = pin;
        const dx = (b.x - a.x), dy = (b.y - a.y);
        const len = Math.sqrt(dx * dx + dy * dy);
        const ang = Math.atan2(dy, dx) * 180 / Math.PI;
        const road = document.createElement("span");
        road.className = "map-road";
        road.style.left = a.x + "%";
        road.style.top = a.y + "%";
        road.style.width = len + "%";
        road.style.transform = `rotate(${ang}deg)`;
        canvas.appendChild(road);
      }
    });
    CONFIG.map.forEach((pin) => {
      const el = document.createElement("button");
      el.className = "map-pin";
      el.type = "button";
      el.style.left = pin.x + "%";
      el.style.top = pin.y + "%";
      el.innerHTML = `${pin.emoji}<span class="pin-dot"></span>`;
      el.setAttribute("aria-label", pin.label);
      el.addEventListener("click", () => {
        $$(".map-pin", canvas).forEach((p) => p.classList.remove("active"));
        el.classList.add("active");
        readout.style.opacity = 0;
        setTimeout(() => { readout.textContent = pin.label; readout.style.opacity = 1; }, 200);
      });
      canvas.appendChild(el);
    });
  }

  /* ============================================================
     BUILD: scrapbook
     ============================================================ */
  function buildScrapbook() {
    const wrap = $("#scrapbook");
    CONFIG.scrapbook.forEach((s, i) => {
      const el = document.createElement("div");
      el.className = `scrap scrap-${s.type} reveal ${i % 3 === 1 ? "tall" : ""}`;
      el.style.transform = `rotate(${(i % 2 ? 1.5 : -1.5)}deg)`;
      el.innerHTML = `<span class="scrap-kicker">${s.kicker}</span><p>${s.text}</p>`;
      wrap.appendChild(el);
    });
  }

  /* ============================================================
     COUNTDOWN (up-counter since startDate)
     ============================================================ */
  function startCounter() {
    const start = new Date(CONFIG.startDate).getTime();
    const cells = {
      days:    $('[data-unit="days"]'),
      hours:   $('[data-unit="hours"]'),
      minutes: $('[data-unit="minutes"]'),
      seconds: $('[data-unit="seconds"]'),
    };
    function tick() {
      let diff = Math.max(0, Date.now() - start);
      const days = Math.floor(diff / 86400000); diff -= days * 86400000;
      const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
      const mins = Math.floor(diff / 60000); diff -= mins * 60000;
      const secs = Math.floor(diff / 1000);
      cells.days.textContent = days;
      cells.hours.textContent = String(hours).padStart(2, "0");
      cells.minutes.textContent = String(mins).padStart(2, "0");
      cells.seconds.textContent = String(secs).padStart(2, "0");
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ============================================================
     VOICE NOTE — generated soft tone + animated waveform
     ============================================================ */
  function setupVoice() {
    const btn = $("#voiceBtn");
    const wave = $("#voiceWave");
    const timeEl = $("#voiceTime");
    const BARS = 28;
    const bars = [];
    for (let i = 0; i < BARS; i++) {
      const b = document.createElement("span");
      wave.appendChild(b);
      bars.push(b);
    }
    let playing = false, raf = null, t0 = 0;
    const DURATION = 8; // seconds

    function animate() {
      const elapsed = (performance.now() - t0) / 1000;
      if (elapsed >= DURATION) { stop(); return; }
      timeEl.textContent = "0:0" + Math.floor(elapsed % 10);
      bars.forEach((b, i) => {
        const h = 20 + Math.abs(Math.sin(elapsed * 3 + i * 0.5)) * 80 * (0.4 + Math.random() * 0.6);
        b.style.height = Math.min(100, h) + "%";
      });
      raf = requestAnimationFrame(animate);
    }
    function stop() {
      playing = false;
      cancelAnimationFrame(raf);
      bars.forEach((b) => (b.style.height = "20%"));
      $(".voice-play", btn).textContent = "▶";
      timeEl.textContent = "0:00";
      Music.stop === Music.stop; // noop guard
    }
    btn.addEventListener("click", () => {
      if (playing) { stop(); return; }
      playing = true; t0 = performance.now();
      $(".voice-play", btn).textContent = "❚❚";
      // a soft spoken-word style hum using the swell-free gentle tone
      Music.swell();
      animate();
    });
  }

  /* ============================================================
     THE BIG QUESTION sequence
     ============================================================ */
  function setupQuestion() {
    const section = $("#question");
    const lines = $$(".q-line", section);
    const final = $(".q-final", section);
    const buttons = $(".q-buttons", section);
    const startBtn = $("#qStartBtn");
    let started = false;

    // pacing (ms) for each step appearing/disappearing
    function runSequence() {
      if (started) return;
      started = true;
      const seq = [];
      // each entry: [element, showDelay, hideDelay(optional)]
      // lines are absolutely positioned & stacked; show one, hide, next
      const timings = [2200, 2200, 3600, 3600];
      let t = 400;
      lines.forEach((line, i) => {
        seq.push(setTimeout(() => line.classList.add("show"), t));
        const visible = timings[i];
        seq.push(setTimeout(() => line.classList.remove("show"), t + visible));
        t += visible + 700;
      });
      // final question stays
      seq.push(setTimeout(() => {
        final.classList.add("show");
        // lift hearts / dim music slightly for gravity handled elsewhere
      }, t + 200));
      seq.push(setTimeout(() => buttons.classList.add("show"), t + 1400));
    }

    // start sequence when section is mostly in view
    const qio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && e.intersectionRatio > 0.55) { runSequence(); qio.disconnect(); }
      });
    }, { threshold: [0.55] });
    qio.observe(section);

    // fallback manual start
    startBtn.addEventListener("click", runSequence);

    // YES handlers
    const onYes = () => {
      if (!Music.isPlaying()) syncAudioBtn(Music.toggle());
      Music.swell();
      burstConfetti();
      heartStorm();
      revealFinale();
    };
    $("#btnYes").addEventListener("click", onYes);
    $("#btnYesBig").addEventListener("click", onYes);
  }

  function revealFinale() {
    const finale = $("#finale");
    finale.hidden = false;
    requestAnimationFrame(() => {
      finale.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    });
    setTimeout(() => $("#finaleFoot")?.removeAttribute("hidden"), 2600);
  }

  $("#nextChapterBtn").addEventListener("click", () => {
    burstConfetti();
    showToast("Chapter two: loading… (it's you and me 🤍)");
    $("#finaleFoot")?.removeAttribute("hidden");
    $("#finaleFoot").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ============================================================
     CONFETTI (canvas)
     ============================================================ */
  const canvas = $("#confetti");
  const cctx = canvas.getContext("2d");
  let confetti = [], confettiRAF = null;
  function resizeCanvas() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    cctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const CONFETTI_COLORS = ["#e9a6a6", "#c8a24a", "#7a1f33", "#fbe4e3", "#e3c989", "#ffffff"];
  function burstConfetti() {
    if (prefersReduced) return;
    const W = window.innerWidth;
    for (let i = 0; i < 160; i++) {
      confetti.push({
        x: W / 2 + (Math.random() - 0.5) * 120,
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -16 - 4,
        g: 0.4 + Math.random() * 0.3,
        size: 5 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
        shape: Math.random() > 0.5 ? "rect" : "heart",
        life: 0,
      });
    }
    if (!confettiRAF) loopConfetti();
  }
  function drawHeart(x, y, s, color) {
    cctx.fillStyle = color;
    cctx.beginPath();
    cctx.moveTo(x, y + s * 0.3);
    cctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s * 0.3);
    cctx.bezierCurveTo(x - s / 2, y + s * 0.6, x, y + s * 0.8, x, y + s);
    cctx.bezierCurveTo(x, y + s * 0.8, x + s / 2, y + s * 0.6, x + s / 2, y + s * 0.3);
    cctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s * 0.3);
    cctx.fill();
  }
  function loopConfetti() {
    cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confetti.forEach((p) => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
      p.vx *= 0.99;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.globalAlpha = Math.max(0, 1 - p.life / 220);
      if (p.shape === "heart") drawHeart(0, 0, p.size, p.color);
      else { cctx.fillStyle = p.color; cctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6); }
      cctx.restore();
    });
    confetti = confetti.filter((p) => p.y < window.innerHeight + 60 && p.life < 240);
    if (confetti.length) confettiRAF = requestAnimationFrame(loopConfetti);
    else { cctx.clearRect(0, 0, window.innerWidth, window.innerHeight); confettiRAF = null; }
  }

  function heartStorm() {
    if (prefersReduced) return;
    for (let i = 0; i < 18; i++) setTimeout(spawnHeart, i * 120);
  }

  /* ============================================================
     SECRET NOTES + EASTER EGGS
     ============================================================ */
  const notePop = $("#notePop");
  const notePopText = $("#notePopText");
  function showNote(text) {
    notePopText.textContent = text;
    notePop.classList.add("open");
    notePop.setAttribute("aria-hidden", "false");
  }
  function closeNote() {
    notePop.classList.remove("open");
    notePop.setAttribute("aria-hidden", "true");
  }
  $("#notePopClose").addEventListener("click", closeNote);
  notePop.addEventListener("click", (e) => { if (e.target === notePop) closeNote(); });

  // Sprinkle hidden secret triggers into existing copy.
  function plantSecrets() {
    // 1) hide a note behind the loader spark
    $(".loader-spark")?.addEventListener("click", () => showNote(CONFIG.secretNotes[0]));

    // 2) wrap a word in the hero copy
    const heroCopy = $(".hero-copy");
    if (heroCopy) {
      heroCopy.innerHTML = heroCopy.innerHTML.replace(
        "every day",
        '<span class="secret" data-note="1">every day</span>'
      );
    }
    // 3) the "More us" future line
    $(".future-us")?.classList.add("secret");
    $(".future-us")?.setAttribute("data-note", "2");

    // 4) the mean-list last line
    const meanLast = $(".mean-list li:last-child");
    meanLast?.classList.add("secret");
    meanLast?.setAttribute("data-note", "3");

    // 5) the finale heart
    $(".finale-spark")?.classList.add("secret");
    $(".finale-spark")?.setAttribute("data-note", "4");

    // delegate clicks
    document.addEventListener("click", (e) => {
      const s = e.target.closest(".secret");
      if (s && s.dataset.note != null) {
        const idx = (parseInt(s.dataset.note, 10) || 0) % CONFIG.secretNotes.length;
        showNote(CONFIG.secretNotes[idx]);
      }
    });
  }

  // Konami-ish easter egg: tap the title 5x quickly
  function setupTapEgg() {
    let taps = 0, last = 0;
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".section-title, .hero-line, .loader-title")) return;
      const now = Date.now();
      taps = (now - last < 700) ? taps + 1 : 1;
      last = now;
      if (taps >= 5) {
        taps = 0;
        burstConfetti();
        showToast("You found a hidden one 🤍 — you're my favorite person.");
      }
    });
  }

  // Idle easter egg: if they pause a while, drop a gentle note in console + toast
  function setupIdleEgg() {
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!loader.classList.contains("hide")) return;
        showToast("psst — tap the hearts and headings for secret notes ✨");
      }, 45000);
    };
    ["scroll", "click", "keydown", "touchstart"].forEach((ev) =>
      window.addEventListener(ev, reset, { passive: true })
    );
    reset();
    console.log("%c🤍 Hi. You're reading the console. That's very you. Secret: " + CONFIG.secretNotes[5],
      "color:#7a1f33;font-size:14px;");
  }

  /* ============================================================
     TOAST
     ============================================================ */
  let toastTimer;
  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 4200);
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    buildReasons();
    buildMemories();
    buildPlaylist();
    buildMap();
    buildScrapbook();
    startCounter();
    setupVoice();
    setupQuestion();
    plantSecrets();
    setupTapEgg();
    setupIdleEgg();
    observeReveals();
    onScroll();

    // re-observe any reveals added after build
    setTimeout(observeReveals, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
