---
permalink: /assets/js/google-analytics-setup.js
---
/*
 * Google Analytics 4 with an opt-in consent banner.
 * - Runs only on the production host; previews and localhost never load GA.
 * - gtag.js is loaded at most once per page, and only after the visitor accepts.
 * - Advertising features are disabled (Google signals, ad personalization, ad storage).
 * - The choice is stored in localStorage ("analytics-consent": "granted" | "denied") and
 *   can be changed at any time from the Privacy page.
 */
(function () {
  var MEASUREMENT_ID = "{{ site.google_analytics }}";
  var PRODUCTION_HOST = "{{ site.url | remove: 'https://' | remove: 'http://' }}";
  var STORAGE_KEY = "analytics-consent";
  var PRIVACY_URL = "{{ '/privacy/' | relative_url }}";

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

  function deleteAnalyticsCookies() {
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

  function loadAnalytics() {
    if (window.__ga4Loaded) return;
    window.__ga4Loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
    document.head.appendChild(s);
  }

  function removeBanner() {
    var b = document.getElementById("analytics-consent");
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById("analytics-consent")) return;
    var banner = document.createElement("div");
    banner.id = "analytics-consent";
    banner.className = "consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Analytics consent");
    banner.innerHTML =
      '<p class="consent-banner__text">This site uses Google Analytics to understand how visitors use it. ' +
      'No advertising features are used. <a href="' + PRIVACY_URL + '">Privacy notice</a></p>' +
      '<div class="consent-banner__actions">' +
      '<button type="button" class="consent-banner__button" data-consent="denied">Decline</button>' +
      '<button type="button" class="consent-banner__button consent-banner__button--primary" data-consent="granted">Accept</button>' +
      "</div>";
    banner.addEventListener("click", function (e) {
      var choice = e.target && e.target.getAttribute("data-consent");
      if (!choice) return;
      setChoice(choice);
      removeBanner();
      if (choice === "granted") loadAnalytics();
      else deleteAnalyticsCookies();
      updateStatus();
    });
    document.body.appendChild(banner);
  }

  function updateStatus() {
    var el = document.getElementById("analytics-consent-status");
    if (!el) return;
    var choice = getChoice();
    el.textContent = choice === "granted" ? "Analytics is currently enabled." : choice === "denied" ? "Analytics is currently disabled." : "You have not made a choice yet.";
  }

  // Public hook used by the Privacy page to change the choice.
  window.analyticsConsent = {
    change: function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      deleteAnalyticsCookies();
      if (window.__ga4Loaded) {
        window.location.reload();
        return;
      }
      updateStatus();
      showBanner();
    },
  };

  function init() {
    var choice = getChoice();
    if (choice === "granted") loadAnalytics();
    else if (choice !== "denied") showBanner();
    updateStatus();
    var btn = document.getElementById("analytics-consent-change");
    if (btn) {
      btn.hidden = false;
      btn.addEventListener("click", window.analyticsConsent.change);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
