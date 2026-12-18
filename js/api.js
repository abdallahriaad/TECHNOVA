/* =========================================================
   TechNova — Backend connection (TechNova-Back)
   Loaded after data.js and before main.js / admin.js.

   - When the site is served by the backend (http://localhost:3000 or the live
     domain), content is loaded from /api/v1/content and replaces the arrays of
     data.js in place, so every page renderer keeps working unchanged.
   - When the page is opened as a file (file://) or the API is not reachable,
     nothing changes: the site falls back to data.js (demo mode).

   Use from other scripts:
     TN.ready            Promise, resolved when content + current user are loaded
     TN.online           true when the backend answered
     TN.user             signed-in user ({ name, email, role … }) or null
     TN.request(path, { method, body })   → JSON, throws { status, code, fields }
   ========================================================= */
(function () {
  "use strict";

  // Optional override (e.g. Live Server on another port): window.TN_API_BASE = "http://localhost:3000/api/v1"
  const BASE = window.TN_API_BASE || (/^https?:$/.test(location.protocol) ? "/api/v1" : "");
  const TN = { base: BASE, online: false, user: null, stats: null };

  async function request(path, { method = "GET", body, timeout = 15000 } = {}) {
    if (!BASE) throw Object.assign(new Error("offline"), { code: "OFFLINE", fields: {} });
    const opts = { method, credentials: "include", headers: { Accept: "application/json" } };
    if (body instanceof FormData) opts.body = body;
    else if (body !== undefined) { opts.body = JSON.stringify(body); opts.headers["Content-Type"] = "application/json"; }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    opts.signal = ctrl.signal;
    let res;
    try { res = await fetch(BASE + path, opts); }
    catch (e) { throw Object.assign(new Error("network"), { code: "NETWORK", fields: {} }); }
    finally { clearTimeout(timer); }

    let data = null;
    try { data = await res.json(); } catch (e) { /* not JSON (no backend here) */ }
    if (!res.ok || !data || data.ok === false) {
      const err = new Error((data && data.error && data.error.message) || "Request failed");
      err.status = res.status;
      err.code = (data && data.error && data.error.code) || (data ? "ERROR" : "NO_API");
      err.fields = (data && data.error && data.error.fields) || {};
      throw err;
    }
    return data;
  }

  /** Replace the contents of a const array/object from data.js without reassigning it. */
  function replaceInPlace(target, src) {
    if (Array.isArray(target)) { target.splice(0, target.length, ...(src || [])); return; }
    if (target && typeof target === "object" && src && typeof src === "object") {
      Object.keys(target).forEach((k) => { delete target[k]; });
      Object.assign(target, src);
    }
  }

  async function loadContent() {
    const [content, stats] = await Promise.all([
      request("/content", { timeout: 6000 }),
      request("/stats", { timeout: 6000 }).catch(() => null)
    ]);
    replaceInPlace(CONTACT, content.contact);
    replaceInPlace(SERVICES, content.services);
    replaceInPlace(PROJECTS, content.projects);
    replaceInPlace(PROJECT_CATS, content.projectCats);
    replaceInPlace(COURSES, content.courses);
    replaceInPlace(POSTS, content.posts);
    replaceInPlace(POST_CATS, content.postCats);
    if (content.founder) replaceInPlace(FOUNDER, content.founder);
    replaceInPlace(MANAGEMENT, content.management);
    replaceInPlace(TEAM, content.team);
    replaceInPlace(PARTNERS, content.partners);
    replaceInPlace(PAST_WORKSHOPS, content.pastWorkshops);
    // Certificates are checked one by one through the API — no local list when online
    replaceInPlace(CERTIFICATES, []);
    TN.stats = stats;
    TN.online = true;
  }

  async function loadUser() {
    const r = await request("/auth/me", { timeout: 6000 });
    TN.user = r.user || null;
  }

  TN.request = request;
  TN.replaceInPlace = replaceInPlace;
  TN.ready = !BASE
    ? Promise.resolve()
    : loadContent()
        .then(() => loadUser().catch(() => {}))
        .catch((err) => { console.info("[TechNova] Backend not reachable — using js/data.js (demo mode).", err.code || err); });

  window.TN = TN;
})();
