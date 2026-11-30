/* =========================================================
   TechNova — Admin Dashboard (admin.html)
   - Reads site content from data.js (services, projects, courses,
     certificates, posts, team)
   - Messages and registration numbers are DEMO data: replace them
     with API calls once a backend exists
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------------- Language (shared with the site) ---------------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang === "ar" || urlLang === "en" ? urlLang : (store.get("tn-lang") === "ar" ? "ar" : "en");
  const L = (obj) => (obj && typeof obj === "object" ? (obj[lang] ?? obj.en) : obj);
  const T = (en, ar) => (lang === "ar" ? ar : en);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const locale = () => (lang === "ar" ? "ar-EG" : "en-GB");
  const toDate = (d) => new Date(d + "T00:00:00");
  const fmtDate = (d) => toDate(d).toLocaleDateString(locale(), { year: "numeric", month: "short", day: "numeric" });
  const initials = (n) => n.replace(/^(Eng\.|م\.)\s*/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const icon = (k) => (typeof ICONS !== "undefined" && ICONS[k]) || "";

  function translate(root = document) {
    $$("[data-ar]", root).forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "ar" ? el.dataset.ar : el.dataset.en;
    });
    $$("[data-ar-ph]", root).forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", lang === "ar" ? el.dataset.arPh : el.dataset.enPh);
    });
  }

  /* ---------------- Demo data (replace with API) ---------------- */
  const REG_DEMO = [18, 26, 22, 34, 41, 52];
  const MESSAGES = [
    { id: "m1", type: "contact", date: offsetDate(0), from: { en: "Ahmad K.", ar: "أحمد ك." }, subject: { en: "Mobile app for our customer portal", ar: "تطبيق جوال لبوابة العملاء" }, text: { en: "We want to launch a mobile app for our customer portal in the next quarter. Can you share your process, timeline and an estimated budget?", ar: "نرغب بإطلاق تطبيق جوال لبوابة العملاء خلال الربع القادم. هل يمكنكم مشاركة آلية العمل والجدول الزمني والميزانية التقديرية؟" } },
    { id: "m2", type: "registration", date: offsetDate(-1), from: { en: "Lina S.", ar: "لينا س." }, subject: { en: "Registration: Full-Stack Web Development", ar: "تسجيل: تطوير الويب المتكامل Full-Stack" }, text: { en: "Level: Beginner. Prefers evening sessions.", ar: "المستوى: مبتدئ. تفضّل الجلسات المسائية." } },
    { id: "m3", type: "careers", date: offsetDate(-2), from: { en: "Omar H.", ar: "عمر ح." }, subject: { en: "Application: Full-Stack Developer", ar: "طلب توظيف: مطور ويب متكامل" }, text: { en: "CV attached. Two years of experience with React, Node.js and PostgreSQL.", ar: "السيرة الذاتية مرفقة. خبرة سنتين في React و Node.js و PostgreSQL." } },
    { id: "m4", type: "contact", date: offsetDate(-3), from: { en: "Noor Tech Co.", ar: "شركة نور تك" }, subject: { en: "AI chatbot for customer support", ar: "روبوت محادثة ذكي لدعم العملاء" }, text: { en: "Looking for an Arabic-first chatbot integrated with our helpdesk. Please send a quote.", ar: "نبحث عن روبوت محادثة يدعم العربية أولاً ومربوط بنظام الدعم لدينا. يرجى إرسال عرض سعر." } },
    { id: "m5", type: "registration", date: offsetDate(-5), from: { en: "Yousef A.", ar: "يوسف ع." }, subject: { en: "Registration: Data Analysis & Power BI", ar: "تسجيل: تحليل البيانات و Power BI" }, text: { en: "Level: Intermediate.", ar: "المستوى: متوسط." } },
    { id: "m6", type: "careers", date: offsetDate(-8), from: { en: "Sara M.", ar: "سارة م." }, subject: { en: "Application: UI/UX Designer", ar: "طلب توظيف: مصمم واجهات وتجربة مستخدم" }, text: { en: "Portfolio link included in the CV.", ar: "رابط معرض الأعمال موجود في السيرة الذاتية." } }
  ];
  const MSG_TYPES = {
    all: { en: "All", ar: "الكل" },
    contact: { en: "Contact", ar: "تواصل" },
    registration: { en: "Registrations", ar: "تسجيلات" },
    careers: { en: "Careers", ar: "توظيف" }
  };
  function offsetDate(days) {
    const d = new Date(); d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
  const readSet = new Set((store.get("tn-dash-read") || "").split(",").filter(Boolean));
  const markRead = (id) => { readSet.add(id); store.set("tn-dash-read", [...readSet].join(",")); };

  /* ---------------- State ---------------- */
  const VIEWS = {
    overview: { en: ["Overview", "A snapshot of your website and academy"], ar: ["نظرة عامة", "ملخص سريع عن الموقع والأكاديمية"] },
    certificates: { en: ["Certificates", "Issued certificates that the verify page checks against"], ar: ["الشهادات", "الشهادات الصادرة التي تتحقق منها صفحة التحقق"] },
    academy: { en: ["Academy", "Courses and workshops listed on the academy page"], ar: ["الأكاديمية", "الدورات والورشات المعروضة في صفحة الأكاديمية"] },
    projects: { en: ["Projects", "Projects shown in the public gallery"], ar: ["المشاريع", "المشاريع المعروضة في المعرض العام"] },
    blog: { en: ["Blog", "Published articles and company news"], ar: ["المدونة", "المقالات والأخبار المنشورة"] },
    team: { en: ["Team", "Founder, management and team members"], ar: ["الفريق", "المؤسس والإدارة وأعضاء الفريق"] },
    messages: { en: ["Messages", "Contact, registration and job form submissions"], ar: ["الرسائل", "طلبات نماذج التواصل والتسجيل والتوظيف"] }
  };
  let view = (location.hash || "").slice(1);
  if (!VIEWS[view]) view = "overview";
  let certQuery = "", academyFilter = "all", projFilter = "all", blogFilter = "all", msgFilter = "all";

  /* ---------------- Helpers ---------------- */
  function seg(target, options, current, onPick) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = Object.entries(options).map(([k, v]) => `<button type="button" data-k="${k}" class="${k === current ? "active" : ""}">${esc(L(v))}</button>`).join("");
    el.onclick = (e) => { const b = e.target.closest("button"); if (b) { onPick(b.dataset.k); render(); } };
  }
  function table(target, head, rows, emptyMsg) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.length ? rows.join("") : `<tr class="empty-row"><td colspan="${head.length}">${emptyMsg}</td></tr>`}</tbody>`;
  }
  const courseStatus = (c) => {
    const d = toDate(c.date), diff = (d - today) / 864e5;
    if (diff < 0) return `<span class="status neutral">${T("Completed", "منتهية")}</span>`;
    if (diff <= 30) return `<span class="status soon">${T("Starts soon", "تبدأ قريباً")}</span>`;
    return `<span class="status ok">${T("Open", "التسجيل مفتوح")}</span>`;
  };

  /* ---------------- Overview ---------------- */
  function renderKpis() {
    const upcoming = COURSES.filter((c) => toDate(c.date) >= today).length;
    const unread = MESSAGES.filter((m) => !readSet.has(m.id)).length;
    const hours = CERTIFICATES.reduce((s, c) => s + (c.hours || 0), 0);
    const kpis = [
      { icon: "award", label: T("Certificates issued", "الشهادات الصادرة"), value: CERTIFICATES.length, note: `<b>${hours}</b> ${T("training hours", "ساعة تدريبية")}` },
      { icon: "book", label: T("Academy programs", "برامج الأكاديمية"), value: COURSES.length, note: `<b>${upcoming}</b> ${T("upcoming", "قادمة")}` },
      { icon: "code", label: T("Projects", "المشاريع"), value: PROJECTS.length, note: `<b>${SERVICES.length}</b> ${T("services offered", "خدمات مقدّمة")}` },
      { icon: "mail", label: T("New messages", "رسائل جديدة"), value: unread, note: `${T("of", "من")} <b>${MESSAGES.length}</b> ${T("total", "إجمالاً")}` }
    ];
    $("#kpis").innerHTML = kpis.map((k) => `
      <div class="kpi">
        <div class="k-ico">${icon(k.icon)}</div>
        <div><small>${k.label}</small><strong>${k.value}</strong><span class="k-note">${k.note}</span></div>
      </div>`).join("");
  }

  function renderRegChart() {
    const max = Math.max(...REG_DEMO);
    const months = REG_DEMO.map((_, i) => {
      const d = new Date(today.getFullYear(), today.getMonth() - (REG_DEMO.length - 1 - i), 1);
      return d.toLocaleDateString(locale(), { month: "short" });
    });
    const el = $("#regChart");
    el.innerHTML = REG_DEMO.map((v, i) => `<div class="bar"><div class="bar-col" data-v="${v}" data-h="${(v / max) * 85}"></div><span>${months[i]}</span></div>`).join("");
    requestAnimationFrame(() => $$(".bar-col", el).forEach((b) => { b.style.height = b.dataset.h + "%"; }));
  }

  function renderProjChart() {
    const colors = { software: "#9AA6A2", ai: "#7CF29C", data: "#16803F", security: "#07090A" };
    const counts = {};
    PROJECTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    const entries = Object.keys(colors).filter((k) => counts[k]).map((k) => [k, counts[k]]);
    let acc = 0;
    const stops = entries.map(([k, n]) => {
      const from = (acc / PROJECTS.length) * 360; acc += n;
      return `${colors[k]} ${from}deg ${(acc / PROJECTS.length) * 360}deg`;
    }).join(", ");
    $("#projChart").innerHTML = `
      <div class="donut" style="background:conic-gradient(${stops})">
        <div class="donut-center"><div><strong>${PROJECTS.length}</strong><small>${T("projects", "مشاريع")}</small></div></div>
      </div>
      <ul class="legend">${entries.map(([k, n]) => `<li><i style="background:${colors[k]}"></i>${esc(L(PROJECT_CATS[k]))}<b>${n}</b></li>`).join("")}</ul>`;
  }

  function renderLatestMsgs() {
    $("#latestMsgs").innerHTML = MESSAGES.slice(0, 4).map((m) => `
      <li><span class="avatar">${esc(initials(L(m.from)))}</span>
        <div class="f-main"><strong>${esc(L(m.subject))}</strong><small>${esc(L(m.from))} · ${fmtDate(m.date)}</small></div>
        ${readSet.has(m.id) ? "" : `<span class="status ok">${T("New", "جديد")}</span>`}
      </li>`).join("");
  }

  function renderUpcoming() {
    const list = COURSES.filter((c) => toDate(c.date) >= today).sort((a, b) => toDate(a.date) - toDate(b.date)).slice(0, 4);
    $("#upcoming").innerHTML = list.length ? list.map((c) => {
      const d = toDate(c.date);
      return `<li>
        <div class="date-tile"><b>${d.getDate()}</b><small>${d.toLocaleDateString(locale(), { month: "short" })}</small></div>
        <div class="f-main"><strong>${esc(L(c.title))}</strong><small>${c.type === "workshop" ? T("Workshop", "ورشة") : T("Course", "دورة")} · ${esc(L(c.duration))}</small></div>
        ${courseStatus(c)}
      </li>`;
    }).join("") : `<li class="muted">${T("No upcoming programs.", "لا توجد برامج قادمة.")}</li>`;
  }

  /* ---------------- Tables ---------------- */
  function renderCerts() {
    const q = certQuery.toLowerCase();
    const rows = CERTIFICATES
      .filter((c) => !q || [c.id, c.name.en, c.name.ar, c.course.en, c.course.ar].some((s) => String(s).toLowerCase().includes(q)))
      .map((c) => `<tr>
        <td class="mono">${esc(c.id)}</td>
        <td class="nowrap"><div class="cell-title"><span class="avatar">${esc(initials(L(c.name)))}</span>${esc(L(c.name))}</div></td>
        <td>${esc(L(c.course))}</td>
        <td class="nowrap muted">${fmtDate(c.date)}</td>
        <td class="nowrap">${c.hours} ${T("h", "س")}</td>
        <td><span class="status ok">${T("Valid", "صالحة")}</span></td>
        <td><a class="icon-btn" href="verify.html?id=${encodeURIComponent(c.id)}" target="_blank" rel="noopener" title="${T("Open in verify page", "فتح في صفحة التحقق")}">${icon("external")}</a></td>
      </tr>`);
    table("#certTable", [T("Certificate ID", "رقم الشهادة"), T("Trainee", "المتدرب"), T("Course", "الدورة"), T("Issued", "تاريخ الإصدار"), T("Hours", "الساعات"), T("Status", "الحالة"), ""], rows, T("No certificates match your search.", "لا توجد شهادات مطابقة للبحث."));
  }

  function renderCourses() {
    seg("#academySeg", { all: { en: "All", ar: "الكل" }, course: { en: "Courses", ar: "الدورات" }, workshop: { en: "Workshops", ar: "الورشات" } }, academyFilter, (k) => { academyFilter = k; });
    const rows = COURSES.filter((c) => academyFilter === "all" || c.type === academyFilter)
      .sort((a, b) => toDate(a.date) - toDate(b.date))
      .map((c) => `<tr>
        <td><div class="cell-title"><span class="ico-sm">${icon(c.type === "workshop" ? "tools" : "book")}</span>${esc(L(c.title))}</div></td>
        <td><span class="tag">${esc(L(c.level))}</span></td>
        <td class="nowrap">${esc(L(c.duration))}</td>
        <td class="nowrap muted">${fmtDate(c.date)}</td>
        <td class="muted">${esc(L(c.trainer))}</td>
        <td>${courseStatus(c)}</td>
      </tr>`);
    table("#courseTable", [T("Program", "البرنامج"), T("Level", "المستوى"), T("Duration", "المدة"), T("Start date", "تاريخ البدء"), T("Trainer", "المدرب"), T("Status", "الحالة")], rows, T("Nothing here yet.", "لا يوجد شيء بعد."));
  }

  function renderProjects() {
    seg("#projSeg", PROJECT_CATS, projFilter, (k) => { projFilter = k; });
    const rows = PROJECTS.filter((p) => projFilter === "all" || p.category === projFilter).map((p) => `<tr>
      <td><div class="cell-title"><span class="ico-sm">${icon(p.icon)}</span><div>${esc(L(p.title))}<div class="muted" style="font-weight:400;font-size:.82rem">${esc(L(p.short))}</div></div></div></td>
      <td class="nowrap">${esc(L(PROJECT_CATS[p.category]))}</td>
      <td>${(p.tech || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</td>
      <td class="nowrap">${p.github && p.github !== "#" ? `<a class="icon-btn" href="${esc(p.github)}" target="_blank" rel="noopener" title="GitHub">${icon("github")}</a>` : `<span class="muted">—</span>`}</td>
    </tr>`);
    table("#projTable", [T("Project", "المشروع"), T("Field", "المجال"), T("Stack", "التقنيات"), "GitHub"], rows, T("No projects in this field.", "لا توجد مشاريع في هذا المجال."));
  }

  function renderPosts() {
    seg("#blogSeg", POST_CATS, blogFilter, (k) => { blogFilter = k; });
    const rows = POSTS.filter((p) => blogFilter === "all" || p.cat === blogFilter)
      .sort((a, b) => toDate(b.date) - toDate(a.date))
      .map((p) => `<tr>
        <td><div class="cell-title"><span class="ico-sm">${icon(p.icon)}</span>${esc(L(p.title))}</div></td>
        <td class="nowrap">${esc(L(POST_CATS[p.cat]))}</td>
        <td class="nowrap muted">${fmtDate(p.date)}</td>
        <td class="nowrap">${p.read} ${T("min", "د")}</td>
        <td>${p.featured ? `<span class="status ok">${T("Featured", "مميز")}</span>` : `<span class="status neutral">${T("Published", "منشور")}</span>`}</td>
      </tr>`);
    table("#postTable", [T("Title", "العنوان"), T("Category", "التصنيف"), T("Date", "التاريخ"), T("Read time", "مدة القراءة"), T("Status", "الحالة")], rows, T("No posts in this category.", "لا توجد مقالات في هذا التصنيف."));
  }

  function renderTeam() {
    const card = (p, lead) => `<div class="member${lead ? " lead" : ""}"><span class="avatar">${esc(initials(L(p.name)))}</span><strong>${esc(L(p.name))}</strong><small>${esc(L(p.role))}</small></div>`;
    $("#teamCards").innerHTML = card(FOUNDER, true) + MANAGEMENT.map((m) => card(m)).join("") + TEAM.map((m) => card(m)).join("");
  }

  function renderInbox() {
    seg("#msgSeg", MSG_TYPES, msgFilter, (k) => { msgFilter = k; });
    const list = MESSAGES.filter((m) => msgFilter === "all" || m.type === msgFilter);
    $("#inbox").innerHTML = list.length ? list.map((m) => `
      <li data-id="${m.id}" class="${readSet.has(m.id) ? "" : "unread"}">
        <span class="avatar">${esc(initials(L(m.from)))}</span>
        <div><div class="m-from"><strong>${esc(L(m.from))}</strong></div><div class="m-sub">${esc(L(m.subject))}</div><div class="m-text">${esc(L(m.text))}</div></div>
        <div class="m-meta"><small>${fmtDate(m.date)}</small><span class="tag">${esc(L(MSG_TYPES[m.type]))}</span></div>
      </li>`).join("") : `<li class="muted">${T("No messages.", "لا توجد رسائل.")}</li>`;
    const unread = MESSAGES.filter((m) => !readSet.has(m.id)).length;
    $("#msgBadge").textContent = unread || "";
  }

  /* ---------------- Render all ---------------- */
  function render() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    const tAr = document.body.dataset.titleAr;
    if (!document.body.dataset.titleEn) document.body.dataset.titleEn = document.title;
    document.title = lang === "ar" ? tAr : document.body.dataset.titleEn;
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";

    const [title, sub] = VIEWS[view][lang];
    $("#viewTitle").textContent = title;
    $("#viewSub").textContent = sub;
    $$("#dashNav [data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === view));

    renderKpis(); renderRegChart(); renderProjChart(); renderLatestMsgs(); renderUpcoming();
    renderCerts(); renderCourses(); renderProjects(); renderPosts(); renderTeam(); renderInbox();
    translate();
  }

  function go(v) {
    if (!VIEWS[v]) return;
    view = v;
    history.replaceState(null, "", "#" + v);
    closeSide();
    render();
    scrollTo({ top: 0 });
  }

  /* ---------------- Sidebar (mobile) ---------------- */
  const menuBtn = $("#dashMenu");
  function closeSide() { document.body.classList.remove("side-open"); menuBtn.setAttribute("aria-expanded", "false"); }

  function init() {
    $$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });

    $("#dashNav").addEventListener("click", (e) => { const b = e.target.closest("[data-view]"); if (b) go(b.dataset.view); });
    document.addEventListener("click", (e) => { const g = e.target.closest("[data-goto]"); if (g) go(g.dataset.goto); });
    menuBtn.addEventListener("click", () => {
      const open = document.body.classList.toggle("side-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $("#dashScrim").addEventListener("click", closeSide);
    addEventListener("keydown", (e) => { if (e.key === "Escape") closeSide(); });

    $("#langBtn").addEventListener("click", () => {
      lang = lang === "ar" ? "en" : "ar";
      store.set("tn-lang", lang);
      render();
    });

    $("#certSearch").addEventListener("input", (e) => { certQuery = e.target.value.trim(); renderCerts(); });

    $("#inbox").addEventListener("click", (e) => {
      const li = e.target.closest("li[data-id]");
      if (!li) return;
      li.classList.toggle("open");
      if (li.classList.contains("unread")) {
        markRead(li.dataset.id);
        li.classList.remove("unread");
        renderKpis(); renderLatestMsgs();
        const unread = MESSAGES.filter((m) => !readSet.has(m.id)).length;
        $("#msgBadge").textContent = unread || "";
      }
    });

    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
