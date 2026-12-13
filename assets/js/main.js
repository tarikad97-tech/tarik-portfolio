/* ==========================================================
   Tarik Adraoui — Portfolio · main.js (vanilla JS, no dependencies)
   ========================================================== */
(function () {
  "use strict";

  var D = window.I18N || {};
  var EMAIL = "tarikad97@gmail.com";
  var MAX_MAILTO = 6000; // طول رابط mailto المشفّر الأقصى
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var current = "ar";
  var roleTimer = null;
  var roleIndex = 0;

  /* ---------- language persistence (storage may throw) ---------- */
  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && D[q]) return q;
    } catch (e) { /* ignore */ }
    try {
      var s = localStorage.getItem("lang");
      if (s && D[s]) return s;
    } catch (e) { /* ignore */ }
    return "ar";
  }
  function saveLang(l) { try { localStorage.setItem("lang", l); } catch (e) { /* ignore */ } }

  /* ---------- apply language ---------- */
  function setAttr(sel, attr, val) {
    var el = $(sel);
    if (el) el.setAttribute(attr, val);
  }
  var LOCALES = { ar: "ar_MA", en: "en_US", fr: "fr_FR" };

  function applyLang(lang) {
    var t = D[lang];
    if (!t) return;
    current = lang;

    var root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;

    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k] !== undefined) el.textContent = t[k];
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2 && t[p[1]] !== undefined) el.setAttribute(p[0].trim(), t[p[1]]);
      });
    });

    if (document.body.getAttribute("data-page") === "404") {
      document.title = t.nf_title + " | Tarik Adraoui";
    } else {
      document.title = t.meta_title;
      setAttr('meta[name="description"]', "content", t.meta_desc);
      setAttr('meta[property="og:title"]', "content", t.meta_title);
      setAttr('meta[property="og:description"]', "content", t.meta_desc);
      setAttr('meta[property="og:locale"]', "content", LOCALES[lang]);
      setAttr('meta[name="twitter:title"]', "content", t.meta_title);
      setAttr('meta[name="twitter:description"]', "content", t.meta_desc);
    }

    $$(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    clearFormState();
    startRoles();
  }

  /* ---------- rotating role (disabled when reduced motion is requested) ---------- */
  function startRoles() {
    var el = $("#role");
    if (!el) return;
    var roles = (D[current] && D[current].roles) || [];
    clearInterval(roleTimer);
    roleIndex = 0;
    el.classList.remove("out");
    if (roles.length) el.textContent = roles[0];
    if (roles.length < 2 || reduceMotion) return;
    roleTimer = setInterval(function () {
      if (document.hidden) return;
      el.classList.add("out");
      setTimeout(function () {
        roleIndex = (roleIndex + 1) % roles.length;
        el.textContent = roles[roleIndex];
        el.classList.remove("out");
      }, 300);
    }, 2800);
  }

  /* ---------- header, mobile menu, back-to-top ---------- */
  var header = $("#header");
  var toTop = $("#to-top");
  var nav = $("#nav");
  var burger = $("#burger");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 12);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    var use = burger.querySelector("use");
    if (use) use.setAttribute("href", open ? "#i-close" : "#i-bars");
  }
  if (burger) burger.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) { setMenu(false); burger.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (nav && nav.classList.contains("open") && !e.target.closest("#nav, #burger")) setMenu(false);
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 960) setMenu(false); });

  /* ---------- language buttons ---------- */
  $$(".langs button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l === current) return;
      applyLang(l);
      saveLang(l);
    });
  });

  /* ---------- scroll spy ---------- */
  if ("IntersectionObserver" in window) {
    var links = $$(".nav a[href^='#']");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$(".reveal");
  reveals.forEach(function (el) {
    var idx = $$(".reveal", el.parentElement).filter(function (s) { return s.parentElement === el.parentElement; }).indexOf(el);
    el.style.setProperty("--i", Math.min(idx, 5));
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- contact form → prepares an email in the visitor's mail app ----------
     Nothing is sent by the site: the visitor confirms sending in their own mail app. */
  var form = $("#contact-form");
  var status = $("#form-status");
  var fields = form ? {
    name: { input: form.elements.name, err: $("#err-name") },
    email: { input: form.elements.email, err: $("#err-email") },
    message: { input: form.elements.message, err: $("#err-msg") }
  } : null;

  function clearFormState() {
    if (!fields) return;
    Object.keys(fields).forEach(function (k) {
      fields[k].input.removeAttribute("aria-invalid");
      fields[k].err.textContent = "";
    });
    if (status) status.textContent = "";
  }

  function fail(key, text) {
    fields[key].input.setAttribute("aria-invalid", "true");
    fields[key].err.textContent = text;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = D[current];
      clearFormState();

      var name = fields.name.input.value.trim();
      var email = fields.email.input.value.trim();
      var msg = fields.message.input.value.trim();
      var first = null;

      if (name.length < 2) { fail("name", t.f_err_name); first = first || fields.name.input; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fail("email", t.f_err_email); first = first || fields.email.input; }
      if (msg.length < 5) { fail("message", t.f_err_msg); first = first || fields.message.input; }

      var url = null;
      if (!first) {
        var subject = t.f_subject + " — " + name;
        var body = msg + "\n\n— " + t.f_from + ": " + name + " <" + email + ">";
        url = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        if (url.length > MAX_MAILTO) { fail("message", t.f_err_long); first = fields.message.input; }
      }
      if (first) { first.focus(); return; }

      // Honest status: we only open the mail app; we cannot know if the message gets sent.
      status.textContent = t.f_prep + " ";
      var a = document.createElement("a");
      a.href = "mailto:" + EMAIL;
      a.className = "ltr";
      a.textContent = EMAIL;
      status.appendChild(a);
      window.location.href = url;
    });
  }

  /* ---------- footer year ---------- */
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- init ---------- */
  var initial = readLang();
  if (initial !== "ar") applyLang(initial); else startRoles();
})();
