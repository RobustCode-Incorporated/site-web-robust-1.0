/*
 * Cookie consent for robust-code.com.
 *
 * Nothing non-essential runs before the visitor chooses. Two optional
 * categories, both off by default:
 *   - analytics: our own CRM tracker (RCM crm.js, cookies _crm_v / _crm_fs)
 *   - zoominfo:  ZoomInfo WebSights company identification (zi-tag.js)
 * Vercel Web Analytics is cookieless and stays outside this banner.
 *
 * The choice is kept in localStorage ("rc-consent") for 6 months, then asked again.
 * Any element with [data-cookie-settings] reopens the preferences.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "rc-consent";
  var VERSION = 1;
  var MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000; // ~6 months
  var POLICY_PATH = "/legal/cookie-policy.html";

  var CRM_SRC = "https://robust-costumer-management-app.vercel.app/t/crm.js";
  var CRM_SITE = "cmp_60cc8450";
  var ZI_PROJECT_KEY = "aedb9b05971796132089";
  var ZI_SRC = "https://js.zi-scripts.com/zi-tag.js";

  var TEXT = {
    en: {
      title: "Your privacy, your choice",
      body: "We use strictly necessary storage to run this site. With your consent, we also measure visits with our own CRM and use ZoomInfo to recognise which company a visit comes from (from its network address). Nothing optional runs until you choose.",
      accept: "Accept all",
      reject: "Reject all",
      customize: "Customize",
      save: "Save choices",
      policy: "Cookie policy",
      necessary: "Strictly necessary",
      necessaryDesc: "Language choice and this consent record. Always on.",
      analytics: "Audience measurement",
      analyticsDesc: "Our own CRM (RCM) counts visits and where they come from. Cookies _crm_v and _crm_fs, 13 months.",
      zoominfo: "Company identification",
      zoominfoDesc: "ZoomInfo WebSights matches your network address to a company name, sector and size. ZoomInfo is a US provider and may set its own identifiers.",
      alwaysOn: "Always on",
      settings: "Cookie settings"
    },
    fr: {
      title: "Votre vie privée, votre choix",
      body: "Nous utilisons un stockage strictement nécessaire au fonctionnement du site. Avec votre accord, nous mesurons aussi les visites avec notre propre CRM et utilisons ZoomInfo pour reconnaître l'entreprise d'où provient une visite (à partir de son adresse réseau). Rien d'optionnel ne s'exécute avant votre choix.",
      accept: "Tout accepter",
      reject: "Tout refuser",
      customize: "Personnaliser",
      save: "Enregistrer mes choix",
      policy: "Politique cookies",
      necessary: "Strictement nécessaires",
      necessaryDesc: "Choix de langue et enregistrement de ce consentement. Toujours actifs.",
      analytics: "Mesure d'audience",
      analyticsDesc: "Notre propre CRM (RCM) compte les visites et leur provenance. Cookies _crm_v et _crm_fs, 13 mois.",
      zoominfo: "Identification de l'entreprise",
      zoominfoDesc: "ZoomInfo WebSights associe votre adresse réseau à un nom d'entreprise, un secteur et une taille. ZoomInfo est un prestataire américain qui peut déposer ses propres identifiants.",
      alwaysOn: "Toujours actifs",
      settings: "Paramètres cookies"
    }
  };

  // Same order as i18n.js detectLang (URL, stored choice, browser), except
  // that pages built in French (/fr/...) always stay French.
  function lang() {
    if ((document.documentElement.getAttribute("lang") || "").slice(0, 2) === "fr" && /^\/fr\//.test(window.location.pathname)) return "fr";
    var candidates = [];
    try { candidates.push(new URLSearchParams(window.location.search).get("lang")); } catch (e) {}
    try { candidates.push(window.localStorage.getItem("rc-lang")); } catch (e) {}
    candidates.push((navigator.language || "").slice(0, 2).toLowerCase());
    for (var i = 0; i < candidates.length; i++) if (candidates[i] && TEXT[candidates[i]]) return candidates[i];
    return "en";
  }

  function t(key) { return TEXT[lang()][key]; }

  // ---- storage -------------------------------------------------------------

  function readConsent() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (!c || c.v !== VERSION || typeof c.ts !== "number") return null;
      if (Date.now() - c.ts > MAX_AGE_MS) return null;
      return { analytics: c.analytics === true, zoominfo: c.zoominfo === true, ts: c.ts };
    } catch (e) {
      return null;
    }
  }

  function writeConsent(choice) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: VERSION,
        analytics: !!choice.analytics,
        zoominfo: !!choice.zoominfo,
        ts: Date.now()
      }));
    } catch (e) {}
  }

  // ---- optional scripts ----------------------------------------------------

  var loaded = { analytics: false, zoominfo: false };

  function loadAnalytics() {
    if (loaded.analytics) return;
    loaded.analytics = true;
    var s = document.createElement("script");
    s.src = CRM_SRC;
    s.setAttribute("data-site", CRM_SITE);
    s.async = true;
    (document.head || document.documentElement).appendChild(s);
  }

  function loadZoomInfo() {
    if (loaded.zoominfo) return;
    loaded.zoominfo = true;
    window.ZIProjectKey = ZI_PROJECT_KEY;
    var s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = ZI_SRC;
    (document.body || document.documentElement).appendChild(s);
  }

  function apply(choice) {
    if (choice.analytics) loadAnalytics();
    if (choice.zoominfo) loadZoomInfo();
  }

  // Remove what a withdrawn category left behind. Scripts already running
  // cannot be unloaded, so the page reloads afterwards.
  function expireCookies(match) {
    var host = window.location.hostname;
    var parts = host.split(".");
    var domains = ["", host];
    for (var i = 1; i < parts.length - 1; i++) domains.push("." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (pair) {
      var name = pair.split("=")[0].trim();
      if (!name || !match(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; max-age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function clearStorage(match) {
    [window.localStorage, window.sessionStorage].forEach(function (store) {
      try {
        for (var i = store.length - 1; i >= 0; i--) {
          var k = store.key(i);
          if (k && match(k)) store.removeItem(k);
        }
      } catch (e) {}
    });
  }

  function isCrm(name) { return name.indexOf("_crm_") === 0; }
  function isZoomInfo(name) { return /^_?zi/i.test(name) && name !== STORAGE_KEY; }

  function save(choice) {
    var previous = readConsent();
    writeConsent(choice);
    var withdrew =
      (previous && previous.analytics && !choice.analytics) ||
      (previous && previous.zoominfo && !choice.zoominfo) ||
      (loaded.analytics && !choice.analytics) ||
      (loaded.zoominfo && !choice.zoominfo);
    if (!choice.analytics) expireCookies(isCrm);
    if (!choice.zoominfo) { expireCookies(isZoomInfo); clearStorage(isZoomInfo); }
    closeBanner();
    if (withdrew) { window.location.reload(); return; }
    apply(choice);
  }

  // ---- UI ------------------------------------------------------------------

  var CSS = [
    ".rc-consent{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:560px;margin-left:auto;",
    "background:#0d0d0f;color:#fff;border:1px solid rgba(255,255,255,.14);border-radius:14px;",
    "box-shadow:0 20px 60px rgba(0,0,0,.55);padding:20px;font:inherit;font-size:14px;line-height:1.5}",
    ".rc-consent h2{margin:0 0 8px;font-size:16px;font-weight:600;color:#fff}",
    ".rc-consent p{margin:0 0 14px;color:#a1a1aa}",
    ".rc-consent a{color:#00e5ff;text-decoration:underline}",
    ".rc-consent__actions{display:flex;flex-wrap:wrap;gap:8px}",
    ".rc-consent__btn{flex:1 1 140px;min-height:42px;padding:10px 14px;border-radius:10px;cursor:pointer;font:inherit;font-weight:600;",
    "border:1px solid rgba(255,255,255,.28);background:transparent;color:#fff}",
    ".rc-consent__btn:hover{border-color:#00e5ff}",
    ".rc-consent__btn:focus-visible,.rc-consent input:focus-visible{outline:2px solid #00e5ff;outline-offset:2px}",
    ".rc-consent__btn--link{flex:0 0 auto;border-color:transparent;color:#a1a1aa;text-decoration:underline;font-weight:500}",
    ".rc-consent__prefs{display:none;margin:0 0 14px;border-top:1px solid rgba(255,255,255,.1)}",
    ".rc-consent.is-custom .rc-consent__prefs{display:block}",
    ".rc-consent__row{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.1)}",
    ".rc-consent__row label{flex:1;cursor:pointer}",
    ".rc-consent__row strong{display:block;color:#fff;font-weight:600}",
    ".rc-consent__row span{display:block;color:#a1a1aa;font-size:13px}",
    ".rc-consent__row input{width:20px;height:20px;margin-top:2px;accent-color:#00e5ff;flex:0 0 auto}",
    ".rc-consent__on{font-size:12px;color:#00e5ff;white-space:nowrap;margin-top:2px}",
    ".rc-consent .rc-consent__save{display:none}",
    ".rc-consent.is-custom .rc-consent__save{display:block}",
    ".rc-consent.is-custom .rc-consent__customize{display:none}",
    "@media (max-width:480px){.rc-consent{left:12px;right:12px;bottom:12px;padding:16px}}",
    ".rc-cookie-settings{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left}",
    ".rc-cookie-settings:hover{text-decoration:underline}"
  ].join("");

  var root = null;

  function injectCss() {
    if (document.getElementById("rc-consent-css")) return;
    var st = document.createElement("style");
    st.id = "rc-consent-css";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function row(id, title, desc, checked) {
    return '<div class="rc-consent__row"><label for="' + id + '"><strong>' + title + "</strong><span>" + desc +
      '</span></label><input type="checkbox" id="' + id + '"' + (checked ? " checked" : "") + "></div>";
  }

  function closeBanner() {
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
  }

  function openBanner(custom) {
    closeBanner();
    injectCss();
    var current = readConsent() || { analytics: false, zoominfo: false };
    root = document.createElement("section");
    root.className = "rc-consent" + (custom ? " is-custom" : "");
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "false");
    root.setAttribute("aria-labelledby", "rc-consent-title");
    root.setAttribute("lang", lang());
    root.innerHTML =
      '<h2 id="rc-consent-title">' + t("title") + "</h2>" +
      "<p>" + t("body") + ' <a href="' + POLICY_PATH + '">' + t("policy") + "</a></p>" +
      '<div class="rc-consent__prefs">' +
        '<div class="rc-consent__row"><label><strong>' + t("necessary") + "</strong><span>" + t("necessaryDesc") +
        '</span></label><span class="rc-consent__on">' + t("alwaysOn") + "</span></div>" +
        row("rc-consent-analytics", t("analytics"), t("analyticsDesc"), current.analytics) +
        row("rc-consent-zoominfo", t("zoominfo"), t("zoominfoDesc"), current.zoominfo) +
      "</div>" +
      '<div class="rc-consent__actions">' +
        '<button type="button" class="rc-consent__btn" data-act="reject">' + t("reject") + "</button>" +
        '<button type="button" class="rc-consent__btn" data-act="accept">' + t("accept") + "</button>" +
        '<button type="button" class="rc-consent__btn rc-consent__save" data-act="save">' + t("save") + "</button>" +
        '<button type="button" class="rc-consent__btn rc-consent__btn--link rc-consent__customize" data-act="customize">' + t("customize") + "</button>" +
      "</div>";

    root.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!btn) return;
      var act = btn.getAttribute("data-act");
      if (act === "accept") save({ analytics: true, zoominfo: true });
      else if (act === "reject") save({ analytics: false, zoominfo: false });
      else if (act === "customize") { root.classList.add("is-custom"); root.querySelector("#rc-consent-analytics").focus(); }
      else if (act === "save") save({
        analytics: root.querySelector("#rc-consent-analytics").checked,
        zoominfo: root.querySelector("#rc-consent-zoominfo").checked
      });
    });

    document.body.appendChild(root);
    if (custom) root.querySelector("#rc-consent-analytics").focus();
  }

  // "Cookie settings" entry in the legal column of the footer, plus any
  // [data-cookie-settings] element placed in a page.
  function addFooterLink() {
    var nav = document.querySelector('.site-footer nav[aria-label="Legal"]');
    if (!nav || nav.querySelector("[data-cookie-settings]")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rc-cookie-settings";
    b.setAttribute("data-cookie-settings", "");
    b.setAttribute("data-i18n", "common.footer.cookieSettings");
    b.textContent = t("settings");
    nav.appendChild(b);
  }

  function init() {
    addFooterLink();
    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-cookie-settings]") : null;
      if (!el) return;
      e.preventDefault();
      openBanner(true);
    });
    // Re-render an open banner when the visitor switches language.
    document.addEventListener("click", function (e) {
      if (!root || !e.target.closest || !e.target.closest("[data-lang-toggle]")) return;
      setTimeout(function () { if (root) openBanner(root.classList.contains("is-custom")); }, 0);
    });
    var choice = readConsent();
    if (choice) apply(choice);
    else openBanner(false);
  }

  window.rcConsent = {
    open: function () { openBanner(true); },
    get: readConsent
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
