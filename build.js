#!/usr/bin/env node
/* Builds the site from template.html + config files.
   All text is written straight into the HTML, so search engines, link previews
   and visitors with slow connections see the full page without running JavaScript.

   Three language versions are built:
     index.html     English, from config.js
     et/index.html  Estonian, config.js with the changes in config.et.js
     ru/index.html  Russian,  config.js with the changes in config.ru.js

   Run after every change to a config file or template.html:
     node build.js
   No dependencies, only Node.js. */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = __dirname;

/* Language versions. `dir` is the folder the page is written to, relative to the site root. */
var LOCALES = [
  { code: "en", dir: "",    file: null,           label: "EN", name: "English", ogLocale: "en_US" },
  { code: "et", dir: "et/", file: "config.et.js", label: "ET", name: "Eesti",   ogLocale: "et_EE" },
  { code: "ru", dir: "ru/", file: "config.ru.js", label: "RU", name: "Русский", ogLocale: "ru_RU" }
];

function loadConfig(file, key) {
  var sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
  var value = sandbox.window[key];
  if (!value) throw new Error(file + " did not define window." + key);
  return JSON.parse(JSON.stringify(value));
}

/* Applies a translation on top of the English config.
   Objects are merged key by key, lists are replaced as a whole,
   and projects are matched by id so a translation only lists the fields it changes. */
function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }
function merge(base, over) {
  Object.keys(over).forEach(function (k) {
    if (k === "projects" && Array.isArray(base.projects)) {
      base.projects = base.projects.map(function (p) {
        var t = over.projects.filter(function (x) { return x.id === p.id; })[0];
        return t ? merge(p, t) : p;
      });
    } else if (isObj(base[k]) && isObj(over[k])) {
      merge(base[k], over[k]);
    } else {
      base[k] = over[k];
    }
  });
  return base;
}

var esc = function (v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

/* ---------- Icons ---------- */
var P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
var ICONS = {
  bot: '<svg viewBox="0 0 24 24" ' + P + '><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 17h5"/></svg>',
  app: '<svg viewBox="0 0 24 24" ' + P + '><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 6h4M9 11h6M9 15h4"/></svg>',
  ai: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
  web: '<svg viewBox="0 0 24 24" ' + P + '><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h.01M9 6.5h.01"/></svg>',
  send: '<svg viewBox="0 0 24 24" ' + P + '><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" ' + P + '><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg>',
  clock: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" ' + P + '><path d="M20 6L9 17l-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/></svg>',
  code: '<svg viewBox="0 0 24 24" ' + P + '><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
  ext: '<svg viewBox="0 0 24 24" ' + P + '><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>',
  github: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>',
  file: '<svg viewBox="0 0 24 24" ' + P + '><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" ' + P + '><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" ' + P + '><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>',
  close: '<svg viewBox="0 0 24 24" ' + P + '><path d="M18 6L6 18M6 6l12 12"/></svg>',
  menu: '<svg viewBox="0 0 24 24" ' + P + '><path d="M3 6h18M3 12h18M3 18h18"/></svg>'
};

var template = fs.readFileSync(path.join(ROOT, "template.html"), "utf8");
var BASE = loadConfig("config.js", "SITE");
var rootUrl = (BASE.siteUrl || "").replace(/\/*$/, "/");

/* ---------- One page per language ---------- */
function render(S, loc) {
  var U = S.ui;
  /* Pages in a subfolder reach shared files (styles, images, PDF) one level up */
  var base = loc.dir ? "../" : "";
  var asset = function (u) { return !u || /^(https?:|mailto:|\/)/.test(u) ? (u || "") : base + u; };

  /* ---------- Mockups ---------- */
  function phone(p) {
    var isAi = p.type === "ai";
    var head = '<div class="phone-bar"><div class="phone-avatar' + (isAi ? " ai" : "") + '">' +
      (isAi ? "AI" : esc(p.title.charAt(0))) + '</div><div class="phone-name">' +
      esc(p.short || p.title) + "<small>" + esc(p.type === "miniapp" ? U.mockMiniApp : U.mockBot) + "</small></div></div>";
    var body;
    if (p.type === "miniapp") {
      body = '<div class="shop">' + (p.preview || []).map(function (it) {
        return '<div class="shop-item"><div class="shop-img"></div><b>' + esc(it.name) + "</b><span>" + esc(it.price) + "</span></div>";
      }).join("") + '<div class="shop-cta">' + esc(U.mockCart) + "</div></div>";
    } else {
      body = '<div class="chat">' + (p.preview || []).map(function (m) {
        var kb = m.buttons ? '<div class="kb">' + m.buttons.map(function (b) { return "<span>" + esc(b) + "</span>"; }).join("") + "</div>" : "";
        return '<div class="msg ' + (m.from === "user" ? "user" : "bot") + '">' + esc(m.text) + kb + "</div>";
      }).join("") + "</div>";
    }
    return '<div class="phone"><div class="phone-screen">' + head + body + "</div></div>";
  }

  function browser(p) {
    var pv = p.preview || {};
    var body = pv.variant === "dashboard"
      ? '<div class="d-wrap"><div class="d-side"></div><div><div class="d-stats"><div></div><div></div><div></div></div>' +
        '<div class="d-chart">' + [40, 65, 50, 80, 58, 92, 74].map(function (h) { return '<span style="height:' + h + '%"></span>'; }).join("") + "</div></div></div>"
      : '<div class="l-hero"><div><div class="bar h"></div><div class="bar" style="width:80%"></div><div class="bar" style="width:65%"></div><div class="bar a"></div></div><div class="l-img"></div></div>' +
        '<div class="l-row"><div></div><div></div><div></div></div>';
    return '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">' + esc(pv.url || "") + '</span></div><div class="browser-body">' + body + "</div></div>";
  }

  function visual(p) {
    if (p.cover) return '<img src="' + esc(asset(p.cover)) + '" alt="' + esc(p.title) + '" loading="lazy">';
    return p.type === "web" ? browser(p) : phone(p);
  }

  function statusBadge(p) {
    var live = p.status === "live";
    return '<span class="tag' + (p.type === "ai" ? " ai" : "") + '">' + esc(p.typeLabel) + "</span>" +
      '<span class="status' + (live ? " live" : "") + '">' + esc(live ? U.liveDemo : U.inDevelopment) + "</span>";
  }

  function chips(list) {
    return '<div class="chips">' + list.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>";
  }

  /* ---------- Sections ---------- */
  var C = S.contacts || {};

  var heroProject = S.projects.filter(function (p) { return p.type === "bot" || p.type === "ai"; })[0];

  var FILTERS = ["all", "bot", "miniapp", "ai", "web"].filter(function (key) {
    return key === "all" || S.projects.some(function (p) { return p.type === key; });
  });

  /* Buttons with an empty link are left out instead of showing a disabled "soon" button */
  function linkBtn(url, label, icon, primary) {
    if (!url) return "";
    return '<a class="btn ' + (primary ? "btn-primary" : "btn-ghost") + ' btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener">' +
      '<span class="ico">' + ICONS[icon] + "</span>" + esc(label) + "</a>";
  }

  function caseStudy(p) {
    var live = p.status === "live", L = p.links || {};
    return '<div data-case="' + esc(p.id) + '">' +
      '<div class="project-top" style="justify-content:flex-start;gap:12px">' + statusBadge(p) + "</div>" +
      "<h2>" + esc(p.title) + '</h2><p class="lead">' + esc(p.tagline) + "</p>" +
      '<div class="case-grid"><div>' +
        '<div class="case-block"><h4>' + esc(U.caseProblem) + "</h4><p>" + esc(p.problem) + "</p></div>" +
        '<div class="case-block"><h4>' + esc(U.caseSolution) + "</h4><ul>" + p.solution.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="case-block"><h4>' + esc(U.caseStack) + "</h4>" + chips(p.stack) + "</div>" +
        (p.result ? '<div class="case-block"><h4>' + esc(U.caseResult) + "</h4><p>" + esc(p.result) + "</p></div>" : "") +
        '<div class="case-links">' + linkBtn(L.demo, p.type === "web" ? U.openSite : U.tryDemo, p.type === "web" ? "ext" : "send", true) +
          linkBtn(L.video, U.watchVideo, "play") + linkBtn(L.github, U.sourceCode, "code") + "</div>" +
        (live ? "" : '<p class="note">' + esc(U.inDevelopmentNote) + "</p>") +
      '</div><div class="case-visual' + (p.type === "web" ? " case-browser" : "") + '">' + visual(p) + "</div></div></div>";
  }

  var mailto = C.email ? "mailto:" + C.email + (C.emailSubject ? "?subject=" + encodeURIComponent(C.emailSubject) : "") : "";

  function btn(href, label, icon, primary, external) {
    return '<a class="btn ' + (primary ? "btn-primary" : "btn-ghost") + '" href="' + esc(href) + '"' +
      (external ? ' target="_blank" rel="noopener"' : "") + '><span class="ico">' + ICONS[icon] + "</span>" + esc(label) + "</a>";
  }

  /* Profiles shown as small links in the hero, About and footer */
  var profiles = [
    [C.upwork, "Upwork", "briefcase"],
    [C.github, "GitHub", "github"],
    [C.linkedin, "LinkedIn", "linkedin"],
    [C.fiverr, "Fiverr", "ext"],
    [asset(S.resume), U.resume, "file"]
  ].filter(function (x) { return x[0]; });

  function profileLinks(cls) {
    if (!profiles.length) return "";
    return '<div class="' + cls + '">' + profiles.map(function (x) {
      return '<a href="' + esc(x[0]) + '" target="_blank" rel="noopener"><span class="ico">' + ICONS[x[2]] + "</span>" + esc(x[1]) + "</a>";
    }).join("") + "</div>";
  }

  var heroButtons = [];
  if (mailto) heroButtons.push(btn(mailto, U.emailMe, "mail", true));
  if (C.telegram) heroButtons.push(btn(C.telegram, U.messageTelegram, "send", !mailto, true));

  var contactButtons = [];
  if (mailto) contactButtons.push(btn(mailto, C.email, "mail", true));
  if (C.upwork && C.upworkButton !== false) contactButtons.push(btn(C.upwork, U.hireUpwork, "briefcase", false, true));
  if (C.telegram) contactButtons.push(btn(C.telegram, "Telegram " + (C.telegramLabel || ""), "send", false, true));

  var avatar = S.photo
    ? '<img src="' + esc(asset(S.photo)) + '" alt="' + esc(S.name) + '" width="56" height="56">'
    : '<span class="logo-mark">' + esc(S.initials) + "</span>";

  /* ---------- Languages: switcher and links for search engines ---------- */
  var pageUrl = rootUrl + loc.dir;
  var langLinks = LOCALES.map(function (l) {
    var href = base + l.dir || "./";
    return '<a href="' + esc(href) + '" hreflang="' + l.code + '" lang="' + l.code + '" title="' + esc(l.name) + '"' +
      (l.code === loc.code ? ' aria-current="page"' : "") + ">" + l.label + "</a>";
  }).join("");
  var hreflang = LOCALES.map(function (l) {
    return '<link rel="alternate" hreflang="' + l.code + '" href="' + esc(rootUrl + l.dir) + '">';
  }).concat('<link rel="alternate" hreflang="x-default" href="' + esc(rootUrl) + '">').join("\n  ");
  var ogAlternates = LOCALES.filter(function (l) { return l.code !== loc.code; }).map(function (l) {
    return '<meta property="og:locale:alternate" content="' + l.ogLocale + '">';
  }).join("\n  ");

  /* ---------- SEO / social previews ---------- */
  var pageTitle = S.name + " | " + S.role;
  var description = S.description || S.sub;

  var VALUES = {
    lang: loc.code,
    base: base,
    pageTitle: esc(pageTitle),
    description: esc(description),
    siteUrl: esc(pageUrl),
    hreflang: hreflang,
    ogLocale: loc.ogLocale,
    ogAlternates: ogAlternates,
    ogImage: esc(/^https?:\/\//.test(S.ogImage) ? S.ogImage : (S.ogImage ? rootUrl + S.ogImage.replace(/^\/+/, "") : "")),
    ogImageAlt: esc(S.name + ", " + S.role),
    langLinks: langLinks,
    name: esc(S.name),
    initials: esc(S.initials),
    role: esc(S.role),
    roleLine: esc(S.roleLine || S.role),
    headline: esc(S.headline),
    sub: esc(S.sub),
    location: esc(S.location),
    languages: esc(S.languages),
    responseTime: esc(S.responseTime),
    heroAvatar: avatar,
    heroButtons: heroButtons.join("\n            "),
    heroLinks: profileLinks("hero-links"),
    aboutPhoto: S.photo ? '<img class="about-photo" src="' + esc(asset(S.photo)) + '" alt="' + esc(S.name) + '" width="320" height="320" loading="lazy">' : "",
    about: (S.about || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("\n            "),
    facts: (S.facts || []).map(function (f) { return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>"; }).join(""),
    aboutLinks: profileLinks("about-links"),
    year: String(new Date().getFullYear()),
    availPill: S.available ? '<span class="pill" id="availPill"><span class="dot"></span>' + esc(U.available) + "</span>" : "",
    heroVisual: heroProject ? phone(heroProject) : "",
    services: S.services.map(function (s) {
      return '<div class="card"><div class="service-icon ' + esc(s.icon) + '">' + (ICONS[s.icon] || "") + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>";
    }).join("\n          "),
    filters: FILTERS.map(function (key, i) {
      return '<button class="filter" role="tab" data-filter="' + key + '" aria-selected="' + (i === 0) + '">' + esc(U.filters[key]) + "</button>";
    }).join(""),
    projects: S.projects.map(function (p) {
      return '<button class="project" data-id="' + esc(p.id) + '" data-type="' + esc(p.type) + '">' +
        '<div class="project-cover t-' + esc(p.type) + '">' + visual(p) + "</div>" +
        '<div class="project-body"><div class="project-top">' + statusBadge(p) + "</div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.tagline) + "</p>" +
        chips(p.stack.slice(0, 4)) +
        '<span class="project-link">' + esc(U.viewCase) + ' <span class="ico">' + ICONS.arrow + "</span></span></div></button>";
    }).join("\n          "),
    cases: S.projects.map(caseStudy).join("\n    "),
    process: S.process.map(function (s) {
      return "<li><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
    }).join("\n          "),
    pricing: S.packages.map(function (k) {
      return '<div class="card price' + (k.featured ? ' featured" data-badge="' + esc(U.popular) : "") + '"><h3>' + esc(k.name) + '</h3><div class="price-amount">' + esc(k.price) + "</div><ul>" +
        k.features.map(function (f) { return '<li><span class="ico">' + ICONS.check + "</span>" + esc(f) + "</li>"; }).join("") +
        '</ul><a class="btn ' + (k.featured ? "btn-primary" : "btn-ghost") + ' btn-sm" href="#contact">' + esc(U.getQuote) + "</a></div>";
    }).join("\n          "),
    faq: S.faq.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("\n          "),
    contactButtons: contactButtons.join("\n            "),
    footerLinks: profileLinks("footer-links")
  };

  var html = template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, function (_, key) {
    if (key.indexOf("icon.") === 0) {
      var ic = ICONS[key.slice(5)];
      if (!ic) throw new Error("Unknown icon in template.html: " + key);
      return ic;
    }
    if (key.indexOf("ui.") === 0) {
      var s = U[key.slice(3)];
      if (typeof s !== "string") throw new Error("Missing text ui." + key.slice(3) + " for language " + loc.code);
      return esc(s);
    }
    if (!(key in VALUES)) throw new Error("Unknown placeholder in template.html: {{" + key + "}}");
    return VALUES[key];
  });

  return html.replace("<!doctype html>", "<!doctype html>\n<!-- Generated by build.js from template.html + config files. Do not edit by hand: run `node build.js`. -->");
}

/* ---------- Render ---------- */
LOCALES.forEach(function (loc) {
  var S = loc.file ? merge(JSON.parse(JSON.stringify(BASE)), loadConfig(loc.file, "SITE_TRANSLATION")) : BASE;
  var html = render(S, loc);
  var out = path.join(ROOT, loc.dir, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log((loc.dir || "") + "index.html built (" + loc.code + ", " + Math.round(Buffer.byteLength(html) / 1024) + " KB)");
});
