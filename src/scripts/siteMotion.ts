import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { initWorldShader, type WorldController } from "./worldShader";
import { soundEngine } from "./soundEngine";

gsap.registerPlugin(ScrollTrigger);

let globalInitialized = false;
let world: WorldController = { setMode() {}, setScrollProgress() {}, warp() {} };
let lenis: Lenis | null = null;
let currentLang: "en" | "bn" = "en";
let pageTriggers: ScrollTrigger[] = [];
let clockInterval: number | null = null;

const dhakaClockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
});

function renderClocks() {
  const clockEls = document.querySelectorAll<HTMLElement>("[data-bd-clock]");
  if (clockEls.length === 0) return;
  const t = dhakaClockFmt.format(new Date());
  const prefix = currentLang === "bn" ? "বাংলাদেশ সময়" : "Bangladesh";
  clockEls.forEach((el) => {
    el.textContent = `${prefix} · ${t}`;
  });
}

function applyLanguage(lang: "en" | "bn", save = true) {
  currentLang = lang;
  document.documentElement.lang = lang;
  if (save) {
    try {
      localStorage.setItem("ismail-portfolio-lang", lang);
    } catch (_) {}
  }

  document.querySelectorAll<HTMLElement>("[data-en][data-bn]").forEach((el) => {
    const val = lang === "bn" ? el.dataset.bn : el.dataset.en;
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-placeholder-en][data-placeholder-bn]").forEach((el) => {
    const val = lang === "bn" ? el.dataset.placeholderBn : el.dataset.placeholderEn;
    if (typeof val === "string") el.placeholder = val;
  });

  document.querySelectorAll<HTMLButtonElement>("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("bg-[var(--text)]", active);
    btn.classList.toggle("text-[var(--bg)]", active);
    btn.classList.toggle("text-[var(--text-2)]", !active);
  });

  renderClocks();
}

function toggleTheme(clientX?: number, clientY?: number) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const current = document.documentElement.dataset.mode === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  document.getElementById("theme-toggle-icon")?.classList.toggle("is-flipped");
  soundEngine.playSwitch();

  const apply = () => {
    document.documentElement.dataset.mode = next;
    world.setMode(next);
    world.warp(clientX, clientY, 0.72);
    try {
      localStorage.setItem("ismail-portfolio-mode", next);
    } catch (_) {}
  };

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (doc.startViewTransition && !reducedMotion.matches) {
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${clientX ?? window.innerWidth / 2}px`);
    root.style.setProperty("--theme-y", `${clientY ?? window.innerHeight / 2}px`);
    root.classList.add("is-theme-switching");
    const vt = doc.startViewTransition(apply);
    vt.finished.finally(() => {
      root.classList.remove("is-theme-switching");
    });
  } else {
    apply();
  }
}

function triggerReplayIntro() {
  soundEngine.playSwitch();
  const w = window as Window & { __replayPortfolioIntro?: () => void };
  const introEl = document.getElementById("jute-intro");
  if (introEl?.isConnected && typeof w.__replayPortfolioIntro === "function") {
    w.__replayPortfolioIntro();
  } else {
    try {
      sessionStorage.removeItem("ismail-intro-seen");
    } catch (_) {}
    window.location.href = "/?intro=1";
  }
}

function initGlobalOnce() {
  if (globalInitialized) return;
  globalInitialized = true;

  soundEngine.unlock();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const worldCanvas = document.getElementById("world-canvas") as HTMLCanvasElement | null;
  world = initWorldShader(worldCanvas);

  // Global tap ripple + micro sparks + subtle Web Audio tap + mobile drawer outside-click close
  document.addEventListener("pointerdown", (e) => {
    const rawTarget = e.target as HTMLElement | null;
    const mobileMenu = document.getElementById("mobile-nav-drawer");
    if (mobileMenu && !mobileMenu.hidden && !rawTarget?.closest("header")) {
      mobileMenu.hidden = true;
      document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
    }

    const target = rawTarget?.closest(".btn-tactile, .card-tactile") as HTMLElement | null;
    if (target) soundEngine.playTap();
    if (reducedMotion.matches) return;

    if (target) {
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.5;
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      target.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 650);
    }

    if (document.body.classList.contains("is-entered")) {
      world.warp(e.clientX, e.clientY, target ? 0.48 : 0.26);
      const count = target ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = (target ? 26 : 18) + Math.random() * 18;
        const spark = document.createElement("span");
        spark.className = "tap-spark";
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty("--sx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty("--sy", `${(Math.sin(angle) * dist).toFixed(1)}px`);
        document.body.appendChild(spark);
        window.setTimeout(() => spark.remove(), 550);
      }
    }
  });

  // Persistent Kinetic Custom Cursor
  if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
    const cursor = document.getElementById("kinetic-cursor");
    const ring = cursor?.querySelector<HTMLElement>(".cursor-ring");
    const dot = cursor?.querySelector<HTMLElement>(".cursor-dot");
    if (cursor && ring && dot) {
      let tx = window.innerWidth / 2;
      let ty = window.innerHeight / 2;
      let rx = tx;
      let ry = ty;

      window.addEventListener(
        "pointermove",
        (e) => {
          tx = e.clientX;
          ty = e.clientY;
          cursor.classList.add("is-active");
          const interactive = (e.target as HTMLElement | null)?.closest("a, button, [role='button'], [data-tilt]");
          cursor.classList.toggle("is-hover", Boolean(interactive));
        },
        { passive: true }
      );
      window.addEventListener("pointerdown", () => cursor.classList.add("is-down"), { passive: true });
      window.addEventListener("pointerup", () => cursor.classList.remove("is-down"), { passive: true });
      document.addEventListener("pointerleave", () => cursor.classList.remove("is-active", "is-down"));

      const tick = () => {
        rx += (tx - rx) * 0.18;
        ry += (ty - ry) * 0.18;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        dot.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  // Global reading progress + Lenis smooth scroll
  const updateProgress = () => {
    const progressBar = document.getElementById("reading-progress");
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
    world.setScrollProgress(pct);
  };
  window.addEventListener("scroll", updateProgress, { passive: true });

  if (!reducedMotion.matches && window.matchMedia("(min-width: 768px)").matches) {
    lenis = new Lenis({ syncTouch: false, lerp: 0.1 });
    gsap.ticker.add((time) => {
      if (lenis) lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateProgress();
    });
  }

  // Intro audio & shader hooks
  window.addEventListener("portfolio:rope-tug", () => {
    soundEngine.playTug();
  });
  window.addEventListener("portfolio:entered", () => {
    soundEngine.playDoorOpen();
    world.warp(window.innerWidth / 2, window.innerHeight / 2, 1.25);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
      updateProgress();
    }, 300);
  });

  // Global Ctrl+K / Cmd+K & Escape handler
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("portfolio:toggle-cmd"));
      return;
    }
    if (e.key === "Escape") {
      const palette = document.getElementById("cmd-palette");
      if (palette && !palette.hidden) {
        window.dispatchEvent(new CustomEvent("portfolio:close-cmd"));
        return;
      }
      const mobileMenu = document.getElementById("mobile-nav-drawer");
      const menuBtn = document.getElementById("mobile-menu-btn");
      if (mobileMenu && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    }
  });
}

function initPageBindings() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Reset Lenis scroll cleanly on soft page navigation so elements never freeze mid-scroll
  if (!window.location.hash && lenis) {
    lenis.scrollTo(0, { immediate: true });
  }

  // Handle smart intro skip on ClientRouter soft navigation back to Home (/)
  const introEl = document.getElementById("jute-intro");
  if (introEl) {
    const forceIntro = new URLSearchParams(window.location.search).get("intro") === "1";
    let alreadySeen = false;
    try {
      alreadySeen = !forceIntro && sessionStorage.getItem("ismail-intro-seen") === "1";
    } catch (_) {}
    if (alreadySeen) {
      introEl.hidden = true;
      document.body.classList.remove("intro-locked");
      document.body.classList.add("is-entered");
    }
  }

  // Sync saved language, placeholders & live clock on every page load
  try {
    const saved = localStorage.getItem("ismail-portfolio-lang");
    applyLanguage(saved === "bn" ? "bn" : "en", false);
  } catch (_) {
    applyLanguage("en", false);
  }
  const mode = document.documentElement.dataset.mode === "light" ? "light" : "dark";
  world.setMode(mode);

  // Language buttons (guarded against duplicate binding)
  document.querySelectorAll<HTMLButtonElement>("[data-lang-btn]").forEach((btn) => {
    if (btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", (e) => {
      const lang = btn.dataset.langBtn === "bn" ? "bn" : "en";
      if (lang === currentLang) return;
      applyLanguage(lang, true);
      soundEngine.playSwitch();
      world.warp(e.clientX, e.clientY, 0.45);
      ScrollTrigger.refresh();
    });
  });

  // Theme toggle button (guarded against duplicate binding)
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn && !themeBtn.dataset.bound) {
    themeBtn.dataset.bound = "1";
    themeBtn.addEventListener("click", (e) => {
      toggleTheme(e.clientX, e.clientY);
    });
  }

  // Replay intro button
  const replayBtn = document.getElementById("replay-intro-btn");
  if (replayBtn && !replayBtn.dataset.bound) {
    replayBtn.dataset.bound = "1";
    replayBtn.addEventListener("click", triggerReplayIntro);
  }

  // Mobile nav drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-nav-drawer");
  if (menuBtn && mobileMenu && !menuBtn.dataset.bound) {
    menuBtn.dataset.bound = "1";
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Command Palette wiring
  const palette = document.getElementById("cmd-palette");
  const panel = document.getElementById("cmd-panel");
  const input = document.getElementById("cmd-input") as HTMLInputElement | null;
  const closeBtn = document.getElementById("cmd-close-btn");
  const items = Array.from(document.querySelectorAll<HTMLButtonElement>(".cmd-item"));

  const openCmd = () => {
    if (!palette || !panel) return;
    palette.hidden = false;
    requestAnimationFrame(() => {
      palette.classList.remove("opacity-0");
      panel.classList.remove("scale-95");
    });
    if (input) {
      input.value = "";
      input.dispatchEvent(new Event("input"));
      window.setTimeout(() => input.focus(), 40);
    }
    soundEngine.playSwitch();
  };

  const closeCmd = () => {
    if (!palette || !panel || palette.hidden) return;
    palette.classList.add("opacity-0");
    panel.classList.add("scale-95");
    window.setTimeout(() => {
      palette.hidden = true;
      const openBtn = document.getElementById("open-cmd-btn") as HTMLButtonElement | null;
      if (openBtn && openBtn.offsetParent !== null) openBtn.focus();
    }, 180);
  };

  const openCmdBtn = document.getElementById("open-cmd-btn");
  if (openCmdBtn && !openCmdBtn.dataset.bound) {
    openCmdBtn.dataset.bound = "1";
    openCmdBtn.addEventListener("click", openCmd);
  }

  if (palette && !palette.dataset.bound) {
    palette.dataset.bound = "1";
    closeBtn?.addEventListener("click", closeCmd);
    palette.addEventListener("click", (e) => {
      if (e.target === palette) closeCmd();
    });

    input?.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((btn) => {
        const hay = `${btn.dataset.cmdSearch || ""} ${btn.textContent || ""}`.toLowerCase();
        btn.style.display = !q || hay.includes(q) ? "" : "none";
      });
    });

    input?.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCmd();
      if (e.key === "Enter") {
        const firstVisible = items.find((b) => b.style.display !== "none");
        firstVisible?.click();
      }
    });

    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        const href = btn.dataset.cmdHref;
        const action = btn.dataset.cmdAction;
        closeCmd();
        if (href) {
          window.location.href = href;
          return;
        }
        if (action === "theme") toggleTheme();
        else if (action === "lang") {
          applyLanguage(currentLang === "en" ? "bn" : "en", true);
          soundEngine.playSwitch();
          ScrollTrigger.refresh();
        } else if (action === "email") {
          navigator.clipboard?.writeText("ismailhossainq08@gmail.com").catch(() => {});
          soundEngine.playTap();
        } else if (action === "intro") {
          triggerReplayIntro();
        }
      });
    });
  }

  const onToggleCmd = () => {
    if (!palette) return;
    if (palette.hidden) openCmd();
    else closeCmd();
  };
  const onCloseCmd = () => closeCmd();
  window.addEventListener("portfolio:toggle-cmd", onToggleCmd);
  window.addEventListener("portfolio:close-cmd", onCloseCmd);
  document.addEventListener(
    "astro:before-swap",
    () => {
      window.removeEventListener("portfolio:toggle-cmd", onToggleCmd);
      window.removeEventListener("portfolio:close-cmd", onCloseCmd);
    },
    { once: true }
  );

  // Portrait Direct / Studio Switcher
  const heroImg = document.getElementById("hero-portrait-img") as HTMLImageElement | null;
  const heroWrap = document.getElementById("hero-portrait-wrap");
  const portraitBtns = document.querySelectorAll<HTMLButtonElement>(".portrait-switch");
  if (heroImg && portraitBtns.length > 0) {
    portraitBtns.forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const src = btn.dataset.portraitSrc;
        const isDirect = btn.dataset.portraitKind === "direct";
        if (!src || heroImg.getAttribute("src") === src) return;
        soundEngine.playSwitch();
        heroImg.style.opacity = "0.25";
        window.setTimeout(() => {
          heroImg.src = src;
          heroImg.style.opacity = "1";
          if (heroWrap) {
            heroWrap.classList.toggle("bg-[#f2eee6]", isDirect);
            heroWrap.classList.toggle("p-2", isDirect);
          }
        }, 140);
        portraitBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-[var(--text)]", active);
          b.classList.toggle("text-[var(--bg)]", active);
          b.classList.toggle("text-[var(--text-2)]", !active);
        });
      });
    });
  }

  // Copy Email buttons
  document.querySelectorAll<HTMLButtonElement>("[data-copy-email]").forEach((btn) => {
    if (btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    const icon = btn.querySelector<HTMLElement>("[data-copy-icon]");
    const label = btn.querySelector<HTMLElement>("[data-copy-label]");
    let resetTimer: number | null = null;
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copyEmail || "";
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {}
      soundEngine.playSwitch();
      if (icon) {
        icon.textContent = "✓";
        icon.classList.remove("icon-pop");
        void icon.offsetWidth;
        icon.classList.add("icon-pop");
      }
      if (label) {
        label.textContent = currentLang === "bn" ? "ইমেইল কপি হয়েছে" : "Email copied";
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (icon) icon.textContent = "⧉";
        if (label) label.textContent = email;
        resetTimer = null;
      }, 1800);
    });
  });

  // Project Category Filter Tabs (/projects) — reveals matching cards immediately without requiring scroll
  const filterBtns = document.querySelectorAll<HTMLButtonElement>("[data-filter-btn]");
  const projectCards = document.querySelectorAll<HTMLElement>("[data-project-card]");
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const key = btn.dataset.filterBtn || "all";
        soundEngine.playSwitch();
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-selected", String(active));
          b.className = `filter-btn btn-tactile whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium ${
            active
              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
              : "border-[var(--line)] bg-[var(--bg-soft)] text-[var(--text-2)] hover:text-[var(--text)]"
          }`;
        });
        const shown: HTMLElement[] = [];
        projectCards.forEach((c) => {
          const show = key === "all" || c.dataset.projectCard === key;
          c.style.display = show ? "" : "none";
          if (show) shown.push(c);
        });
        if (shown.length > 0) {
          if (reducedMotion.matches) {
            shown.forEach((c) => {
              c.style.opacity = "1";
              c.style.transform = "";
            });
          } else {
            gsap.to(shown, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.28,
              ease: "power2.out",
              overwrite: true
            });
          }
        }
        ScrollTrigger.refresh();
      });
    });
  }

  // Case Study Gallery Thumbnail Switcher (/projects/[slug])
  const caseMainImg = document.getElementById("case-main-img") as HTMLImageElement | null;
  const caseThumbs = document.querySelectorAll<HTMLButtonElement>("[data-case-thumb]");
  if (caseMainImg && caseThumbs.length > 0) {
    caseThumbs.forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const src = btn.dataset.caseThumb;
        if (!src) return;
        soundEngine.playSwitch();
        caseMainImg.style.opacity = "0.25";
        window.setTimeout(() => {
          caseMainImg.src = src;
          caseMainImg.style.opacity = "1";
        }, 120);
        caseThumbs.forEach((t) => {
          const active = t === btn;
          t.setAttribute("aria-pressed", String(active));
          t.classList.toggle("border-[var(--accent)]", active);
          t.classList.toggle("border-white/15", !active);
          t.classList.toggle("opacity-70", !active);
        });
      });
    });
  }

  // Quick Message Form on /contact
  const msgForm = document.getElementById("quick-msg-form") as HTMLFormElement | null;
  if (msgForm && !msgForm.dataset.bound) {
    msgForm.dataset.bound = "1";
    msgForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("msg-name") as HTMLInputElement | null)?.value.trim() || "Visitor";
      const topic = (document.getElementById("msg-topic") as HTMLInputElement | null)?.value.trim() || "Portfolio Inquiry";
      const body = (document.getElementById("msg-body") as HTMLTextAreaElement | null)?.value.trim() || "";
      const subject = encodeURIComponent(`[Portfolio] ${topic} from ${name}`);
      const content = encodeURIComponent(`Hi Ismail,\n\n${body}\n\n${name}`);
      const status = document.getElementById("msg-status");
      if (status) {
        status.textContent = currentLang === "bn" ? "ইমেইল অ্যাপ খুলছে..." : "Opening your email app...";
        status.classList.remove("hidden");
      }
      soundEngine.playSwitch();
      window.location.href = `mailto:ismailhossainq08@gmail.com?subject=${subject}&body=${content}`;
    });
  }

  // Live Bangladesh Clock interval
  if (clockInterval) window.clearInterval(clockInterval);
  renderClocks();
  clockInterval = window.setInterval(renderClocks, 30000);

  // Magnetic & 3D Tilt per page
  if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      if (el.dataset.magBound === "1") return;
      el.dataset.magBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        el.style.transform = `translate3d(${(dx * 10).toFixed(2)}px, ${(dy * 8).toFixed(2)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });

    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      if (el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 10;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  // Clean up old ScrollTriggers and attach fresh page reveals
  pageTriggers.forEach((t) => t.kill());
  pageTriggers = [];

  if (!reducedMotion.matches) {
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
      const tw = gsap.fromTo(
        el,
        { y: 32, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          ease: "power3.out",
          delay: i < 2 ? 0.06 * i : 0,
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true
          }
        }
      );
      if (tw.scrollTrigger) pageTriggers.push(tw.scrollTrigger);
    });

    const heroPortrait = document.getElementById("hero-portrait-img");
    if (heroPortrait) {
      const tw = gsap.to(heroPortrait, {
        yPercent: -4,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });
      if (tw.scrollTrigger) pageTriggers.push(tw.scrollTrigger);
    }

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }
}

export function initSiteMotion() {
  initGlobalOnce();
  document.addEventListener("astro:page-load", initPageBindings);
}
