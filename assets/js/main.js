/**
 * Mateo Cioppa :: Portfolio Client Script
 * Hardened Ambient 3D Core, Telemetry UI & Interactive Lab Controls
 */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Mobile Menu Navigation (with Escape + resize cleanup)
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("site-nav");
  const closeNav = () => {
    if (!menuBtn || !nav) return;
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "Close" : "Menu";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        closeNav();
        menuBtn.focus();
      }
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 860 && nav.classList.contains("open")) {
          closeNav();
        }
      },
      { passive: true }
    );
  }

  // 3. Smooth Anchor Scrolling with Offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      let targetEl = null;
      try {
        targetEl = document.querySelector(targetId);
      } catch {
        return;
      }
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: reducedMotion ? "auto" : "smooth"
        });
      }
    });
  });

  // 4. ScrollSpy & Top Reading Progress Bar (rAF-throttled)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  const progressBar = document.getElementById("scroll-progress");

  const updateScrollUI = () => {
    const scrollMid = window.scrollY + window.innerHeight * 0.35;
    let active = null;
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollMid) active = sec.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${active}`);
    });

    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }
  };

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  updateScrollUI();

  // 5. Scroll Reveal Observer (progressive enhancement)
  const revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || typeof IntersectionObserver === "undefined") {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    try {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    } catch {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 6. Natural Human Typewriter Line
  const typeTarget = document.getElementById("type-line-text");
  const phrases = [
    "Cybersecurity, AppSec & Linux Systems · UNLP",
    "18 months architecting & securing OrbitUp (800+ users)",
    "OverTheWire Bandit (0–33) & Natas (0–33) · 100% completed",
    "HTB Starting Point (13/13) & TryHackMe AoC 2026 (Days 2–12)",
    "Python stdlib security CLI suite + unittest CI"
  ];

  if (typeTarget) {
    if (reducedMotion) {
      typeTarget.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = () => {
        const current = phrases[phraseIndex];
        typeTarget.textContent = deleting
          ? current.slice(0, Math.max(0, charIndex - 1))
          : current.slice(0, Math.min(current.length, charIndex + 1));

        charIndex += deleting ? -1 : 1;

        if (!deleting && charIndex >= current.length) {
          deleting = true;
          setTimeout(tick, 2000);
        } else if (deleting && charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 450);
        } else {
          setTimeout(tick, deleting ? 22 : 44);
        }
      };
      tick();
    }
  }

  // 7. Interactive CLI Terminal Switcher (cyber-portfolio)
  const cliCmdEl = document.getElementById("cli-cmd");
  const cliOutEl = document.getElementById("cli-out");
  const cliCopyBtn = document.getElementById("cli-copy-btn");
  const cliTabs = document.querySelectorAll("[data-cli-tab]");

  const cliSamples = Object.freeze({
    ssh: {
      cmd: "python3 python/01_ssh_log_parser.py python/data/sample_auth.log",
      out: [
        "Total failed attempts: 6",
        "",
        "Top IPs:",
        "  203.0.113.15       -> 3 intentos",
        "  198.51.100.4       -> 2 intentos",
        "  192.0.2.88         -> 1 intentos",
        "",
        "Top users:",
        "  ubuntu             -> 2 intentos",
        "  admin              -> 1 intentos",
        "  root               -> 1 intentos",
        "[+] Reported: attacks.json"
      ].join("\n")
    },
    hash: {
      cmd: "python3 python/02_hash_integrity.py python/data/sample_auth.log cbcdaa2ef7da4f3d...",
      out: [
        "SHA-256: cbcdaa2ef7da4f3d79242a50f24c92d52d658a09054b0e81d11b40e2cfe5e832",
        "[OK] Match"
      ].join("\n")
    },
    subnet: {
      cmd: "python3 python/03_subnet_calculator.py 192.168.10.42/24",
      out: [
        "CIDR Block      : 192.168.10.0/24 (IPv4)",
        "Network Address : 192.168.10.0",
        "Subnet Mask     : 255.255.255.0",
        "Wildcard Mask   : 0.0.0.255",
        "Broadcast       : 192.168.10.255",
        "Usable Range    : 192.168.10.1 - 192.168.10.254",
        "Usable Hosts    : 254 / 256 total",
        "Private Range   : Yes"
      ].join("\n")
    },
    scan: {
      cmd: "python3 python/04_fast_port_scanner.py 127.0.0.1 --ports 22,80,443,8080 --threads 50",
      out: [
        "[*] Target: 127.0.0.1 (127.0.0.1) | Scanned: 4 ports",
        "[+] Open ports (2):",
        "  22    /tcp  open   ssh",
        "  443   /tcp  open   https"
      ].join("\n")
    },
    http: {
      cmd: "python3 python/05_http_security_auditor.py https://mateocioppa.vercel.app",
      out: [
        "[*] Target : https://mateocioppa.vercel.app (HTTP 200)",
        "[*] Score  : 100/100 (Grade A+)",
        "[+] TLS    : TLSv1.3 | CN=*.vercel.app",
        "  [PASS] strict-transport-security    max-age=63072000; includeSubDomains; preload",
        "  [PASS] content-security-policy      default-src 'self'; script-src 'self' https://cdnjs...",
        "  [PASS] x-frame-options              DENY",
        "  [PASS] x-content-type-options       nosniff",
        "  [PASS] referrer-policy              strict-origin-when-cross-origin"
      ].join("\n")
    },
    entropy: {
      cmd: "python3 python/06_password_entropy.py --password \"Correct-Horse-Battery-99!\"",
      out: [
        "Length       : 25 chars",
        "Pool Size (R): 94 (lowercase, uppercase, digits, symbols)",
        "Entropy (H)  : 163.86 bits",
        "Verdict      : Very Strong"
      ].join("\n")
    }
  });

  let activeCliKey = "ssh";
  if (cliCmdEl && cliOutEl && cliTabs.length > 0) {
    const renderCli = (key) => {
      if (!Object.prototype.hasOwnProperty.call(cliSamples, key)) return;
      const sample = cliSamples[key];
      activeCliKey = key;
      cliCmdEl.textContent = sample.cmd;
      cliOutEl.textContent = sample.out;
      cliTabs.forEach((btn) => {
        const isActive = btn.getAttribute("data-cli-tab") === key;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    };

    cliTabs.forEach((btn) => {
      btn.addEventListener("click", () => renderCli(btn.getAttribute("data-cli-tab") || "ssh"));
    });

    if (cliCopyBtn) {
      let resetTimer = null;
      cliCopyBtn.addEventListener("click", async () => {
        const sample = cliSamples[activeCliKey];
        if (!sample) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(sample.cmd);
            cliCopyBtn.textContent = "Copied";
          } else {
            cliCopyBtn.textContent = "Select & copy";
          }
        } catch {
          cliCopyBtn.textContent = "Cmd ready";
        }
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          cliCopyBtn.textContent = "Copy cmd";
        }, 1400);
      });
    }
  }

  // 8. Interactive Tabs for OrbitUp Showcase
  const tabs = document.querySelectorAll("[data-orbit-tab]");
  const images = document.querySelectorAll("[data-orbit-img]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-orbit-tab");
      if (!target) return;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      images.forEach((img) => img.classList.remove("active"));

      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");
      const activeImg = Array.from(images).find(
        (img) => img.getAttribute("data-orbit-img") === target
      );
      if (activeImg) activeImg.classList.add("active");
    });
  });

  // 9. Interactive Stack Filter
  const stackFilterBtns = document.querySelectorAll("[data-stack-filter]");
  const stackGroups = document.querySelectorAll("[data-stack-group]");

  stackFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-stack-filter") || "all";
      stackFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      stackGroups.forEach((group) => {
        const category = group.getAttribute("data-stack-group");
        const visible = filter === "all" || category === filter;
        group.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // 10. Subtle Ambient Cursor Spotlight (Desktop, rAF-throttled)
  const cursorGlow = document.getElementById("cursor-glow");
  let pointerX = 0;
  let pointerY = 0;
  let pointerTicking = false;

  if (!reducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (pointerTicking) return;
        pointerTicking = true;
        const clientX = e.clientX;
        const clientY = e.clientY;
        const pointerType = e.pointerType;
        requestAnimationFrame(() => {
          pointerX = (clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

          if (cursorGlow && pointerType === "mouse") {
            cursorGlow.style.opacity = "1";
            cursorGlow.style.left = `${clientX}px`;
            cursorGlow.style.top = `${clientY}px`;
          }
          pointerTicking = false;
        });
      },
      { passive: true }
    );
  }

  // 11. Wireframe Icosahedron & Orbital Rings Background (fault-tolerant WebGL)
  const world = document.getElementById("world");
  if (!world || typeof window.THREE === "undefined") return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    world.appendChild(renderer.domElement);

    const ambientGroup = new THREE.Group();
    scene.add(ambientGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.13
    });
    const wireMesh = new THREE.LineSegments(new THREE.WireframeGeometry(icoGeo), wireMat);
    ambientGroup.add(wireMesh);

    const nodeMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.032,
      transparent: true,
      opacity: 0.45
    });
    const nodes = new THREE.Points(icoGeo, nodeMat);
    ambientGroup.add(nodes);

    const ringGeo = new THREE.RingGeometry(2.15, 2.165, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.09
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    ambientGroup.add(ring);

    const outerRingGeo = new THREE.RingGeometry(2.55, 2.56, 72);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x71717a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.06
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI / 4;
    outerRing.rotation.y = Math.PI / 6;
    ambientGroup.add(outerRing);

    const handleResize = () => {
      const width = window.innerWidth;
      const height = Math.max(1, window.innerHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      ambientGroup.scale.setScalar(width < 768 ? 0.72 : 1.0);
      ambientGroup.position.set(width < 768 ? 0 : 1.25, 0.18, 0);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    handleResize();

    let targetRotX = 0;
    let targetRotY = 0;
    let rafId = null;
    let contextLost = false;

    const animate = () => {
      if (document.hidden || contextLost) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);
      if (!reducedMotion) {
        targetRotY += 0.0012;
        targetRotX += 0.0004;
        ambientGroup.rotation.y += (targetRotY + pointerX * 0.25 - ambientGroup.rotation.y) * 0.04;
        ambientGroup.rotation.x += (targetRotX + pointerY * 0.18 - ambientGroup.rotation.x) * 0.04;
        ring.rotation.z += 0.001;
        outerRing.rotation.z -= 0.0007;
      }
      renderer.render(scene, camera);
    };

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !contextLost && rafId === null) {
        animate();
      }
    });

    renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      contextLost = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    animate();
  } catch {
    // Graceful degradation when WebGL is disabled or blocked.
  }
});
