---
permalink: /assets/js/visitor-tracking.js
---
/*
 * Visitor statistics with MapMyVisitors (the site's only analytics service).
 * - Runs only on the production host; previews and localhost never load it.
 * - The MapMyVisitors widget is loaded only on the home page, into an off-screen,
 *   visibility-hidden container (#visitors-map), and only after the visitor accepts.
 * - The choice is stored in localStorage ("visitor-tracking-consent": "granted" | "denied")
 *   and can be changed at any time from the Privacy page.
 */
(function () {
  var PRODUCTION_HOST = "{{ site.url | remove: 'https://' | remove: 'http://' }}";
  var STORAGE_KEY = "visitor-tracking-consent";
  var PRIVACY_URL = "{{ '/privacy/' | relative_url }}";
  var MMV_SRC =
    "https://mapmyvisitors.com/map.js?cl=bac6d2&w=300&t=n&d=ygyhAi8KvmKdQRqSQ109eANyTsZKHX45K4MJPNjzMus&co=f3f5f7&ct=333333&cmo=34699a&cmn=d97757";

  if (window.location.hostname !== PRODUCTION_HOST) return;

  function getChoice() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setChoice(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  // Clean up state left by the former Google Analytics integration.
  function removeLegacyAnalytics() {
    try {
      window.localStorage.removeItem("analytics-consent");
    } catch (e) {}
    var host = window.location.hostname;
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  function trackerContainer() {
    return document.getElementById("visitors-map");
  }

  // Loaded at most once per page, only where the hidden container exists (home page).
  function loadVisitorMap() {
    var container = trackerContainer();
    if (!container || window.__mmvLoaded) return;
    window.__mmvLoaded = true;
    var s = document.createElement("script");
    s.type = "text/javascript";
    s.id = "mapmyvisitors";
    s.src = MMV_SRC;
    container.appendChild(s);
  }

  function removeBanner() {
    var b = document.getElementById("tracking-consent");
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById("tracking-consent")) return;
    var banner = document.createElement("div");
    banner.id = "tracking-consent";
    banner.className = "consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Visitor statistics consent");
    banner.innerHTML =
      '<p class="consent-banner__text">This site uses MapMyVisitors to count visits and their approximate location. ' +
      '<a href="' +
      PRIVACY_URL +
      '">Privacy notice</a></p>' +
      '<div class="consent-banner__actions">' +
      '<button type="button" class="consent-banner__button" data-consent="denied">Decline</button>' +
      '<button type="button" class="consent-banner__button consent-banner__button--primary" data-consent="granted">Accept</button>' +
      "</div>";
    banner.addEventListener("click", function (e) {
      var choice = e.target && e.target.getAttribute("data-consent");
      if (!choice) return;
      setChoice(choice);
      removeBanner();
      if (choice === "granted") loadVisitorMap();
      updateStatus();
    });
    document.body.appendChild(banner);
  }

  function updateStatus() {
    var el = document.getElementById("tracking-consent-status");
    if (!el) return;
    var choice = getChoice();
    el.textContent =
      choice === "granted"
        ? "Visitor statistics are currently enabled."
        : choice === "denied"
          ? "Visitor statistics are currently disabled."
          : "You have not made a choice yet.";
  }

  // Public hook used by the Privacy page to change the choice.
  window.visitorTrackingConsent = {
    change: function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      if (window.__mmvLoaded) {
        window.location.reload();
        return;
      }
      updateStatus();
      showBanner();
    },
  };

  function init() {
    removeLegacyAnalytics();
    var choice = getChoice();
    if (choice === "granted") loadVisitorMap();
    else if (choice !== "denied" && trackerContainer()) showBanner();
    updateStatus();
    var btn = document.getElementById("tracking-consent-change");
    if (btn) {
      btn.hidden = false;
      btn.addEventListener("click", window.visitorTrackingConsent.change);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
