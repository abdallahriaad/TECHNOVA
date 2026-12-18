/* =========================================================
   TechNova — Main Script
   - Shared header / footer
   - Arabic / English switching (RTL / LTR)
   - Animations (reveal, counters, typing, particles)
   - Page renderers (services, projects, academy, blog, team...)
   - Form validation (contact, careers, registration)
   - Certificate verification
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const page = document.body.dataset.page || "";

  /* ---------------- Language ---------------- */
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang === "ar" || urlLang === "en" ? urlLang : (localStorage.getItem("tn-lang") || "en");
  const L = (obj) => (obj && typeof obj === "object" ? (obj[lang] ?? obj.en) : obj);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = (en, ar) => (lang === "ar" ? ar : en);
  const waLink = () => "https://wa.me/" + String(CONTACT.whatsapp || "").replace(/\D/g, "");
  const renderers = [];
  const onRender = (fn) => { renderers.push(fn); };

  function translate(root = document) {
    $$("[data-ar]", root).forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "ar" ? el.dataset.ar : el.dataset.en;
    });
    $$("[data-ar-ph]", root).forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", lang === "ar" ? el.dataset.arPh : el.dataset.enPh);
    });
    $$("[data-ar-title]", root).forEach((el) => {
      if (el.dataset.enTitle === undefined) el.dataset.enTitle = el.getAttribute("aria-label") || "";
      el.setAttribute("aria-label", lang === "ar" ? el.dataset.arTitle : el.dataset.enTitle);
    });
  }

  function applyLang() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    const t = document.body.dataset.titleAr;
    if (t) {
      if (!document.body.dataset.titleEn) document.body.dataset.titleEn = document.title;
      document.title = lang === "ar" ? t : document.body.dataset.titleEn;
    }
    renderers.forEach((fn) => fn());
    translate();
    const btn = $("#langBtn");
    if (btn) btn.textContent = lang === "ar" ? "EN" : "عربي";
    observeReveals();
  }

  /* ---------------- Header & Footer ---------------- */
  const NAV = [
    ["index.html", "Home", "الرئيسية", "home"],
    ["about.html", "About", "من نحن", "about"],
    ["services.html", "Services", "خدماتنا", "services"],
    ["projects.html", "Projects", "مشاريعنا", "projects"],
    ["academy.html", "Academy", "الأكاديمية", "academy"],
    ["verify.html", "Verify", "التحقق", "verify"],
    [null, "Community", "مجتمعنا", "community"],
    ["blog.html", "Blog", "المدونة", "blog"],
    ["contact.html", "Contact", "تواصل", "contact"]
  ];

  const COMMUNITY = [
    ["leadership.html", "Our Team", "فريقنا", "leadership", "users"],
    ["ambassadors.html", "TechNova Ambassadors", "سفراء تيك نوفا", "ambassadors", "graduation-cap"],
    ["careers.html", "Careers", "الوظائف", "careers", "briefcase"]
  ];

  function navItem([href, en, ar, key, icon]) {
    if (key === "community") {
      const active = COMMUNITY.some((item) => item[3] === page);
      return `<details class="community">
        <summary class="${active ? "active" : ""}"><span data-ar="${ar}">${en}</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
        <div class="community-links">${COMMUNITY.map(navItem).join("")}</div>
      </details>`;
    }
    return `<a href="${href}" ${key === page ? 'class="active" aria-current="page"' : ""}>
      ${icon ? `<i class="fa-solid fa-${icon}" aria-hidden="true"></i>` : ""}<span data-ar="${ar}">${en}</span></a>`;
  }

  function buildHeader() {
    const slot = $("#site-header");
    if (!slot) return;
    slot.outerHTML = `
      <div class="progress" id="progress"></div>
      <header class="site-header" id="header">
        <div class="container nav">
          <a href="index.html" class="logo" aria-label="TechNova">
            <img src="image/logo-mark.png" alt="">
            <span class="logo-copy"><strong class="wordmark">Tech<b>Nova</b></strong><span data-ar="اكتشف التقنية، واصنع المستقبل.">Explore Technology. Build the Future.</span></span>
          </a>
          <nav class="nav-links" id="navLinks">
            ${NAV.map(navItem).join("")}
          </nav>
          <div class="nav-actions">
            <button class="lang-btn theme-btn" id="themeBtn" type="button" aria-label="Toggle dark mode" data-ar-title="تبديل الوضع الداكن"><i class="tn-ico fa-solid fa-moon i-moon" aria-hidden="true"></i><i class="tn-ico fa-solid fa-sun i-sun" aria-hidden="true"></i></button>
            <button class="lang-btn" id="langBtn" type="button" aria-label="Switch language">عربي</button>
            <a href="login.html" class="lang-btn nav-login${page === "login" || page === "register" ? " active" : ""}" aria-label="Sign in" data-ar-title="تسجيل الدخول">${ICONS.user}<span data-ar="دخول">Sign in</span></a>
            <a href="contact.html" class="btn btn-primary btn-sm" data-ar="ابدأ مشروعك">Start a project</a>
            <button class="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-controls="navLinks" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>`;
  }

  function buildFooter() {
    const slot = $("#site-footer");
    if (!slot) return;
    const s = CONTACT.socials;
    slot.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-about">
              <a href="index.html" class="logo"><img src="image/logo-mark.png" alt=""><span class="logo-copy"><strong class="wordmark">Tech<b>Nova</b></strong><span data-ar="اكتشف التقنية، واصنع المستقبل.">Explore Technology. Build the Future.</span></span></a>
              <p class="footer-slogan" data-ar="نبتكر المعرفة، ونصنع المستقبل.">We innovate knowledge and build the future.</p>
              <p data-ar="شركة تقنية متخصصة في تطوير البرمجيات والذكاء الاصطناعي والحلول السحابية والتدريب التقني.">A technology company specialized in software development, artificial intelligence, cloud solutions and technical training.</p>
              <div class="socials">
                <a href="${s.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
                <a href="${s.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
                <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp chat" title="${T("Chat with us on WhatsApp", "راسلنا على واتساب")}">${ICONS.whatsapp}</a>
                <a href="${CONTACT.whatsappCommunity}" target="_blank" rel="noopener" aria-label="WhatsApp community" title="${T("Join our WhatsApp community", "انضم لمجتمعنا على واتساب")}">${ICONS.community}</a>
                <a href="${s.github}" aria-label="GitHub">${ICONS.github}</a>
              </div>
            </div>
            <div>
              <h4 data-ar="الشركة">Company</h4>
              <ul>
                <li><a href="about.html" data-ar="من نحن">About us</a></li>
                <li><a href="leadership.html" data-ar="فريقنا">Our team</a></li>
                <li><a href="careers.html" data-ar="انضم إلينا">Careers</a></li>
                <li><a href="blog.html" data-ar="الأخبار والمقالات">Blog & news</a></li>
                <li><a href="contact.html" data-ar="تواصل معنا">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 data-ar="المنصة">Platform</h4>
              <ul>
                <li><a href="dashboard.html" data-ar="لوحة العرض">Dashboard</a></li>
                <li><a href="services.html" data-ar="خدماتنا">Services</a></li>
                <li><a href="projects.html" data-ar="مشاريعنا">Projects</a></li>
                <li><a href="academy.html" data-ar="أكاديمية TechNova">TechNova Academy</a></li>
                <li><a href="verify.html" data-ar="التحقق من الشهادات">Verify a certificate</a></li>
              </ul>
            </div>
            <div>
              <h4 data-ar="النشرة البريدية">Newsletter</h4>
              <p style="font-size:.9rem;margin-bottom:14px" data-ar="احصل على آخر المقالات التقنية وأخبار الدورات.">Get the latest tech articles and course news.</p>
              <form class="newsletter" id="newsletter" novalidate>
                <input type="email" placeholder="your@email.com" aria-label="Email" required>
                <button type="submit" data-ar="اشترك">Subscribe</button>
              </form>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} TechNova. <span data-ar="جميع الحقوق محفوظة.">All rights reserved.</span></span>
            <span><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></span>
          </div>
          <div class="big-word">TECHNOVA</div>
        </div>
      </footer>
      <button class="to-top" id="toTop" aria-label="Back to top">${ICONS.up}</button>
      <div class="toast" id="toast" role="status"></div>`;
  }

  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------------- Global UI ---------------- */
  function initUI() {
    const header = $("#header"), progress = $("#progress"), toTop = $("#toTop");
    const onScroll = () => {
      const y = window.scrollY;
      header && header.classList.toggle("scrolled", y > 30);
      toTop && toTop.classList.toggle("show", y > 600);
      if (progress) {
        const h = document.documentElement.scrollHeight - innerHeight;
        progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop && toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

    const menuBtn = $("#menuBtn");
    const community = $("#navLinks .community");
    const dismissCommunity = (event) => {
      if (community?.open && !community.contains(event.target)) community.open = false;
    };
    document.addEventListener("click", dismissCommunity);
    document.addEventListener("focusin", dismissCommunity);
    menuBtn && menuBtn.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("menu-open");
      document.body.style.overflow = isOpen ? "hidden" : "";
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    const closeMenu = () => {
      if (community) community.open = false;
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      menuBtn && menuBtn.setAttribute("aria-expanded", "false");
    };
    $$("#navLinks a").forEach((a) => a.addEventListener("click", closeMenu));
    addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (community?.open) {
        community.open = false;
        community.querySelector("summary").focus();
      } else if (document.body.classList.contains("menu-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });
    addEventListener("resize", () => {
      if (innerWidth > 1280 && document.body.classList.contains("menu-open")) closeMenu();
    });

    const themeBtn = $("#themeBtn");
    // Content sections built dark (.dark / .dark-2) turn light in light mode
    const toneSections = $$("main section.dark, main section.dark-2");
    toneSections.forEach((s) => { s.dataset.tone = s.classList.contains("dark") ? "dark" : "dark-2"; });
    const syncThemeBtn = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      toneSections.forEach((s) => {
        s.classList.toggle(s.dataset.tone, dark);
        s.classList.toggle("tone-light", !dark);
        s.classList.toggle("tone-mint", !dark && s.dataset.tone === "dark-2");
      });
      themeBtn && themeBtn.setAttribute("aria-pressed", String(dark));
      const meta = document.querySelector('meta[name="theme-color"]');
      meta && meta.setAttribute("content", dark ? "#071A2F" : "#F4F8FC");
    };
    syncThemeBtn();
    themeBtn && themeBtn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("tn-theme", next);
      syncThemeBtn();
    });

    $("#langBtn") && $("#langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      localStorage.setItem("tn-lang", lang);
      applyLang();
    });

    const nl = $("#newsletter");
    nl && nl.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = $("input", nl);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { toast(T("Please enter a valid email.", "يرجى إدخال بريد إلكتروني صحيح.")); return; }
      inp.value = "";
      toast(T("Thanks for subscribing!", "شكراً لاشتراكك!"));
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  let io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  /* ---------------- Counters ---------------- */
  function initCounters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    const run = (el) => {
      const target = +el.dataset.count, suffix = el.dataset.suffix || "", dur = 1800, t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } }), { threshold: 0.5 });
    els.forEach((el) => obs.observe(el));
  }

  /* ---------------- Hero: particles network ---------------- */
  function initParticles() {
    const c = $("#particles");
    if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    let w, h, pts = [], mouse = { x: -999, y: -999 };
    const resize = () => {
      w = c.width = c.offsetWidth * devicePixelRatio; h = c.height = c.offsetHeight * devicePixelRatio;
      const n = Math.min(90, Math.floor((c.offsetWidth * c.offsetHeight) / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35 * devicePixelRatio, vy: (Math.random() - .5) * .35 * devicePixelRatio }));
    };
    resize(); addEventListener("resize", resize);
    c.parentElement.addEventListener("mousemove", (e) => { const r = c.getBoundingClientRect(); mouse.x = (e.clientX - r.left) * devicePixelRatio; mouse.y = (e.clientY - r.top) * devicePixelRatio; });
    const maxD = 130 * devicePixelRatio;
    (function loop() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = document.documentElement.dataset.theme === "dark" ? "rgba(3,204,194,.8)" : "rgba(3,119,196,.55)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxD) { ctx.strokeStyle = `rgba(3,204,194,${(1 - d / maxD) * .22})`; ctx.lineWidth = devicePixelRatio * .8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const md = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
        if (md < maxD * 1.4) { ctx.strokeStyle = `rgba(3,204,194,${(1 - md / (maxD * 1.4)) * .5})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- Hero: typing words ---------------- */
  function initTyping() {
    const el = $("#typed");
    if (!el) return;
    const words = {
      en: ["Software", "Artificial Intelligence", "Cloud Solutions", "Digital Transformation"],
      ar: ["البرمجيات", "الذكاء الاصطناعي", "الحلول السحابية", "التحول الرقمي"]
    };
    let wi = 0, ci = 0, del = false, curLang = lang;
    (function tick() {
      if (curLang !== lang) { curLang = lang; wi = 0; ci = 0; del = false; }
      const list = words[lang], word = list[wi % list.length];
      ci += del ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = del ? 45 : 90;
      if (!del && ci === word.length) { del = true; delay = 1800; }
      else if (del && ci === 0) { del = false; wi++; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------------- Hero: terminal ---------------- */
  function initTerminal() {
    const body = $("#terminal");
    if (!body) return;
    const lines = [
      '<span class="p">technova@dev:~$</span> nova deploy --app client-portal',
      '<span class="dim">[*] Building web & mobile apps...</span>',
      '<span class="dim">[*] Running 248 automated tests...</span>',
      '<span class="dim">[*] Training recommendation model...</span>',
      '<span class="ok">[+] All tests passed · model accuracy 94%</span>',
      '<span class="ok">[+] Deployed to cloud · 3 regions</span>',
      '<span class="p">technova@dev:~$</span> nova status',
      '<span class="ok">✔ App live. Uptime: 99.99%</span>'
    ];
    body.innerHTML = lines.map((l) => `<div class="ln">${l}</div>`).join("");
    $$(".ln", body).forEach((ln, i) => setTimeout(() => ln.classList.add("show"), 600 + i * 550));
  }

  /* ---------------- Modal ---------------- */
  function openModal(html, light = false) {
    let m = $("#modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "modal"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = '<div class="modal-backdrop" data-close></div><div class="modal-dialog"><button class="modal-close" data-close aria-label="Close">×</button><div class="modal-body"></div></div>';
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
      addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
    }
    $(".modal-dialog", m).classList.toggle("light", light);
    $(".modal-body", m).innerHTML = html;
    translate(m);
    requestAnimationFrame(() => m.classList.add("open"));
    document.body.style.overflow = "hidden";
    return m;
  }
  function closeModal() {
    const m = $("#modal");
    if (m) m.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------------- Form validation ---------------- */
  const MSG = {
    required: ["This field is required.", "هذا الحقل مطلوب."],
    email: ["Please enter a valid email address.", "يرجى إدخال بريد إلكتروني صحيح."],
    phone: ["Please enter a valid phone number.", "يرجى إدخال رقم هاتف صحيح."],
    min: ["Too short.", "النص قصير جداً."],
    fileType: ["Allowed files: PDF, DOC, DOCX.", "الملفات المسموحة: PDF, DOC, DOCX."],
    fileSize: ["Maximum file size is 5 MB.", "الحد الأقصى لحجم الملف 5 ميجابايت."],
    spam: ["Please wait a moment before submitting.", "يرجى الانتظار قليلاً قبل الإرسال."],
    password: ["Password must be at least 8 characters.", "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل."],
    match: ["Passwords do not match.", "كلمتا المرور غير متطابقتين."],
    terms: ["You must accept the terms to continue.", "يجب الموافقة على الشروط للمتابعة."]
  };
  const msg = (k) => T(MSG[k][0], MSG[k][1]);

  function validateField(f) {
    const wrap = f.closest(".field");
    if (!wrap) return true;
    let err = "";
    const v = (f.value || "").trim();
    if (f.type === "file") {
      const file = f.files[0];
      if (f.required && !file) err = msg("required");
      else if (file) {
        const okExt = /\.(pdf|docx?)$/i.test(file.name);
        if (!okExt) err = msg("fileType");
        else if (file.size > 5 * 1024 * 1024) err = msg("fileSize");
      }
    } else if (f.type === "radio") {
      const group = $$(`input[name="${f.name}"]`, f.form);
      if (f.required && !group.some((r) => r.checked)) err = msg("required");
    } else if (f.type === "checkbox") {
      if (f.required && !f.checked) err = msg("terms");
    } else if (f.required && !v) err = msg("required");
    else if (f.dataset.match && f.value !== ($("#" + f.dataset.match) || {}).value) err = msg("match");
    else if (v && f.dataset.pw !== undefined && f.value.length < f.minLength) err = msg("password");
    else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) err = msg("email");
    else if (v && f.type === "tel" && !/^[+\d][\d\s()-]{6,19}$/.test(v)) err = msg("phone");
    else if (v && f.minLength > 0 && v.length < f.minLength) err = msg("min");
    wrap.classList.toggle("invalid", !!err);
    const e = $(".err", wrap);
    if (e) e.textContent = err;
    return !err;
  }

  function setupForm(form, onSuccess) {
    if (!form) return;
    const started = Date.now();
    $$(".field", form).forEach((w) => { if (!$(".err", w)) w.insertAdjacentHTML("beforeend", '<span class="err"></span>'); });
    $$("input, select, textarea", form).forEach((f) => {
      if (f.closest(".hp")) return;
      f.addEventListener("blur", () => validateField(f));
      f.addEventListener("input", () => { if (f.closest(".field.invalid")) validateField(f); });
      f.addEventListener("change", () => { if (f.closest(".field.invalid")) validateField(f); });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Honeypot + time trap (basic spam protection)
      const hp = $(".hp input", form);
      if (hp && hp.value) return;
      if (Date.now() - started < 2500) { toast(msg("spam")); return; }
      const fields = $$("input, select, textarea", form).filter((f) => !f.closest(".hp"));
      const ok = fields.map(validateField).every(Boolean);
      if (!ok) { const first = $(".field.invalid", form); first && first.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      const btn = $('[type="submit"]', form), label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
      // NOTE: front-end only. Connect this to your backend / API endpoint later.
      setTimeout(() => {
        btn.disabled = false; btn.innerHTML = label;
        form.reset();
        $$(".fname", form).forEach((n) => (n.textContent = ""));
        onSuccess && onSuccess(form);
      }, 1100);
    });
  }

  function showSuccess(form, en, ar) {
    let box = form.querySelector(".form-success");
    if (!box) { box = document.createElement("div"); box.className = "form-success"; form.appendChild(box); }
    box.innerHTML = ICONS.check + `<span>${T(en, ar)}</span>`;
    box.classList.remove("show"); void box.offsetWidth; box.classList.add("show");
  }

  function setupFileDrop() {
    $$(".file-drop").forEach((drop) => {
      const input = $("input[type=file]", drop.parentElement);
      const name = $(".fname", drop);
      drop.addEventListener("click", () => input.click());
      drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("drag"); }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("drag"); }));
      drop.addEventListener("drop", (e) => { if (e.dataTransfer.files.length) { input.files = e.dataTransfer.files; input.dispatchEvent(new Event("change")); } });
      input.addEventListener("change", () => { name.textContent = input.files[0] ? input.files[0].name : ""; validateField(input); });
    });
  }

  /* =========================================================
     PAGE RENDERERS
     ========================================================= */
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  const initials = (n) => n.replace(/^(Eng\.|م\.)\s*/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  /* ---- Services (cards) ---- */
  function renderServiceCards(target, limit) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = SERVICES.slice(0, limit || SERVICES.length).map((s, i) => `
      <article class="card service-card reveal" data-delay="${(i % 3) + 1}">
        <span class="num">0${i + 1}</span>
        <div class="icon-box">${ICONS[s.icon]}</div>
        <h3>${esc(L(s.title))}</h3>
        <p>${esc(L(s.short))}</p>
        <a class="link-arrow" href="services.html#${s.id}"><span data-ar="اعرف المزيد">Learn more</span> ${ICONS.arrow}</a>
      </article>`).join("");
  }

  /* ---- Services (detailed) ---- */
  function renderServiceRows() {
    const el = $("#serviceRows");
    if (!el) return;
    el.innerHTML = SERVICES.map((s, i) => `
      <div class="service-row reveal" id="${s.id}">
        <div class="idx">0${i + 1}</div>
        <div>
          <div class="icon-box">${ICONS[s.icon]}</div>
          <h2 style="font-size:1.9rem">${esc(L(s.title))}</h2>
          <p>${esc(L(s.desc))}</p>
          <a class="btn btn-dark btn-sm" style="margin-top:22px" href="contact.html?service=${s.id}"><span data-ar="اطلب الخدمة">Request this service</span> ${ICONS.arrow}</a>
        </div>
        <ul class="features">${L(s.features).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  /* ---- Projects ---- */
  let projectFilter = "all";
  function projectCard(p, i) {
    const thumb = p.image ? `<img src="${esc(p.image)}" alt="">` : `<div class="grid-bg"></div><div class="thumb-icon">${ICONS[p.icon]}</div>`;
    return `
      <article class="card project-card reveal" data-delay="${(i % 3) + 1}" data-project="${p.id}" tabindex="0">
        <div class="project-thumb">${thumb}</div>
        <div class="project-body">
          <span class="cat-pill">${esc(L(PROJECT_CATS[p.category]))}</span>
          <h3>${esc(L(p.title))}</h3>
          <p>${esc(L(p.short))}</p>
          <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <span class="link-arrow"><span data-ar="عرض التفاصيل">View details</span> ${ICONS.arrow}</span>
        </div>
      </article>`;
  }
  function renderProjects(target, limit) {
    const el = $(target);
    if (!el) return;
    const list = PROJECTS.filter((p) => projectFilter === "all" || p.category === projectFilter).slice(0, limit || 99);
    el.innerHTML = list.map(projectCard).join("");
  }
  function projectModal(id) {
    const p = PROJECTS.find((x) => x.id === +id);
    if (!p) return;
    const btns = [
      p.github ? `<a class="btn btn-primary" href="${esc(p.github)}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>` : "",
      p.link ? `<a class="btn btn-outline" href="${esc(p.link)}" target="_blank" rel="noopener"><span data-ar="زيارة المشروع">Visit project</span> ${ICONS.external}</a>` : ""
    ].join("");
    openModal(`
      <div class="project-thumb">${p.image ? `<img src="${esc(p.image)}" alt="">` : `<div class="grid-bg"></div><div class="thumb-icon">${ICONS[p.icon]}</div>`}</div>
      <div class="modal-content">
        <span class="cat-pill" style="color:var(--green)">${esc(L(PROJECT_CATS[p.category]))}</span>
        <h2>${esc(L(p.title))}</h2>
        <p>${esc(L(p.details))}</p>
        <h4 data-ar="التقنيات المستخدمة">Technologies used</h4>
        <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${btns ? `<div class="btns">${btns}</div>` : ""}
      </div>`);
  }
  function bindProjectClicks(container) {
    const el = $(container);
    if (!el) return;
    el.addEventListener("click", (e) => { const c = e.target.closest("[data-project]"); if (c) projectModal(c.dataset.project); });
    el.addEventListener("keydown", (e) => { const c = e.target.closest("[data-project]"); if (c && e.key === "Enter") projectModal(c.dataset.project); });
  }
  function renderFilters(target, cats, current, onPick) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = Object.entries(cats).map(([k, v]) => `<button type="button" class="filter-btn ${k === current ? "active" : ""}" data-k="${k}">${esc(L(v))}</button>`).join("");
    el.onclick = (e) => { const b = e.target.closest(".filter-btn"); if (b) onPick(b.dataset.k); };
  }

  /* ---- Academy ---- */
  let academyTab = "course";
  function courseCard(c, i) {
    const icon = c.type === "workshop" ? ICONS.users : ICONS.book;
    return `
      <article class="card course-card reveal" data-delay="${(i % 3) + 1}">
        <div class="course-top"><div class="icon-box" style="margin:0">${icon}</div><span class="level">${esc(L(c.level))}</span></div>
        <h3>${esc(L(c.title))}</h3>
        <p>${esc(L(c.desc))}</p>
        <div class="course-meta">
          <span>${ICONS.clock} ${esc(L(c.duration))}</span>
          <span>${ICONS.calendar} ${fmtDate(c.date)}</span>
        </div>
        <ul class="topics">${L(c.topics).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="course-foot">
          <div class="trainer"><span class="avatar">${initials(L(c.trainer))}</span><div><small style="display:block;opacity:.6;font-weight:500" data-ar="المدرب">Trainer</small>${esc(L(c.trainer))}</div></div>
          <button class="btn btn-primary btn-sm" type="button" data-register="${c.id}" data-ar="سجّل الآن">Register</button>
        </div>
      </article>`;
  }
  function renderCourses(target, limit, type) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = COURSES.filter((c) => !type || c.type === type).slice(0, limit || 99).map(courseCard).join("");
  }
  function registerModal(id) {
    const options = COURSES.map((c) => `<option value="${c.id}" ${c.id === id ? "selected" : ""}>${esc(L(c.title))}</option>`).join("");
    const m = openModal(`
      <div class="modal-content">
        <span class="eyebrow" data-ar="التسجيل الإلكتروني">Online registration</span>
        <h2 style="font-size:1.8rem" data-ar="سجّل في البرنامج">Register for a program</h2>
        <p style="margin-bottom:26px" data-ar="املأ البيانات وسيتواصل معك فريق الأكاديمية لتأكيد التسجيل.">Fill in your details and the academy team will contact you to confirm.</p>
        <form id="regForm" novalidate>
          <div class="hp"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
          <div class="form-grid">
            <div class="field full"><label><span data-ar="البرنامج">Program</span> <span class="req">*</span></label><select name="course" required>${options}</select></div>
            <div class="field"><label><span data-ar="الاسم الكامل">Full name</span> <span class="req">*</span></label><input name="name" required minlength="3" maxlength="80"></div>
            <div class="field"><label><span data-ar="البريد الإلكتروني">Email</span> <span class="req">*</span></label><input type="email" name="email" required maxlength="120"></div>
            <div class="field"><label><span data-ar="رقم الهاتف">Phone</span> <span class="req">*</span></label><input type="tel" name="phone" required maxlength="20"></div>
            <div class="field"><label data-ar="المستوى الحالي">Current level</label><select name="level"><option data-ar="مبتدئ">Beginner</option><option data-ar="متوسط">Intermediate</option><option data-ar="متقدم">Advanced</option></select></div>
            <div class="field full"><button class="btn btn-primary btn-block" type="submit" data-ar="تأكيد التسجيل">Confirm registration</button></div>
          </div>
        </form>
      </div>`, true);
    setupForm($("#regForm", m), (f) => showSuccess(f, "Registration received! We'll contact you soon.", "تم استلام طلب التسجيل! سنتواصل معك قريباً."));
  }

  /* ---- Blog ---- */
  let blogFilter = "all", blogQuery = "";
  function postReadTime(p) {
    return p.read === 1 ? T("1 min read", "دقيقة قراءة") : `${p.read} ${T("min read", "دقائق قراءة")}`;
  }
  function postCard(p, i) {
    return `
      <article class="card post-card reveal" data-delay="${(i % 3) + 1}" data-post="${p.id}" tabindex="0" style="cursor:pointer">
        <div class="post-thumb"><div class="grid-bg"></div><span class="cat">${esc(L(POST_CATS[p.cat]))}</span><div class="thumb-icon">${ICONS[p.icon]}</div></div>
        <div class="post-body">
          <div class="post-meta"><span>${fmtDate(p.date)}</span><span>${postReadTime(p)}</span></div>
          <h3>${esc(L(p.title))}</h3>
          <p>${esc(L(p.excerpt))}</p>
          <span class="link-arrow"><span data-ar="اقرأ المقال">Read article</span> ${ICONS.arrow}</span>
        </div>
      </article>`;
  }
  function renderBlog() {
    const grid = $("#blogGrid");
    if (!grid) return;
    const q = blogQuery.toLowerCase();
    const list = POSTS.filter((p) => (blogFilter === "all" || p.cat === blogFilter) && (!q || (p.title.en + p.title.ar + p.excerpt.en + p.excerpt.ar).toLowerCase().includes(q)));
    const featured = $("#featuredPost");
    const f = POSTS.find((p) => p.featured);
    if (featured && f) {
      featured.style.display = blogFilter === "all" && !q ? "" : "none";
      featured.dataset.post = f.id;
      featured.innerHTML = `
        <div class="post-thumb"><div class="grid-bg"></div><span class="cat">${esc(L(POST_CATS[f.cat]))}</span><div class="thumb-icon" style="width:80px;height:80px">${ICONS[f.icon]}</div></div>
        <div class="post-body">
          <span class="eyebrow" data-ar="مقال مميز">Featured</span>
          <div class="post-meta"><span>${fmtDate(f.date)}</span><span>${f.read} ${T("min read", "دقائق قراءة")}</span></div>
          <h3>${esc(L(f.title))}</h3>
          <p>${esc(L(f.excerpt))}</p>
          <span class="link-arrow"><span data-ar="اقرأ المقال">Read article</span> ${ICONS.arrow}</span>
        </div>`;
    }
    const rest = blogFilter === "all" && !q ? list.filter((p) => !p.featured) : list;
    grid.innerHTML = rest.map(postCard).join("");
    $("#blogEmpty").style.display = list.length ? "none" : "block";
  }
  function renderLatestPosts(target, n) {
    const el = $(target);
    if (el) el.innerHTML = POSTS.slice(0, n).map(postCard).join("");
  }
  function postModal(id) {
    const p = POSTS.find((x) => x.id === +id);
    if (!p) return;
    openModal(`
      <div class="post-thumb" style="aspect-ratio:21/8"><div class="grid-bg"></div><span class="cat">${esc(L(POST_CATS[p.cat]))}</span><div class="thumb-icon" style="width:70px;height:70px">${ICONS[p.icon]}</div></div>
      <div class="modal-content article">
        <div class="post-meta"><span>${fmtDate(p.date)}</span><span>${postReadTime(p)}</span></div>
        <h2 style="font-size:1.9rem">${esc(L(p.title))}</h2>
        ${L(p.body).map((para) => `<p>${esc(para)}</p>`).join("")}
        ${p.initiative === "ambassadors" ? `<a href="ambassadors.html" class="btn btn-primary">${T("Explore the initiative", "اكتشف المبادرة")}</a>` : ""}
      </div>`, true);
  }
  /* ---- Past workshops (academy.html #pastWorkshops) ---- */
  function renderPastWorkshops() {
    const el = $("#pastWorkshops");
    if (!el || typeof PAST_WORKSHOPS === "undefined") return;
    const list = [...PAST_WORKSHOPS].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const count = $("#pastWorkshopsCount");
    if (count) count.textContent = list.length ? T(`${list.length} workshops delivered`, `${list.length} ورشة منفّذة`) : "";
    if (!list.length) {
      el.innerHTML = `<div class="card pw-empty reveal">${ICONS.calendar}<p>${T("Our delivered workshops will be published here soon.", "سيتم نشر الورشات التي قدّمناها هنا قريباً.")}</p></div>`;
      return;
    }
    el.innerHTML = list.map((w, i) => `
      <article class="card post-card pw-card reveal" data-delay="${(i % 3) + 1}" data-pw="${esc(w.id)}" tabindex="0">
        <div class="post-thumb">
          ${w.cover ? `<img src="${esc(w.cover)}" alt="${esc(L(w.title))}" loading="lazy">` : `<div class="grid-bg"></div><div class="thumb-icon">${ICONS.users}</div>`}
          <span class="cat">${T("Delivered", "تم تنفيذها")}</span>
          ${w.gallery && w.gallery.length ? `<span class="pw-photos">${ICONS.eye} ${w.gallery.length + (w.cover ? 1 : 0)}</span>` : ""}
        </div>
        <div class="post-body">
          <div class="post-meta"><span>${ICONS.calendar} ${fmtDate(w.date)}</span>${w.location ? `<span>${ICONS.pin} ${esc(L(w.location))}</span>` : ""}</div>
          <h3>${esc(L(w.title))}</h3>
          <p>${esc(L(w.desc))}</p>
          <div class="pw-foot">
            ${w.trainer ? `<span>${ICONS.user} ${esc(L(w.trainer))}</span>` : "<span></span>"}
            ${w.attendees ? `<span class="pw-att">${ICONS.users} ${w.attendees} ${T("attendees", "مشارك")}</span>` : ""}
          </div>
        </div>
      </article>`).join("");
  }
  function pastWorkshopModal(id) {
    const w = (typeof PAST_WORKSHOPS !== "undefined" ? PAST_WORKSHOPS : []).find((x) => x.id === id);
    if (!w) return;
    const photos = [w.cover, ...(w.gallery || [])].filter(Boolean);
    openModal(`
      ${w.cover ? `<div class="post-thumb" style="aspect-ratio:21/9"><img src="${esc(w.cover)}" alt="${esc(L(w.title))}"></div>` : ""}
      <div class="modal-content article">
        <div class="post-meta"><span>${ICONS.calendar} ${fmtDate(w.date)}</span>${w.location ? `<span>${ICONS.pin} ${esc(L(w.location))}</span>` : ""}${w.attendees ? `<span>${ICONS.users} ${w.attendees} ${T("attendees", "مشارك")}</span>` : ""}</div>
        <h2 style="font-size:1.8rem">${esc(L(w.title))}</h2>
        ${w.trainer ? `<p><b>${T("Trainer", "المدرب")}:</b> ${esc(L(w.trainer))}</p>` : ""}
        <p>${esc(L(w.desc))}</p>
        ${photos.length > 1 ? `<div class="pw-gallery">${photos.map((src) => `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="" loading="lazy"></a>`).join("")}</div>` : ""}
      </div>`, true);
  }

  function bindPostClicks(container) {
    const el = $(container);
    if (!el) return;
    const open = (e) => { const c = e.target.closest("[data-post]"); if (c && (e.type === "click" || e.key === "Enter")) postModal(c.dataset.post); };
    el.addEventListener("click", open);
    el.addEventListener("keydown", open);
  }

  /* ---- Public dashboard (dashboard.html) ---- */
  function setHubStats() {
    const values = {
      projects: PROJECTS.length,
      services: SERVICES.length,
      programs: COURSES.length,
      hours: CERTIFICATES.reduce((s, c) => s + (c.hours || 0), 0)
    };
    $$("[data-hub]").forEach((el) => { el.dataset.count = values[el.dataset.hub] || 0; });
  }
  function renderHub() {
    const donut = $("#hubDonut");
    if (!donut) return;

    // Projects by field (donut)
    const colors = { software: "#AFC2D5", ai: "#03CCC2", data: "#0377C4", security: "#031835" };
    const counts = {};
    PROJECTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    const cats = Object.keys(colors).filter((k) => counts[k]);
    let acc = 0;
    const stops = cats.map((k) => {
      const from = (acc / PROJECTS.length) * 360; acc += counts[k];
      return `${colors[k]} ${from}deg ${(acc / PROJECTS.length) * 360}deg`;
    }).join(", ");
    donut.innerHTML = `
      <div class="hub-donut" style="background:conic-gradient(${stops})"><div><strong>${PROJECTS.length}</strong><small>${T("projects", "مشاريع")}</small></div></div>
      <ul class="hub-legend">${cats.map((k) => `<li><i style="background:${colors[k]}"></i>${esc(L(PROJECT_CATS[k]))}<b>${counts[k]}</b></li>`).join("")}</ul>`;

    // Most used technologies (horizontal bars)
    const tech = {};
    PROJECTS.forEach((p) => p.tech.forEach((t) => { tech[t] = (tech[t] || 0) + 1; }));
    const top = Object.entries(tech).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 6);
    const max = top.length ? top[0][1] : 1;
    $("#hubTech").innerHTML = top.map(([t, n]) => `
      <li><span class="hb-label">${esc(t)}</span><span class="hb-track"><span class="hb-fill" style="width:${(n / max) * 100}%"></span></span><b>${n}</b></li>`).join("");

    // Service areas
    $("#hubServices").innerHTML = SERVICES.map((s) => `
      <li><a href="services.html#${s.id}"><span class="hs-ico">${ICONS[s.icon]}</span>${esc(L(s.title))}${ICONS.arrow}</a></li>`).join("");

    // Upcoming academy programs (timeline)
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const upcoming = COURSES.map((c) => ({ c, d: new Date(c.date + "T00:00:00") }))
      .filter((x) => x.d >= today).sort((a, b) => a.d - b.d).slice(0, 5);
    const loc = lang === "ar" ? "ar-EG" : "en-GB";
    $("#hubTimeline").innerHTML = upcoming.length ? upcoming.map(({ c, d }, i) => {
      const days = Math.round((d - today) / 864e5);
      const left = days === 0 ? T("Starts today", "يبدأ اليوم") : days === 1 ? T("Starts tomorrow", "يبدأ غداً") : T(`In ${days} days`, `بعد ${days} يوماً`);
      return `
      <li class="reveal" data-delay="${(i % 3) + 1}">
        <div class="tl-date"><b>${d.getDate()}</b><small>${d.toLocaleDateString(loc, { month: "short", year: "numeric" })}</small></div>
        <div class="tl-card">
          <div class="tl-main">
            <span class="cat-pill">${c.type === "workshop" ? T("Workshop", "ورشة") : `${T("Course", "دورة")} · ${esc(L(c.level))}`}</span>
            <h3>${esc(L(c.title))}</h3>
            <p>${esc(L(c.desc))}</p>
            <div class="tl-meta"><span>${ICONS.clock}${esc(L(c.duration))}</span><span>${ICONS.calendar}${left}</span></div>
          </div>
          <button class="btn btn-primary btn-sm" type="button" data-register="${c.id}" data-ar="سجّل الآن">Register</button>
        </div>
      </li>`;
    }).join("") : `<li class="tl-empty">${T("New programs will be announced soon.", "سيتم الإعلان عن برامج جديدة قريباً.")}</li>`;
  }

  /* ---- Leadership ---- */
  function renderLeadership() {
    const f = $("#founderPhoto");
    if (f) f.innerHTML = (FOUNDER.photo ? `<img src="${esc(FOUNDER.photo)}" alt="${esc(L(FOUNDER.name))}">` : `<div class="grid-bg"></div><span class="initials">MA</span>`) +
      `<div class="tagline"><b>${esc(L(FOUNDER.name))}</b><span>${esc(L(FOUNDER.role))}</span></div>`;
    const m = $("#management");
    if (m) m.innerHTML = MANAGEMENT.map((p, i) => `
      <article class="card member-card reveal" data-delay="${i + 1}">
        <div class="avatar${p.photo ? " has-photo" : ""}">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(L(p.name))}" loading="lazy"${p.zoom ? ` style="transform:scale(${+p.zoom});transform-origin:${esc(p.focus || "50% 35%")}"` : ""}>` : ICONS.users.replace('class="', 'style="font-size:29px" class="')}</div>
        <h3>${esc(L(p.name))}</h3><div class="pos">${esc(L(p.role))}</div>${p.bio ? `<p>${esc(L(p.bio))}</p>` : ""}
      </article>`).join("");
    const t = $("#team");
    if (t) t.innerHTML = TEAM.map((p, i) => `
      <article class="card member-card reveal" data-delay="${(i % 4) + 1}">
        <div class="avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(L(p.name))}" loading="lazy">` : ICONS.users.replace('class="', 'style="font-size:27px" class="')}</div>
        <h3 style="font-size:1.05rem">${esc(L(p.name))}</h3><div class="pos">${esc(L(p.role))}</div>
      </article>`).join("");
  }

  /* ---- Partners ---- */
  function renderPartners() {
    const el = $("#partners");
    if (!el) return;
    const items = PARTNERS.map((p) => `<div class="partner">${esc(p)}</div>`).join("");
    el.innerHTML = items + items; // duplicated for seamless loop
  }

  /* ---- Certificate verification ---- */
  function initVerify() {
    const form = $("#verifyForm");
    if (!form) return;
    const input = $("#certId"), result = $("#result");
    let lastId = "";
    const show = (raw) => {
      const id = raw.trim().toUpperCase();
      lastId = id;
      if (!id) { input.focus(); return; }
      const btn = $("button", form), label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
      setTimeout(() => {
        btn.disabled = false; btn.innerHTML = label;
        draw(id);
        result.scrollIntoView({ behavior: "smooth", block: "nearest" });
        history.replaceState(null, "", "?id=" + encodeURIComponent(id));
      }, 700);
    };
    const draw = (id) => {
      if (!id) return;
      const c = CERTIFICATES.find((x) => x.id === id);
      result.className = "result show " + (c ? "valid" : "invalid");
      if (c) {
        const url = location.origin + location.pathname + "?id=" + encodeURIComponent(c.id);
        const publicPage = location.protocol === "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
        result.innerHTML = `
          <div class="result-head">${ICONS.check}<span>${T("Valid certificate — issued by TechNova", "شهادة صالحة — صادرة عن TechNova")}</span></div>
          <div class="result-body">
            <dl>
              <dt>${T("Certificate No.", "رقم الشهادة")}</dt><dd class="mono">${esc(c.id)}</dd>
              <dt>${T("Trainee", "اسم المتدرب")}</dt><dd>${esc(L(c.name))}</dd>
              <dt>${T("Course", "الدورة")}</dt><dd>${esc(L(c.course))}</dd>
              <dt>${T("Issue date", "تاريخ الإصدار")}</dt><dd>${fmtDate(c.date)}</dd>
              <dt>${T("Training hours", "الساعات التدريبية")}</dt><dd>${c.hours}</dd>
              <dt>${T("Status", "الحالة")}</dt><dd><span class="status-pill ok">● ${T("Valid", "صالحة")}</span></dd>
            </dl>
            ${publicPage ? `<div class="qr">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=0&data=${encodeURIComponent(url)}" alt="QR code" loading="lazy">
              <small>${T("Scan to verify", "امسح للتحقق")}</small>
            </div>` : ""}
          </div>`;
      } else {
        result.innerHTML = `
          <div class="result-head">${ICONS.xcircle}<span>${T("Invalid certificate", "شهادة غير صالحة")}</span></div>
          <div class="result-body" style="grid-template-columns:1fr">
            <p style="color:var(--muted)">${T("No certificate with number", "لا توجد شهادة بالرقم")} <b class="mono" style="direction:ltr;unicode-bidi:embed">${esc(id)}</b> ${T("was found in the TechNova database. Please check the number and try again, or contact us.", "في قاعدة بيانات TechNova. يرجى التأكد من الرقم والمحاولة مرة أخرى أو التواصل معنا.")}</p>
          </div>`;
      }
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); show(input.value); });
    $$("[data-sample]").forEach((s) => s.addEventListener("click", () => { input.value = s.dataset.sample; show(s.dataset.sample); }));
    onRender(() => { if (lastId && result.classList.contains("show")) draw(lastId); });
    const qid = new URLSearchParams(location.search).get("id");
    if (qid) { input.value = qid; lastId = qid.trim().toUpperCase(); draw(lastId); }
  }

  /* ---- Contact: preselect service from ?service= ---- */
  function fillServiceSelect() {
    const sel = $("#serviceSelect");
    if (!sel) return;
    const cur = sel.value || new URLSearchParams(location.search).get("service") || "";
    sel.innerHTML = `<option value="">${T("Select a subject", "اختر الموضوع")}</option>` +
      SERVICES.map((s) => `<option value="${s.id}">${esc(L(s.title))}</option>`).join("") +
      `<option value="academy">${T("Academy & training", "الأكاديمية والتدريب")}</option><option value="other">${T("Other", "أخرى")}</option>`;
    sel.value = cur;
  }

  function fillContactInfo() {
    $$("[data-contact]").forEach((el) => {
      const k = el.dataset.contact;
      el.textContent = k === "address" ? L(CONTACT.address) : CONTACT[k];
      const link = el.tagName === "A" ? el : el.closest("a[data-contact-wrap]");
      if (link) link.href = k === "email" ? "mailto:" + CONTACT.email
        : k === "phone" ? "tel:" + CONTACT.phone.replace(/\s/g, "")
        : k === "whatsapp" ? waLink() : "#";
    });
    $$("[data-wa-community]").forEach((a) => { a.href = CONTACT.whatsappCommunity; });
    $$("[data-wa-chat]").forEach((a) => { a.href = waLink(); });
  }

  /* =========================================================
     INIT
     ========================================================= */
  /* ---------------- Sign in / Create account ---------------- */
  // NOTE: front-end only. Connect both forms to your auth API (never store passwords in the browser).
  function initAuth() {
    $$(".auth [data-icon]").forEach((el) => { el.innerHTML = ICONS[el.dataset.icon] || ""; });

    $$(".pw-toggle").forEach((btn) => {
      const input = btn.previousElementSibling;
      btn.innerHTML = ICONS.eye;
      btn.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
        btn.setAttribute("aria-pressed", String(show));
      });
    });

    const pw = $("#regPassword"), meter = $("#pwMeter"), confirm = $("#regConfirm");
    pw && pw.addEventListener("input", () => {
      const v = pw.value;
      const score = !v ? 0 : [v.length >= 8, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
      meter && (meter.dataset.level = String(v && v.length < 8 ? 1 : score));
      if (confirm && confirm.value) validateField(confirm);
    });

    setupForm($("#loginForm"), (f) => {
      showSuccess(f, "Signed in successfully. Redirecting…", "تم تسجيل الدخول بنجاح. جارٍ التحويل…");
      setTimeout(() => { location.href = "index.html"; }, 1400);
    });
    setupForm($("#registerForm"), (f) => {
      meter && (meter.dataset.level = "0");
      showSuccess(f, "Your account has been created! Redirecting to sign in…", "تم إنشاء حسابك بنجاح! جارٍ تحويلك لتسجيل الدخول…");
      setTimeout(() => { location.href = "login.html?registered=1"; }, 1600);
    });

    if (page === "login" && new URLSearchParams(location.search).get("registered")) {
      setTimeout(() => toast(T("Account created — you can sign in now.", "تم إنشاء الحساب — يمكنك تسجيل الدخول الآن.")), 400);
    }
  }

  function init() {
    buildHeader();
    buildFooter();

    // Register page renderers (re-run on language change)
    onRender(() => renderServiceCards("#servicesGrid", page === "home" ? 6 : 0));
    onRender(renderServiceRows);
    onRender(() => {
      renderFilters("#projectFilters", PROJECT_CATS, projectFilter, (k) => { projectFilter = k; applyLang(); });
      renderProjects("#projectsGrid", page === "home" ? 3 : 0);
    });
    onRender(() => {
      if (page === "home") renderCourses("#coursesGrid", 3);
      else {
        renderFilters("#academyTabs", { course: { en: "Courses", ar: "الدورات" }, workshop: { en: "Workshops", ar: "الورشات" } }, academyTab, (k) => { academyTab = k; applyLang(); });
        renderCourses("#coursesGrid", 0, academyTab);
      }
    });
    onRender(() => {
      renderFilters("#blogFilters", POST_CATS, blogFilter, (k) => { blogFilter = k; applyLang(); });
      renderBlog();
      renderLatestPosts("#latestPosts", 3);
    });
    onRender(renderLeadership);
    onRender(renderPartners);
    onRender(renderPastWorkshops);
    onRender(renderHub);
    setHubStats();
    onRender(fillServiceSelect);
    onRender(fillContactInfo);

    initVerify();
    applyLang();
    initUI();

    bindProjectClicks("#projectsGrid");
    bindPostClicks("#blogGrid");
    bindPostClicks("#featuredPost");
    bindPostClicks("#latestPosts");
    const pw = $("#pastWorkshops");
    if (pw) {
      const openPw = (e) => { const c = e.target.closest("[data-pw]"); if (c && (e.type === "click" || e.key === "Enter")) pastWorkshopModal(c.dataset.pw); };
      pw.addEventListener("click", openPw);
      pw.addEventListener("keydown", openPw);
    }
    document.addEventListener("click", (e) => { const r = e.target.closest("[data-register]"); if (r) registerModal(r.dataset.register); });

    const search = $("#blogSearch");
    search && search.addEventListener("input", () => { blogQuery = search.value.trim(); renderBlog(); translate($("#blogGrid")); observeReveals(); });

    setupFileDrop();
    setupForm($("#contactForm"), (f) => { showSuccess(f, "Message sent! We'll get back to you within 24 hours.", "تم إرسال رسالتك! سنرد عليك خلال 24 ساعة."); fillServiceSelect(); });
    setupForm($("#careerForm"), (f) => showSuccess(f, "Application submitted! Our HR team will review it soon.", "تم إرسال طلبك! سيقوم فريق الموارد البشرية بمراجعته قريباً."));
    initAuth();

    initCounters();
    initParticles();
    initTyping();
    initTerminal();

    const loader = $("#loader");
    if (loader) setTimeout(() => loader.classList.add("done"), 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
