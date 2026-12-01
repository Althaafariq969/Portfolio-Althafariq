(function () {
  "use strict";

  const PHOTO_KEY = "althaf_portfolio_photo_v1";
  const COMMENTS_KEY = "althaf_portfolio_comments_v1";
  const SEEDED_KEY = "althaf_portfolio_comments_seeded_v7";

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) {
      return;
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  /* ==================== ICONS ==================== */
  const icons = {
    spk: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    arr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    snd2: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    gh: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12.2c0 5.2 3.3 9.6 8 11.2.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.4 7.4 18.4 7.7 18.4 7.7c.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.7-1.6 8-6 8-11.2A11.7 11.7 0 0 0 12 .5Z"/></svg>',
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    mus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    code: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    proj: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    net: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  };

  document.querySelectorAll("[data-i]").forEach(function (el) {
    const key = el.getAttribute("data-i");
    if (icons[key]) {
      el.innerHTML = icons[key];
    }
  });

  /* ==================== FLOATING NAVBAR AUTO HIDE ==================== */
  const floatingNav = document.querySelector("nav");
  let lastScrollY = window.scrollY || 0;

  if (floatingNav) {
    window.addEventListener(
      "scroll",
      function () {
        const currentY = window.scrollY || 0;
        if (currentY <= 80) {
          floatingNav.classList.remove("nav-hidden");
        } else if (currentY > lastScrollY + 6) {
          floatingNav.classList.add("nav-hidden");
        } else if (currentY < lastScrollY - 6) {
          floatingNav.classList.remove("nav-hidden");
        }
        lastScrollY = currentY;
      },
      { passive: true },
    );
  }

  /* ==================== SCROLL REVEAL & STAGGER ==================== */
  const revealItems = document.querySelectorAll(".reveal-item");
  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            const ratio = entry.intersectionRatio;
            if (entry.isIntersecting && ratio >= 0.12) {
              entry.target.classList.add("is-visible");
            } else if (!entry.isIntersecting || ratio <= 0.03) {
              entry.target.classList.remove("is-visible");
            }
          });
        },
        { threshold: [0, 0.03, 0.12] },
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }
  }

  /* ==================== LIGHTWEIGHT CARD HOVER ==================== */
  document.querySelectorAll(".pc, .stat, .box").forEach(function (card) {
    card.classList.add("tilt-card");
  });

  /* ==================== SOUND TOGGLE & PLAYLIST MUTE SYNC ==================== */
  let efekSuaraAktif = true;
  const sndBtn = document.getElementById("snd");
  const spotifyDeckEl = document.querySelector(".spotify-deck");
  const spotifyIframeEl = document.getElementById("spotifyEmbed");

  function syncAudioMuteState() {
    if (sndBtn) {
      sndBtn.classList.toggle("off", !efekSuaraAktif);
      sndBtn.setAttribute(
        "aria-label",
        efekSuaraAktif ? "Matikan suara / mute playlist" : "Aktifkan suara",
      );
      sndBtn.setAttribute(
        "title",
        efekSuaraAktif ? "Mute playlist" : "Unmute playlist",
      );
    }

    if (spotifyDeckEl) {
      spotifyDeckEl.classList.toggle("is-muted", !efekSuaraAktif);
    }

    document.querySelectorAll("audio, video").forEach(function (mediaEl) {
      mediaEl.muted = !efekSuaraAktif;
    });

    if (!efekSuaraAktif && spotifyIframeEl) {
      showToast(
        "Mode mute aktif — klik Pause / volume di player Spotify untuk membisukan lagu",
      );
    } else if (efekSuaraAktif) {
      showToast("Suara aktif");
    }
  }

  if (sndBtn) {
    sndBtn.addEventListener("click", function () {
      efekSuaraAktif = !efekSuaraAktif;
      syncAudioMuteState();
    });
  }

  /* ==================== STARS & METEOR SHOWER ==================== */
  const canvas = document.getElementById("stars");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let stars = [];
  let meteors = [];
  let lastMeteorSpawn = 0;

  function initStars() {
    if (!canvas || !ctx) {
      return;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(
      140,
      Math.floor((canvas.width * canvas.height) / 11000),
    );
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.35,
        v: Math.random() * 0.22 + 0.04,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.035 + 0.01,
      });
    }
  }

  function spawnMeteor() {
    if (!canvas) {
      return;
    }
    const startX = Math.random() * (canvas.width * 0.9) + canvas.width * 0.08;
    const startY = Math.random() * (canvas.height * 0.32);
    const speed = Math.random() * 7.5 + 6.5;
    const angle = Math.PI * 0.22 + (Math.random() * 0.14 - 0.07);

    meteors.push({
      x: startX,
      y: startY,
      vx: -Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: Math.random() * 95 + 70,
      life: 0,
      maxLife: Math.random() * 32 + 34,
    });
  }

  function drawSpace(now) {
    if (!canvas || !ctx) {
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.speed;
      const alpha = 0.3 + Math.abs(Math.sin(s.phase)) * 0.7;
      ctx.fillStyle = "rgba(195, 222, 255, " + alpha.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      s.y += s.v;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
    }

    if (now - lastMeteorSpawn > 750 && meteors.length < 8) {
      spawnMeteor();
      lastMeteorSpawn = now;
    }

    for (let j = meteors.length - 1; j >= 0; j--) {
      const m = meteors[j];
      m.x += m.vx;
      m.y += m.vy;
      m.life += 1;

      const alpha = Math.max(0, 1 - m.life / m.maxLife);
      const tailX = m.x - m.vx * (m.len / 8);
      const tailY = m.y - m.vy * (m.len / 8);

      const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, "rgba(255, 255, 255, " + alpha + ")");
      grad.addColorStop(0.35, "rgba(115, 190, 255, " + alpha * 0.65 + ")");
      grad.addColorStop(1, "rgba(47, 107, 255, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.fillStyle = "rgba(225, 245, 255, " + alpha + ")";
      ctx.beginPath();
      ctx.arc(m.x, m.y, 2, 0, Math.PI * 2);
      ctx.fill();

      if (m.life >= m.maxLife || m.x < -160 || m.y > canvas.height + 160) {
        meteors.splice(j, 1);
      }
    }

    requestAnimationFrame(drawSpace);
  }

  window.addEventListener("resize", initStars);
  initStars();
  requestAnimationFrame(drawSpace);

  /* ==================== SAVED PHOTO (LANYARD & ABOUT) ==================== */
  const lanyardImg = document.getElementById("lanyardImg");
  const aboutImg = document.getElementById("aboutImg");
  const savedPhoto = localStorage.getItem(PHOTO_KEY);

  if (savedPhoto) {
    if (lanyardImg) {
      lanyardImg.src = savedPhoto;
    }
    if (aboutImg) {
      aboutImg.src = savedPhoto;
    }
  }

  /* ==================== DRAGGABLE LANYARD ==================== */
  const lw = document.getElementById("lw");
  const idc = document.getElementById("idc");
  const strap = document.getElementById("strap");

  if (lw && idc && strap) {
    let baseX = 0;
    let baseY = 135;
    let dx = 0;
    let dy = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;

    function layoutLanyard() {
      const w = lw.clientWidth || 340;
      const cardW = idc.offsetWidth || 300;
      const isMobile = window.innerWidth <= 900;
      baseX = Math.max(0, (w - cardW) / 2);
      baseY = isMobile ? 76 : 135;
      updateLanyardTransform(false);
    }

    function updateLanyardTransform(withReleaseTransition) {
      const x = baseX + dx;
      const y = baseY + dy;
      const tilt = Math.max(-14, Math.min(14, dx * 0.08));
      const tr = withReleaseTransition
        ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";

      idc.style.transition = tr;
      strap.style.transition = tr;

      idc.style.transform =
        "translate3d(" + x + "px, " + y + "px, 0) rotate(" + tilt + "deg)";

      const anchorX = (lw.clientWidth || 340) / 2;
      const targetX = x + (idc.offsetWidth || 300) / 2;
      const deltaX = targetX - anchorX;
      const deltaY = Math.max(40, y);
      const len = Math.hypot(deltaX, deltaY);
      const angle = (Math.atan2(deltaX, deltaY) * 180) / Math.PI;
      const strapHalfW = (strap.offsetWidth || 46) / 2;

      strap.style.transformOrigin = "50% 0%";
      strap.style.height = len + "px";
      strap.style.transform =
        "translate3d(" +
        (anchorX - strapHalfW) +
        "px, 0px, 0) rotate(" +
        -angle +
        "deg)";
    }

    idc.addEventListener("pointerdown", function (e) {
      dragging = true;
      startX = e.clientX - dx;
      startY = e.clientY - dy;
      idc.setPointerCapture(e.pointerId);
    });

    idc.addEventListener("pointermove", function (e) {
      if (!dragging) {
        return;
      }
      dx = Math.max(-90, Math.min(90, e.clientX - startX));
      dy = Math.max(-60, Math.min(110, e.clientY - startY));
      updateLanyardTransform(false);
    });

    function stopDrag() {
      if (!dragging) {
        return;
      }
      dragging = false;
      dx = 0;
      dy = 0;
      updateLanyardTransform(true);
    }

    idc.addEventListener("pointerup", stopDrag);
    idc.addEventListener("pointercancel", stopDrag);
    window.addEventListener("resize", layoutLanyard);
    layoutLanyard();
  }

  /* ==================== STATS COUNTER & GLITCH HEADINGS ==================== */
  const statEls = document.querySelectorAll("[data-c]");
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) {
      return;
    }
    statsAnimated = true;
    statEls.forEach(function (el) {
      const target = Number(el.getAttribute("data-c")) || 0;
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(target * p));
        if (p < 1) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    });
  }

  const statsSection = document.querySelector(".stats");
  if (statsSection && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStats();
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 },
    );
    io.observe(statsSection);
  } else {
    animateStats();
  }

  const glitchHeadings = document.querySelectorAll("h2.t");
  if (glitchHeadings.length && "IntersectionObserver" in window) {
    const glitchObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("gl");
            setTimeout(function () {
              entry.target.classList.remove("gl");
            }, 650);
          }
        });
      },
      { threshold: 0.5 },
    );
    glitchHeadings.forEach(function (h) {
      glitchObserver.observe(h);
    });
  }

  /* ==================== SPOTIFY PLAYLIST EMBED ==================== */
  const spotifyIframe = document.getElementById("spotifyEmbed");
  const toggleHeightBtn = document.getElementById("toggleEmbedHeight");
  let isCompactEmbed = false;

  if (toggleHeightBtn && spotifyIframe) {
    toggleHeightBtn.addEventListener("click", function () {
      isCompactEmbed = !isCompactEmbed;
      spotifyIframe.setAttribute("height", isCompactEmbed ? "152" : "352");
      toggleHeightBtn.textContent = isCompactEmbed ? "Full List" : "Compact";
      showToast(
        isCompactEmbed
          ? "Mode player Compact aktif"
          : "Mode playlist penuh aktif",
      );
    });
  }

  /* ==================== PORTFOLIO TABS ==================== */
  const tabButtons = document.querySelectorAll(".tabs button[data-tab]");
  const tabProjects = document.getElementById("tab-projects");
  const tabSkills = document.getElementById("tab-skills");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-tab");
      tabButtons.forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-tab") === target);
      });
      if (tabProjects) {
        tabProjects.hidden = target !== "projects";
      }
      if (tabSkills) {
        tabSkills.hidden = target !== "skills";
      }
    });
  });

  /* ==================== NAV ACTIVE LINK ON SCROLL ==================== */
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  const allSections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", function () {
    const pos = window.scrollY + 140;
    allSections.forEach(function (sec) {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (pos >= top && pos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle("on", link.getAttribute("href") === "#" + id);
        });
      }
    });
  });

  /* ==================== THE DIGITAL UNIVERSE (3S 0->100 + APERTURE) ==================== */
  (function runDigitalUniverse() {
    const preloader = document.getElementById("universePreloader");
    const uniCanvas = document.getElementById("universeCanvas");
    const percentEl = document.getElementById("universePercent");
    const statusEl = document.getElementById("universeStatus");

    if (!preloader || !percentEl) {
      return;
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function nowSafe(raw) {
      if (typeof raw === "number" && Number.isFinite(raw)) {
        return raw;
      }
      const perf = performance.now();
      return Number.isFinite(perf) ? perf : Date.now();
    }

    function clamp01(x) {
      return Math.max(0, Math.min(1, x));
    }

    function easeInOutCubic(t) {
      const c = clamp01(t);
      return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
    }

    const startMs = nowSafe(performance.now());
    const durationMs = prefersReduced ? 300 : 3000; // Pas 3 detik dari 0 ke 100
    const hardTimeoutMs = 4500;

    let revealStarted = false;
    let disposed = false;
    let rafHandle = 0;
    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let nodes = [];

    const uniCtx =
      uniCanvas && !prefersReduced
        ? uniCanvas.getContext("2d", { alpha: true })
        : null;

    function formatPct(num) {
      const safe = Number.isFinite(num) ? num : 0;
      const rounded = Math.max(0, Math.min(100, Math.round(safe)));
      return String(rounded).padStart(2, "0") + "%";
    }

    function resolveStatus(pct) {
      if (pct >= 100) {
        return "EXPERIENCE READY";
      }
      if (pct >= 75) {
        return "SYNCING EXPERIENCE";
      }
      if (pct >= 40) {
        return "INITIALIZING INTERFACE";
      }
      if (pct >= 12) {
        return "BUILDING DIGITAL UNIVERSE";
      }
      return "ESTABLISHING CONNECTION";
    }

    function seededUnit(seed) {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    }

    function buildField() {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (!uniCanvas || !uniCtx) {
        return;
      }

      uniCanvas.width = Math.floor(width * dpr);
      uniCanvas.height = Math.floor(height * dpr);
      uniCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isCompact = width < 640;
      const totalNodes = isCompact ? 38 : 72;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseOrbit = Math.min(width, height) * (isCompact ? 0.27 : 0.23);

      nodes = [];
      for (let i = 0; i < totalNodes; i++) {
        const u1 = seededUnit(i + 1);
        const u2 = seededUnit(i + 101);
        const u3 = seededUnit(i + 211);
        const u4 = seededUnit(i + 307);

        const plane = i % 5 === 0 ? 0.45 : i % 2 === 0 ? 0.78 : 1.15;
        const theta = (i / totalNodes) * Math.PI * 2 + (u1 - 0.5) * 0.35;
        const radialSpread = baseOrbit * (0.72 + u2 * 0.56);

        nodes.push({
          x: u1 * width,
          y: u2 * height,
          vx: (u3 - 0.5) * 0.3,
          vy: (u4 - 0.5) * 0.3,
          orbitX: cx + Math.cos(theta) * radialSpread,
          orbitY: cy + Math.sin(theta) * radialSpread * 0.86,
          phase: u3 * Math.PI * 2,
          twinkleSpeed: 0.015 + u4 * 0.025,
          radius: 0.75 + plane * 1.15,
          baseAlpha: 0.22 + plane * 0.36,
          depth: plane,
        });
      }
    }

    function drawApertureCore(cx, cy, activation, portalProgress) {
      if (!uniCtx || activation <= 0.01) {
        return;
      }

      const maxDim = Math.max(width, height);
      const baseR = Math.min(width, height) * 0.14;
      const radius =
        portalProgress > 0
          ? baseR + portalProgress * maxDim * 0.75
          : baseR * (0.75 + activation * 0.25);

      uniCtx.save();
      const grad = uniCtx.createRadialGradient(
        cx,
        cy,
        radius * 0.1,
        cx,
        cy,
        radius * 1.65,
      );
      grad.addColorStop(
        0,
        "rgba(154, 223, 255, " +
          (0.11 * activation * (1 - portalProgress * 0.6)).toFixed(3) +
          ")",
      );
      grad.addColorStop(
        0.55,
        "rgba(79, 163, 255, " +
          (0.06 * activation * (1 - portalProgress * 0.6)).toFixed(3) +
          ")",
      );
      grad.addColorStop(1, "rgba(79, 163, 255, 0)");

      uniCtx.fillStyle = grad;
      uniCtx.beginPath();
      uniCtx.arc(cx, cy, radius * 1.65, 0, Math.PI * 2);
      uniCtx.fill();

      uniCtx.strokeStyle =
        "rgba(154, 223, 255, " +
        (0.24 * activation * (1 - portalProgress * 0.7)).toFixed(3) +
        ")";
      uniCtx.lineWidth = 1;
      uniCtx.beginPath();
      uniCtx.arc(cx, cy, radius, 0, Math.PI * 2);
      uniCtx.stroke();

      const innerR = radius * 0.66;
      uniCtx.strokeStyle =
        "rgba(79, 163, 255, " +
        (0.18 * activation * (1 - portalProgress * 0.7)).toFixed(3) +
        ")";
      uniCtx.beginPath();
      uniCtx.arc(cx, cy, innerR, 0, Math.PI * 2);
      uniCtx.stroke();
      uniCtx.restore();
    }

    function renderUniverse(pctNorm, portalT) {
      if (!uniCtx) {
        return;
      }

      uniCtx.clearRect(0, 0, width, height);

      pointerOffsetX += (targetPointerX - pointerOffsetX) * 0.06;
      pointerOffsetY += (targetPointerY - pointerOffsetY) * 0.06;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const constellationPull = clamp01((pctNorm - 0.1) / 0.85);
      const coreActivation = clamp01((pctNorm - 0.3) / 0.65);
      const maxLink = Math.min(
        138,
        Math.max(88, Math.min(width, height) * 0.16),
      );

      uniCtx.save();
      if (portalT > 0) {
        const outerR = Math.hypot(width, height) * 0.65;
        const holeR = Math.max(4, portalT * outerR);
        uniCtx.beginPath();
        uniCtx.rect(0, 0, width, height);
        uniCtx.arc(cx, cy, holeR, 0, Math.PI * 2, true);
        uniCtx.clip("evenodd");
      }

      drawApertureCore(cx, cy, coreActivation, portalT);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.phase += n.twinkleSpeed;

        const driftX = Math.cos(n.phase) * 0.25 * n.depth;
        const driftY = Math.sin(n.phase * 0.85) * 0.25 * n.depth;

        const goalX = n.orbitX + pointerOffsetX * n.depth;
        const goalY = n.orbitY + pointerOffsetY * n.depth;

        const pullForce = 0.002 + constellationPull * 0.014;
        n.vx = n.vx * 0.94 + (goalX - n.x) * pullForce + driftX * 0.04;
        n.vy = n.vy * 0.94 + (goalY - n.y) * pullForce + driftY * 0.04;

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -16) n.x = width + 16;
        if (n.x > width + 16) n.x = -16;
        if (n.y < -16) n.y = height + 16;
        if (n.y > height + 16) n.y = -16;

        const twinkle = 0.75 + Math.sin(n.phase) * 0.25;
        const alpha = n.baseAlpha * twinkle * (1 - portalT * 0.65);

        uniCtx.fillStyle =
          "rgba(182, 226, 255, " + Math.max(0, alpha).toFixed(3) + ")";
        uniCtx.beginPath();
        uniCtx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        uniCtx.fill();
      }

      if (constellationPull > 0.04 && portalT < 0.85) {
        uniCtx.lineWidth = 0.8;
        const linkFade = constellationPull * (1 - portalT);
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          if (a.depth < 0.6) {
            continue;
          }
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            if (b.depth < 0.6) {
              continue;
            }
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < maxLink * maxLink) {
              const dist = Math.sqrt(d2);
              const edgeAlpha = (1 - dist / maxLink) * 0.22 * linkFade;
              uniCtx.strokeStyle =
                "rgba(79, 163, 255, " + edgeAlpha.toFixed(3) + ")";
              uniCtx.beginPath();
              uniCtx.moveTo(a.x, a.y);
              uniCtx.lineTo(b.x, b.y);
              uniCtx.stroke();
            }
          }
        }
      }

      uniCtx.restore();
    }

    function releaseScrollLock() {
      document.documentElement.classList.remove("du-locked");
      document.body.classList.remove("du-loading");
    }

    function teardown() {
      if (disposed) {
        return;
      }
      disposed = true;
      window.removeEventListener("resize", buildField);
      window.removeEventListener("pointermove", handlePointer);
      window.clearTimeout(safetyHandle);
      if (rafHandle) {
        cancelAnimationFrame(rafHandle);
        rafHandle = 0;
      }
    }

    function beginPortalExit() {
      if (revealStarted) {
        return;
      }
      revealStarted = true;
      percentEl.textContent = "100%";
      if (statusEl) {
        statusEl.textContent = "EXPERIENCE READY";
      }

      if (prefersReduced) {
        releaseScrollLock();
        preloader.classList.add("is-opening", "is-complete");
        preloader.hidden = true;
        teardown();
        return;
      }

      const exitStart = nowSafe(performance.now());
      const holdMs = 180;
      const openDurationMs = 620;

      function animatePortal(now) {
        if (disposed) {
          return;
        }
        const elapsed = Math.max(0, nowSafe(now) - exitStart);
        if (elapsed < holdMs) {
          renderUniverse(1, 0);
          rafHandle = requestAnimationFrame(animatePortal);
          return;
        }

        const t = easeInOutCubic((elapsed - holdMs) / openDurationMs);

        if (t >= 0.05) {
          preloader.classList.add("is-opening");
          releaseScrollLock();
        }
        if (t >= 0.6) {
          preloader.classList.add("is-complete");
        }

        renderUniverse(1, t);

        if (t < 1) {
          rafHandle = requestAnimationFrame(animatePortal);
        } else {
          preloader.classList.add("is-complete");
          preloader.hidden = true;
          teardown();
        }
      }

      rafHandle = requestAnimationFrame(animatePortal);
    }

    function handlePointer(e) {
      targetPointerX = (e.clientX / Math.max(width, 1) - 0.5) * -26;
      targetPointerY = (e.clientY / Math.max(height, 1) - 0.5) * -26;
    }

    preloader.hidden = false;
    preloader.classList.remove("is-opening", "is-complete");
    document.documentElement.classList.add("du-locked");
    document.body.classList.add("du-loading");
    percentEl.textContent = "00%";
    if (statusEl) {
      statusEl.textContent = "ESTABLISHING CONNECTION";
    }

    buildField();
    window.addEventListener("resize", buildField, { passive: true });
    window.addEventListener("pointermove", handlePointer, { passive: true });

    const safetyHandle = window.setTimeout(beginPortalExit, hardTimeoutMs);

    function loop(now) {
      if (revealStarted || disposed) {
        return;
      }

      const elapsed = Math.max(0, nowSafe(now) - startMs);
      // Linier pelan dari 0 ke 100 selama 3000ms (3 detik)
      const linearProgress = clamp01(elapsed / durationMs);
      const displayInt = Math.max(
        0,
        Math.min(100, Math.floor(linearProgress * 100)),
      );

      percentEl.textContent = formatPct(displayInt);
      if (statusEl) {
        const nextStatus = resolveStatus(displayInt);
        if (statusEl.textContent !== nextStatus) {
          statusEl.textContent = nextStatus;
        }
      }

      renderUniverse(linearProgress, 0);

      if (elapsed >= durationMs) {
        percentEl.textContent = "100%";
        if (statusEl) {
          statusEl.textContent = "EXPERIENCE READY";
        }
        beginPortalExit();
        return;
      }

      rafHandle = requestAnimationFrame(loop);
    }

    rafHandle = requestAnimationFrame(loop);
  })();
  /* ==================== ULTRA REALISTIC 3D EARTH EXPERIENCE ==================== */
  (function initUltraEarthExperience() {
    const sectionEl = document.getElementById("earth-experience");
    const sceneWrapEl = document.getElementById("earthScene");
    const canvasHostEl = document.getElementById("earthCanvas");

    if (!sectionEl || !sceneWrapEl || !canvasHostEl) {
      return;
    }

    const scrollCueLink = sectionEl.querySelector(".earth-scroll");
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let isVisible = false;
    let isDisposed = false;
    let rafId = 0;

    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    let targetHover = 0;
    let smoothHover = 0;

    let isDragging = false;
    let lastX = 0;
    let dragVelocityY = 0;

    let targetScrollP = 0;
    let smoothScrollP = 0;

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function hash(x, y) {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }

    function noise2D(x, y) {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);

      return lerp(
        lerp(hash(ix, iy), hash(ix + 1, iy), ux),
        lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), ux),
        uy,
      );
    }

    function fbm3D(nx, ny, nz, octaves) {
      let val = 0;
      let amp = 0.5;
      let freq = 1;
      for (let i = 0; i < octaves; i++) {
        const n1 = noise2D(
          nx * freq + nz * 0.65 * freq,
          ny * freq + nx * 0.4 * freq,
        );
        const n2 = noise2D(
          nz * freq - ny * 0.55 * freq,
          ny * freq + nz * 0.35 * freq,
        );
        val += amp * (n1 * 0.65 + n2 * 0.35);
        freq *= 2.05;
        amp *= 0.5;
      }
      return val;
    }

    function buildHighResEarthMaps() {
      const width = 1024;
      const height = 512;

      const dayCanvas = document.createElement("canvas");
      dayCanvas.width = width;
      dayCanvas.height = height;
      const dayCtx = dayCanvas.getContext("2d");

      const nightCanvas = document.createElement("canvas");
      nightCanvas.width = width;
      nightCanvas.height = height;
      const nightCtx = nightCanvas.getContext("2d");

      const cloudsCanvas = document.createElement("canvas");
      cloudsCanvas.width = width;
      cloudsCanvas.height = height;
      const cloudsCtx = cloudsCanvas.getContext("2d");

      const bumpCanvas = document.createElement("canvas");
      bumpCanvas.width = width;
      bumpCanvas.height = height;
      const bumpCtx = bumpCanvas.getContext("2d");

      const dayImg = dayCtx.createImageData(width, height);
      const nightImg = nightCtx.createImageData(width, height);
      const cloudsImg = cloudsCtx.createImageData(width, height);
      const bumpImg = bumpCtx.createImageData(width, height);

      for (let y = 0; y < height; y++) {
        const v = y / (height - 1);
        const lat = (v - 0.5) * Math.PI;
        const cosLat = Math.cos(lat);
        const sinLat = Math.sin(lat);
        const polar = Math.pow(Math.abs(v - 0.5) * 2, 3.4);

        for (let x = 0; x < width; x++) {
          const u = x / width;
          const lon = u * Math.PI * 2;

          const sx = Math.cos(lon) * cosLat;
          const sy = sinLat;
          const sz = Math.sin(lon) * cosLat;

          const continentBase = fbm3D(
            sx * 2.1 + 3.2,
            sy * 2.1 - 1.4,
            sz * 2.1 + 2.7,
            4,
          );
          const ridgeDetail = fbm3D(
            sx * 7.5 - 2.1,
            sy * 7.5 + 4.3,
            sz * 7.5 - 5.2,
            3,
          );
          const elev = continentBase * 0.82 + ridgeDetail * 0.18;

          const idx = (y * width + x) * 4;
          const coastLevel = 0.525;

          let dr, dg, db;
          let bumpVal = 20;
          let cityIntensity = 0;

          if (elev > coastLevel) {
            const hNorm = clamp((elev - coastLevel) / 0.25, 0, 1);
            const aridFactor = clamp(
              1 - Math.abs(Math.abs(lat) - 0.42) * 3.1,
              0,
              1,
            );
            dr = Math.round(lerp(lerp(28, 76, aridFactor), 132, hNorm));
            dg = Math.round(lerp(lerp(56, 70, aridFactor), 144, hNorm));
            db = Math.round(lerp(lerp(72, 68, aridFactor), 162, hNorm));
            bumpVal = Math.round(lerp(110, 255, hNorm));

            const cluster = noise2D(
              u * 96 + ridgeDetail * 6,
              v * 48 - continentBase * 5,
            );
            const microGrid = hash(Math.floor(u * 340), Math.floor(v * 170));
            if (hNorm < 0.65 && cluster > 0.66 && microGrid > 0.56) {
              cityIntensity = clamp((cluster - 0.66) * 4.2, 0, 1);
            }
          } else {
            const seaNorm = clamp(elev / coastLevel, 0, 1);
            const shelf = Math.pow(seaNorm, 2.2);
            dr = Math.round(lerp(5, 24, shelf));
            dg = Math.round(lerp(16, 86, shelf));
            db = Math.round(lerp(42, 168, shelf));
            bumpVal = Math.round(lerp(12, 54, shelf));
          }

          if (polar > 0.58) {
            const ice = clamp((polar - 0.58) / 0.42, 0, 1) * 0.72;
            dr = Math.round(lerp(dr, 212, ice));
            dg = Math.round(lerp(dg, 232, ice));
            db = Math.round(lerp(db, 252, ice));
            cityIntensity *= 1 - ice;
          }

          dayImg.data[idx] = dr;
          dayImg.data[idx + 1] = dg;
          dayImg.data[idx + 2] = db;
          dayImg.data[idx + 3] = 255;

          bumpImg.data[idx] = bumpVal;
          bumpImg.data[idx + 1] = bumpVal;
          bumpImg.data[idx + 2] = bumpVal;
          bumpImg.data[idx + 3] = 255;

          const glow = cityIntensity > 0 ? Math.pow(cityIntensity, 1.35) : 0;
          nightImg.data[idx] = Math.round(clamp(glow * 255, 0, 255));
          nightImg.data[idx + 1] = Math.round(clamp(glow * 206, 0, 255));
          nightImg.data[idx + 2] = Math.round(
            clamp(glow * 145 + glow * 75, 0, 255),
          );
          nightImg.data[idx + 3] = 255;

          const swirlWarp = fbm3D(
            sx * 3.4 - 4.1,
            sy * 3.4 + 2.2,
            sz * 3.4 - 1.8,
            3,
          );
          const cloudNoise = fbm3D(
            sx * 4.6 + swirlWarp * 1.15,
            sy * 4.8 - swirlWarp * 0.85,
            sz * 4.6 + swirlWarp * 0.95,
            4,
          );
          const cloudAlpha =
            cloudNoise > 0.555
              ? Math.round(clamp((cloudNoise - 0.555) / 0.25, 0, 1) * 210)
              : 0;

          cloudsImg.data[idx] = 228;
          cloudsImg.data[idx + 1] = 240;
          cloudsImg.data[idx + 2] = 255;
          cloudsImg.data[idx + 3] = cloudAlpha;
        }
      }

      dayCtx.putImageData(dayImg, 0, 0);
      nightCtx.putImageData(nightImg, 0, 0);
      cloudsCtx.putImageData(cloudsImg, 0, 0);
      bumpCtx.putImageData(bumpImg, 0, 0);

      return { dayCanvas, nightCanvas, cloudsCanvas, bumpCanvas };
    }

    function updateScrollProgress() {
      if (reducedMotion) {
        targetScrollP = 0;
        sectionEl.style.setProperty("--earth-scroll-progress", "0");
        sectionEl.style.setProperty("--earth-scroll-scale", "1");
        sectionEl.style.setProperty("--earth-scroll-y", "0px");
        sectionEl.style.setProperty("--earth-hud-opacity", "1");
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.18;
      const end = -rect.height * 0.62;
      targetScrollP = clamp(
        (start - rect.top) / Math.max(1, start - end),
        0,
        1,
      );
    }

    function applyScrollCssVars() {
      if (reducedMotion) {
        return;
      }
      smoothScrollP = lerp(smoothScrollP, targetScrollP, 0.09);

      const scale = 1 - smoothScrollP * 0.14;
      const translateY = -smoothScrollP * 40;
      const hudOpacity = clamp(
        1 - Math.pow(smoothScrollP, 1.35) * 0.72,
        0.22,
        1,
      );

      sectionEl.style.setProperty(
        "--earth-scroll-progress",
        smoothScrollP.toFixed(4),
      );
      sectionEl.style.setProperty("--earth-scroll-scale", scale.toFixed(4));
      sectionEl.style.setProperty(
        "--earth-scroll-y",
        translateY.toFixed(2) + "px",
      );
      sectionEl.style.setProperty("--earth-hud-opacity", hudOpacity.toFixed(4));
    }

    function updatePointerNorm(clientX, clientY) {
      const rect = sceneWrapEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const radius = Math.max(120, Math.min(rect.width, rect.height) * 0.5);

      targetPointerX = clamp((clientX - cx) / radius, -1.35, 1.35);
      targetPointerY = clamp((clientY - cy) / radius, -1.35, 1.35);

      const dist = Math.hypot(clientX - cx, clientY - cy);
      targetHover = dist <= radius * 0.78 ? 1 : 0;
    }

    function initThreeScene() {
      const THREE = window.THREE;
      if (!THREE || !THREE.WebGLRenderer) {
        return null;
      }

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          premultipliedAlpha: true,
          powerPreference: "high-performance",
        });
      } catch (e) {
        return null;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
      }

      canvasHostEl.innerHTML = "";
      canvasHostEl.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      const baseCamZ = 4.35;
      camera.position.set(0, 0, baseCamZ);

      const planetSystem = new THREE.Group();
      planetSystem.position.set(0, 0, 0);
      planetSystem.rotation.z = THREE.MathUtils.degToRad(-14);
      scene.add(planetSystem);

      const maps = buildHighResEarthMaps();

      const dayTex = new THREE.CanvasTexture(maps.dayCanvas);
      dayTex.wrapS = THREE.RepeatWrapping;
      dayTex.wrapT = THREE.ClampToEdgeWrapping;
      dayTex.anisotropy = 4;
      if (THREE.SRGBColorSpace) dayTex.colorSpace = THREE.SRGBColorSpace;

      const nightTex = new THREE.CanvasTexture(maps.nightCanvas);
      nightTex.wrapS = THREE.RepeatWrapping;
      nightTex.wrapT = THREE.ClampToEdgeWrapping;
      nightTex.anisotropy = 4;
      if (THREE.SRGBColorSpace) nightTex.colorSpace = THREE.SRGBColorSpace;

      const cloudsTex = new THREE.CanvasTexture(maps.cloudsCanvas);
      cloudsTex.wrapS = THREE.RepeatWrapping;
      cloudsTex.wrapT = THREE.ClampToEdgeWrapping;
      cloudsTex.anisotropy = 4;
      if (THREE.SRGBColorSpace) cloudsTex.colorSpace = THREE.SRGBColorSpace;

      const sunDir = new THREE.Vector3(0.42, 0.34, 0.84).normalize();

      const earthGeo = new THREE.SphereGeometry(1.14, 72, 72);
      const earthMat = new THREE.ShaderMaterial({
        uniforms: {
          uDayMap: { value: dayTex },
          uNightMap: { value: nightTex },
          uCloudsMap: { value: cloudsTex },
          uSunDir: { value: sunDir },
          uCloudSpin: { value: 0 },
          uHoverBoost: { value: 0 },
          uRimColor: { value: new THREE.Color(0x4fa3ff) },
          uRimBright: { value: new THREE.Color(0xbce4ff) },
        },
        vertexShader: [
          "varying vec2 vUv;",
          "varying vec3 vWorldNormal;",
          "varying vec3 vViewDir;",
          "void main() {",
          "  vUv = uv;",
          "  vec4 worldPos = modelMatrix * vec4(position, 1.0);",
          "  vWorldNormal = normalize(mat3(modelMatrix) * normal);",
          "  vViewDir = normalize(cameraPosition - worldPos.xyz);",
          "  gl_Position = projectionMatrix * viewMatrix * worldPos;",
          "}",
        ].join("\n"),
        fragmentShader: [
          "uniform sampler2D uDayMap;",
          "uniform sampler2D uNightMap;",
          "uniform sampler2D uCloudsMap;",
          "uniform vec3 uSunDir;",
          "uniform float uCloudSpin;",
          "uniform float uHoverBoost;",
          "uniform vec3 uRimColor;",
          "uniform vec3 uRimBright;",
          "varying vec2 vUv;",
          "varying vec3 vWorldNormal;",
          "varying vec3 vViewDir;",
          "void main() {",
          "  vec3 n = normalize(vWorldNormal);",
          "  vec3 v = normalize(vViewDir);",
          "  float ndotl = dot(n, normalize(uSunDir));",
          "  float dayMix = smoothstep(-0.22, 0.45, ndotl);",
          "  float twilight = exp(-pow((ndotl + 0.04) * 5.0, 2.0));",
          "  vec3 dayCol = texture2D(uDayMap, vUv).rgb;",
          "  vec2 cloudUv = vec2(fract(vUv.x + uCloudSpin), vUv.y);",
          "  vec4 cloudSample = texture2D(uCloudsMap, cloudUv);",
          "  vec3 litDay = mix(dayCol * (0.76 + 0.38 * dayMix), cloudSample.rgb * (0.86 + 0.32 * dayMix), cloudSample.a * 0.75);",
          "  vec3 nightCol = texture2D(uNightMap, vUv).rgb * (1.1 + 0.25 * uHoverBoost);",
          "  float nightMask = smoothstep(0.16, -0.34, ndotl);",
          "  vec3 baseSurface = mix(nightCol * 0.82 + dayCol * 0.12, litDay, dayMix);",
          "  baseSurface += uRimColor * twilight * 0.12;",
          "  float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.1);",
          "  float sunSideRim = smoothstep(-0.4, 0.8, ndotl);",
          "  vec3 rimCol = mix(uRimColor, uRimBright, fresnel * 0.72);",
          "  float rimStrength = fresnel * (0.35 + 0.62 * sunSideRim + 0.16 * uHoverBoost);",
          "  vec3 finalCol = baseSurface + rimCol * rimStrength + nightCol * nightMask * 0.2;",
          "  gl_FragColor = vec4(finalCol, 1.0);",
          "}",
        ].join("\n"),
      });

      const earthMesh = new THREE.Mesh(earthGeo, earthMat);
      planetSystem.add(earthMesh);

      const cloudGeo = new THREE.SphereGeometry(1.158, 60, 60);
      const cloudMat = new THREE.MeshPhongMaterial({
        map: cloudsTex,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
      });
      const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      planetSystem.add(cloudMesh);

      const atmoGeo = new THREE.SphereGeometry(1.28, 56, 56);
      const atmoMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        uniforms: {
          uInner: { value: new THREE.Color(0x9adfff) },
          uOuter: { value: new THREE.Color(0x1d4ed8) },
          uHover: { value: 0 },
        },
        vertexShader: [
          "varying vec3 vNormal;",
          "void main() {",
          "  vNormal = normalize(normalMatrix * normal);",
          "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
          "}",
        ].join("\n"),
        fragmentShader: [
          "uniform vec3 uInner;",
          "uniform vec3 uOuter;",
          "uniform float uHover;",
          "varying vec3 vNormal;",
          "void main() {",
          "  float rim = pow(clamp(0.68 + vNormal.z, 0.0, 1.0), 3.6);",
          "  vec3 col = mix(uOuter, uInner, rim);",
          "  gl_FragColor = vec4(col, rim * (0.58 + uHover * 0.16));",
          "}",
        ].join("\n"),
      });
      const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
      planetSystem.add(atmoMesh);

      const ringGroup = new THREE.Group();
      ringGroup.position.set(0, 0, 0);
      ringGroup.rotation.set(
        THREE.MathUtils.degToRad(68),
        THREE.MathUtils.degToRad(10),
        THREE.MathUtils.degToRad(-10),
      );
      scene.add(ringGroup);

      const ringGeo = new THREE.RingGeometry(1.5, 1.514, 128);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x6cb8ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringGroup.add(ringMesh);

      const innerOrbitCount = 56;
      const innerOrbitAngles = new Float32Array(innerOrbitCount);
      const innerOrbitRadii = new Float32Array(innerOrbitCount);
      const innerOrbitY = new Float32Array(innerOrbitCount);
      const innerOrbitPos = new Float32Array(innerOrbitCount * 3);

      for (let i = 0; i < innerOrbitCount; i++) {
        innerOrbitAngles[i] = hash(i + 1, 7.3) * Math.PI * 2;
        innerOrbitRadii[i] = 1.4 + hash(i + 1, 19.1) * 0.18;
        innerOrbitY[i] = (hash(i + 1, 37.7) - 0.5) * 0.12;
      }

      const innerOrbitGeo = new THREE.BufferGeometry();
      innerOrbitGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(innerOrbitPos, 3),
      );
      const innerOrbitPoints = new THREE.Points(
        innerOrbitGeo,
        new THREE.PointsMaterial({
          color: 0xbfe4ff,
          size: 0.032,
          transparent: true,
          opacity: 0.75,
          depthWrite: false,
        }),
      );
      ringGroup.add(innerOrbitPoints);

      const outerOrbitCount = 40;
      const outerOrbitAngles = new Float32Array(outerOrbitCount);
      const outerOrbitRadii = new Float32Array(outerOrbitCount);
      const outerOrbitY = new Float32Array(outerOrbitCount);
      const outerOrbitPos = new Float32Array(outerOrbitCount * 3);

      for (let i = 0; i < outerOrbitCount; i++) {
        outerOrbitAngles[i] = hash(i + 80, 13.7) * Math.PI * 2;
        outerOrbitRadii[i] = 1.64 + hash(i + 80, 29.4) * 0.24;
        outerOrbitY[i] = (hash(i + 80, 53.1) - 0.5) * 0.2;
      }

      const outerOrbitGeo = new THREE.BufferGeometry();
      outerOrbitGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(outerOrbitPos, 3),
      );
      const outerOrbitPoints = new THREE.Points(
        outerOrbitGeo,
        new THREE.PointsMaterial({
          color: 0x4fa3ff,
          size: 0.025,
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
        }),
      );
      ringGroup.add(outerOrbitPoints);

      scene.add(new THREE.AmbientLight(0x09142e, 0.85));
      const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.8);
      dirLight.position.copy(sunDir).multiplyScalar(5);
      scene.add(dirLight);

      let elapsed = 0;

      function updateOrbitBuffer(angles, radii, yArr, posArr, dtSpeed) {
        for (let i = 0; i < angles.length; i++) {
          angles[i] += dtSpeed;
          const r = radii[i];
          posArr[i * 3] = Math.cos(angles[i]) * r;
          posArr[i * 3 + 1] = yArr[i];
          posArr[i * 3 + 2] = Math.sin(angles[i]) * r;
        }
      }

      function handleResize() {
        const rect = canvasHostEl.getBoundingClientRect();
        const boxSize = Math.max(
          220,
          Math.round(Math.min(rect.width || 460, rect.height || 460)),
        );
        camera.aspect = 1;
        camera.updateProjectionMatrix();
        renderer.setSize(boxSize, boxSize, false);
      }

      function animate() {
        if (isDisposed) {
          return;
        }

        applyScrollCssVars();

        if (!isVisible) {
          rafId = 0;
          return;
        }

        elapsed += reducedMotion ? 0 : 0.016;

        smoothPointerX = lerp(smoothPointerX, targetPointerX, 0.065);
        smoothPointerY = lerp(smoothPointerY, targetPointerY, 0.065);
        smoothHover = lerp(smoothHover, targetHover, 0.08);

        if (!isDragging) {
          dragVelocityY *= 0.94;
        }

        const baseSpin = reducedMotion ? 0 : 0.0021;
        earthMesh.rotation.y +=
          baseSpin + dragVelocityY + smoothPointerX * 0.003;
        cloudMesh.rotation.y += baseSpin * 1.28 + dragVelocityY * 1.15;
        earthMat.uniforms.uCloudSpin.value = elapsed * 0.014;
        earthMat.uniforms.uHoverBoost.value = smoothHover;
        atmoMat.uniforms.uHover.value = smoothHover;

        planetSystem.position.x = lerp(
          planetSystem.position.x,
          smoothPointerX * 0.04,
          0.07,
        );
        planetSystem.position.y = lerp(
          planetSystem.position.y,
          -smoothPointerY * 0.04,
          0.07,
        );
        planetSystem.rotation.x = lerp(
          planetSystem.rotation.x,
          smoothPointerY * 0.16,
          0.07,
        );

        if (!reducedMotion) {
          updateOrbitBuffer(
            innerOrbitAngles,
            innerOrbitRadii,
            innerOrbitY,
            innerOrbitPos,
            0.0042,
          );
          updateOrbitBuffer(
            outerOrbitAngles,
            outerOrbitRadii,
            outerOrbitY,
            outerOrbitPos,
            -0.0021,
          );
          innerOrbitGeo.attributes.position.needsUpdate = true;
          outerOrbitGeo.attributes.position.needsUpdate = true;
          ringGroup.rotation.z += 0.0005;
        }

        const scrollDepthZ = reducedMotion ? 0 : smoothScrollP * 0.35;
        camera.position.x = lerp(
          camera.position.x,
          smoothPointerX * 0.08,
          0.055,
        );
        camera.position.y = lerp(
          camera.position.y,
          -smoothPointerY * 0.08,
          0.055,
        );
        camera.position.z = lerp(
          camera.position.z,
          baseCamZ + scrollDepthZ - smoothHover * 0.1,
          0.06,
        );
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      }

      handleResize();
      window.addEventListener("resize", handleResize, { passive: true });
      animate();

      return function resumeLoop() {
        if (!rafId && !isDisposed) {
          rafId = requestAnimationFrame(animate);
        }
      };
    }

    let resumeRender = null;

    function startEarth() {
      if (!resumeRender) {
        resumeRender = initThreeScene();
      } else if (isVisible) {
        resumeRender();
      }
    }

    if (window.THREE) {
      startEarth();
    } else {
      window.addEventListener(
        "load",
        function () {
          startEarth();
        },
        { once: true },
      );
    }

    sceneWrapEl.addEventListener(
      "pointermove",
      function (e) {
        if (reducedMotion) {
          return;
        }
        updatePointerNorm(e.clientX, e.clientY);
        if (isDragging) {
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          dragVelocityY = clamp(dx * 0.0045, -0.045, 0.045);
        }
      },
      { passive: true },
    );

    canvasHostEl.addEventListener("pointerdown", function (e) {
      if (reducedMotion) {
        return;
      }
      isDragging = true;
      lastX = e.clientX;
      if (canvasHostEl.setPointerCapture) {
        canvasHostEl.setPointerCapture(e.pointerId);
      }
    });

    function stopDrag() {
      isDragging = false;
    }

    canvasHostEl.addEventListener("pointerup", stopDrag);
    canvasHostEl.addEventListener("pointercancel", stopDrag);

    sceneWrapEl.addEventListener("pointerleave", function () {
      isDragging = false;
      targetPointerX = 0;
      targetPointerY = 0;
      targetHover = 0;
    });

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();

    if (scrollCueLink) {
      scrollCueLink.addEventListener("click", function (e) {
        const aboutTarget = document.getElementById("about");
        if (aboutTarget) {
          e.preventDefault();
          aboutTarget.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              updateScrollProgress();
              startEarth();
            }
          });
        },
        { threshold: 0.01 },
      );
      observer.observe(sectionEl);
    } else {
      isVisible = true;
      startEarth();
    }

    window.addEventListener("pagehide", function () {
      isDisposed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
  })();

  /* ==================== PROJECT DETAIL MODAL ==================== */
  const projectDetails = {
    sawitgo: {
      tag: "DIRECTORY WEB",
      title: "SawitGo",
      img: "image/sawit.png",
      desc: "Website direktori dan layanan perkebunan kelapa sawit multi-halaman dengan struktur semantik, tata letak responsif, dan navigasi antar-halaman yang rapi.",
      stack: ["HTML5", "CSS3", "Vercel"],
      link: "https://sawitgo.vercel.app/",
    },
    ereport: {
      tag: "ACADEMIC SYSTEM",
      title: "E-Report Althafariq",
      img: "image/e-report.png",
      desc: "Aplikasi pelaporan digital berbasis web dengan tampilan bersih, alur data terstruktur, dan responsivitas yang nyaman diakses dari berbagai ukuran layar.",
      stack: ["HTML5", "CSS3", "Vanilla JS"],
      link: "https://e-report-althafariq.vercel.app/",
    },
    eduspace: {
      tag: "LEARNING PORTAL · KELOMPOK 3",
      title: "EduSpace",
      img: "image/edu.png",
      desc: "Portal edukasi dan produktivitas kelas 10 bersama Ghassan dan Fairuz yang mencakup landing page, katalog 9 modul, mini quiz timer, dan study tracker.",
      stack: ["HTML5", "CSS3", "Vanilla JS"],
      link: "https://eduspace-kelompok3.vercel.app/",
    },
  };

  const projectModal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const modalImg = document.getElementById("modalImg");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalStack = document.getElementById("modalStack");
  const modalLink = document.getElementById("modalLink");
  const copyModalLinkBtn = document.getElementById("copyModalLink");
  let activeProjectUrl = "";

  function openProjectModal(projectKey) {
    const data = projectDetails[projectKey];
    if (!data || !projectModal) {
      return;
    }

    activeProjectUrl = data.link;
    if (modalImg) {
      modalImg.src = data.img;
      modalImg.alt = "Preview " + data.title;
    }
    if (modalTag) {
      modalTag.textContent = data.tag;
    }
    if (modalTitle) {
      modalTitle.textContent = data.title;
    }
    if (modalDesc) {
      modalDesc.textContent = data.desc;
    }
    if (modalLink) {
      modalLink.href = data.link;
    }
    if (modalStack) {
      modalStack.innerHTML = data.stack
        .map(function (tech) {
          return "<span>" + escapeHtml(tech) + "</span>";
        })
        .join("");
    }

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeModalBtn) {
      closeModalBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) {
      return;
    }
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-open-modal");
      openProjectModal(key);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeProjectModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeProjectModal);
  }
  if (copyModalLinkBtn) {
    copyModalLinkBtn.addEventListener("click", function () {
      if (!activeProjectUrl) {
        return;
      }
      copyTextSafe(activeProjectUrl, "Link projek berhasil disalin");
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });

  /* ==================== CONTACT FORM ==================== */
  const contactForm = document.getElementById("contactForm");
  const cName = document.getElementById("cName");
  const cEmail = document.getElementById("cEmail");
  const cMsg = document.getElementById("cMsg");
  const contactReceipt = document.getElementById("contactReceipt");

  if (contactForm && cName && cEmail && cMsg) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const namaVal = cName.value.trim();
      const emailVal = cEmail.value.trim();
      const pesanVal = cMsg.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (!namaVal) {
        showToast("Isi nama kamu dulu ya");
        cName.focus();
        return;
      }
      if (!emailValid) {
        showToast("Format email belum valid");
        cEmail.focus();
        return;
      }
      if (!pesanVal) {
        showToast("Tulis pesan kamu terlebih dahulu");
        cMsg.focus();
        return;
      }

      if (contactReceipt) {
        contactReceipt.hidden = false;
        contactReceipt.innerHTML =
          "<strong>Ringkasan Pesan Siap Dikirim</strong>" +
          "<div><b>Dari:</b> " +
          escapeHtml(namaVal) +
          " (" +
          escapeHtml(emailVal) +
          ")</div>" +
          "<p>" +
          escapeHtml(pesanVal) +
          "</p>";
      }

      contactForm.reset();
      showToast("Pesan dicatat — terima kasih sudah menghubungi");
    });
  }

  /* ==================== GUESTBOOK / KOMENTAR ==================== */
  const commentForm = document.getElementById("commentForm");
  const cmName = document.getElementById("cmName");
  const cmText = document.getElementById("cmText");
  const cmAvatar = document.getElementById("cmAvatar");
  const cmAvatarName = document.getElementById("cmAvatarName");
  const commentSearch = document.getElementById("commentSearch");
  const commentSuggestions = document.getElementById("commentSuggestions");
  const commentListEl = document.getElementById("list");
  const loadMoreBtn = document.getElementById("loadMore");

  let pendingAvatarDataUrl = "";
  let visibleCommentCount = 4;
  let allComments = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "A")
      .trim()
      .split(/\s+/);
    const first = parts[0] ? parts[0][0] : "A";
    const second = parts[1] ? parts[1][0] : "";
    return (first + second).toUpperCase();
  }

  function loadComments() {
    try {
      const raw = localStorage.getItem(COMMENTS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    } catch (err) {
      // Abaikan error storage
    }

    if (!localStorage.getItem(SEEDED_KEY)) {
      const initialComments = [
        {
          id: "seed-1",
          name: "Ghassan",
          text: "Katalog 9 modul di EduSpace jalan mulus, lanjut terus eksplorasi UI & JS-nya.",
          time: "Nov 2026",
          avatar: "",
        },
        {
          id: "seed-2",
          name: "Fairuz",
          text: "Study tracker sama alur halamannya rapi, transisi 3D Earth-nya juga kerasa hidup.",
          time: "Nov 2026",
          avatar: "",
        },
      ];
      localStorage.setItem(SEEDED_KEY, "1");
      saveComments(initialComments);
      return initialComments;
    }

    return [];
  }

  function saveComments(list) {
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(list));
    } catch (err) {
      showToast("Penyimpanan browser penuh — komentar tampil di sesi ini");
    }
  }

  function getFilteredComments() {
    const q = commentSearch ? commentSearch.value.trim().toLowerCase() : "";
    if (!q) {
      return allComments;
    }
    return allComments.filter(function (item) {
      return (
        item.name.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
      );
    });
  }

  function renderSuggestions() {
    if (!commentSuggestions || !commentSearch) {
      return;
    }
    const q = commentSearch.value.trim().toLowerCase();
    if (!q) {
      commentSuggestions.hidden = true;
      commentSuggestions.innerHTML = "";
      return;
    }

    const uniqueNames = [];
    allComments.forEach(function (c) {
      if (
        c.name.toLowerCase().includes(q) &&
        !uniqueNames.some(function (n) {
          return n.toLowerCase() === c.name.toLowerCase();
        })
      ) {
        uniqueNames.push(c.name);
      }
    });

    if (!uniqueNames.length) {
      commentSuggestions.hidden = true;
      commentSuggestions.innerHTML = "";
      return;
    }

    commentSuggestions.hidden = false;
    commentSuggestions.innerHTML = uniqueNames
      .slice(0, 5)
      .map(function (name) {
        return (
          '<button type="button" class="cm-sug-chip" data-pick-name="' +
          escapeHtml(name) +
          '">' +
          escapeHtml(name) +
          "</button>"
        );
      })
      .join("");

    commentSuggestions
      .querySelectorAll("[data-pick-name]")
      .forEach(function (chip) {
        chip.addEventListener("click", function () {
          commentSearch.value = chip.getAttribute("data-pick-name") || "";
          renderComments();
          renderSuggestions();
        });
      });
  }

  function renderComments() {
    if (!commentListEl) {
      return;
    }
    const filtered = getFilteredComments();
    const slice = filtered.slice(0, visibleCommentCount);

    if (!slice.length) {
      commentListEl.innerHTML =
        '<p class="cm-empty">Belum ada komentar yang cocok.</p>';
    } else {
      commentListEl.innerHTML = slice
        .map(function (item) {
          const avatarHtml = item.avatar
            ? '<img src="' +
              item.avatar +
              '" alt="Avatar ' +
              escapeHtml(item.name) +
              '" class="cm-ava-img" />'
            : '<span class="cm-ava-init">' +
              escapeHtml(getInitials(item.name)) +
              "</span>";

          return (
            '<article class="cm-card"><div class="cm-head">' +
            avatarHtml +
            "<div><strong>" +
            escapeHtml(item.name) +
            "</strong><small>" +
            escapeHtml(item.time) +
            "</small></div></div><p>" +
            escapeHtml(item.text) +
            "</p></article>"
          );
        })
        .join("");
    }

    if (loadMoreBtn) {
      loadMoreBtn.hidden = filtered.length <= visibleCommentCount;
    }
  }

  if (cmAvatar && cmAvatarName) {
    cmAvatar.addEventListener("change", function () {
      const file = cmAvatar.files && cmAvatar.files[0];
      if (!file) {
        pendingAvatarDataUrl = "";
        cmAvatarName.textContent = "Belum ada avatar dipilih";
        return;
      }

      if (file.size > 300 * 1024) {
        showToast("Ukuran avatar maksimal 300KB");
        cmAvatar.value = "";
        pendingAvatarDataUrl = "";
        cmAvatarName.textContent = "File melebihi 300KB";
        return;
      }

      const reader = new FileReader();
      reader.onload = function () {
        pendingAvatarDataUrl =
          typeof reader.result === "string" ? reader.result : "";
        cmAvatarName.textContent = file.name;
      };
      reader.readAsDataURL(file);
    });
  }

  if (commentForm && cmName && cmText) {
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nama = cmName.value.trim();
      const isi = cmText.value.trim();

      if (!nama) {
        showToast("Nama komentar belum diisi");
        cmName.focus();
        return;
      }
      if (!isi) {
        showToast("Isi komentar belum ditulis");
        cmText.focus();
        return;
      }

      const nowLabel = new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      allComments.unshift({
        id: "cm-" + Date.now(),
        name: nama,
        text: isi,
        time: nowLabel,
        avatar: pendingAvatarDataUrl,
      });

      saveComments(allComments);
      renderComments();
      renderSuggestions();

      commentForm.reset();
      pendingAvatarDataUrl = "";
      if (cmAvatarName) {
        cmAvatarName.textContent = "Belum ada avatar dipilih";
      }
      showToast("Komentar berhasil diposting");
    });
  }

  if (commentSearch) {
    commentSearch.addEventListener("input", function () {
      renderComments();
      renderSuggestions();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      visibleCommentCount += 4;
      renderComments();
    });
  }

  allComments = loadComments();
  renderComments();

  /* ==================== FLOATING ACTIONS, PROGRESS & CURSOR ==================== */
  const copyHandleBtn = document.getElementById("copyHandleBtn");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const scrollProgressEl = document.getElementById("scrollProgress");
  const cursorGlowEl = document.getElementById("cursorGlow");

  function copyTextSafe(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg);
        })
        .catch(function () {
          showToast("Handle: " + text);
        });
    } else {
      showToast("Handle: " + text);
    }
  }

  if (copyHandleBtn) {
    copyHandleBtn.addEventListener("click", function () {
      copyTextSafe("@Althaafariq969", "Handle @Althaafariq969 disalin");
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function updateScrollBar() {
    if (!scrollProgressEl) {
      return;
    }
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio =
      docHeight > 0 ? Math.max(0, Math.min(1, window.scrollY / docHeight)) : 0;
    scrollProgressEl.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }

  window.addEventListener("scroll", updateScrollBar, { passive: true });
  window.addEventListener("resize", updateScrollBar, { passive: true });
  updateScrollBar();

  if (
    cursorGlowEl &&
    window.matchMedia &&
    window.matchMedia("(pointer: fine)").matches
  ) {
    window.addEventListener(
      "pointermove",
      function (e) {
        cursorGlowEl.style.transform =
          "translate3d(" + e.clientX + "px, " + e.clientY + "px, 0)";
        cursorGlowEl.classList.add("is-active");
      },
      { passive: true },
    );
  }
})();

/* preloader.js
   Dimuat TANPA defer, tepat setelah markup #universePreloader,
   jadi hitungan mulai detik pertama dan tidak ikut macet oleh script berat. */
(function () {
  "use strict";

  var root = document.documentElement;
  var pre = document.getElementById("universePreloader");
  var pctEl = document.getElementById("universePercent");
  var statusEl = document.getElementById("universeStatus");
  var cv = document.getElementById("universeCanvas");

  function markDone() {
    root.classList.remove("du-locked");
    root.classList.add("du-done");
    window.dispatchEvent(new Event("du:done"));
  }

  if (!pre || !pctEl) {
    markDone();
    return;
  }

  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DURATION = reduced ? 500 : 2600;
  var ctx = cv && !reduced ? cv.getContext("2d") : null;
  var W = 0;
  var H = 0;
  var nodes = [];
  var STATUS = [
    [0, "ESTABLISHING CONNECTION"],
    [12, "BUILDING DIGITAL UNIVERSE"],
    [40, "INITIALIZING INTERFACE"],
    [75, "SYNCING EXPERIENCE"],
    [100, "EXPERIENCE READY"],
  ];

  root.classList.add("du-locked");

  function setup() {
    W = window.innerWidth;
    H = window.innerHeight;
    if (!ctx) return;
    var d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.floor(W * d);
    cv.height = Math.floor(H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    var n = W < 640 ? 32 : 60;
    nodes = [];
    for (var i = 0; i < n; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 0.8 + Math.random() * 1.4,
      });
    }
  }
  setup();
  window.addEventListener("resize", setup, { passive: true });

  function draw(p) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2;
    var cy = H / 2;
    var link = Math.max(90, Math.min(W, H) * 0.16);
    var R = Math.min(W, H) * 0.14 * (0.7 + 0.3 * p);
    var g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.7);
    g.addColorStop(0, "rgba(154,223,255," + 0.14 * p + ")");
    g.addColorStop(1, "rgba(79,163,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.7, 0, 6.2832);
    ctx.fill();
    ctx.strokeStyle = "rgba(154,223,255," + 0.28 * p + ")";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 6.2832);
    ctx.stroke();

    var i, j, a, b;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      a.vx = (a.vx + (cx - a.x) * 0.00002 * p) * 0.995;
      a.vy = (a.vy + (cy - a.y) * 0.00002 * p) * 0.995;
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < -10) a.x = W + 10;
      else if (a.x > W + 10) a.x = -10;
      if (a.y < -10) a.y = H + 10;
      else if (a.y > H + 10) a.y = -10;
      ctx.fillStyle = "rgba(182,226,255,0.7)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, 6.2832);
      ctx.fill();
    }

    ctx.lineWidth = 0.8;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j];
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < link * link) {
          ctx.strokeStyle =
            "rgba(79,163,255," +
            (1 - Math.sqrt(d2) / link) * 0.22 * (0.3 + p) +
            ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  function label(n) {
    var s = STATUS[0][1];
    for (var k = 0; k < STATUS.length; k++) {
      if (n >= STATUS[k][0]) s = STATUS[k][1];
    }
    return s;
  }

  var shown = 0;
  var t0 = 0;
  var lastLabel = "";
  var finished = false;

  function ease(t) {
    return 0.5 - 0.5 * Math.cos(Math.PI * t);
  }

  function finish() {
    if (finished) return;
    finished = true;
    window.removeEventListener("resize", setup);
    setTimeout(
      function () {
        pre.classList.add("is-opening");
        root.classList.remove("du-locked");
        setTimeout(function () {
          pre.hidden = true;
          markDone();
        }, 650);
      },
      reduced ? 0 : 250,
    );
  }

  function frame(now) {
    if (!t0) t0 = now;
    var target = Math.round(100 * ease(Math.min(1, (now - t0) / DURATION)));
    // Maksimal +1 per frame: setiap angka 1,2,3,...,100 pasti tampil, tidak ada yang loncat.
    if (shown < target) shown++;

    pctEl.textContent = (shown < 10 ? "0" : "") + shown + "%";
    if (statusEl) {
      var l = label(shown);
      if (l !== lastLabel) {
        statusEl.textContent = l;
        lastLabel = l;
      }
    }

    draw(shown / 100);

    if (shown >= 100) {
      finish();
      return;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
