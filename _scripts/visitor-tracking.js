---
permalink: /assets/js/visitor-tracking.js
---
/*
 * MapMyVisitors opt-in (the site's only visitor statistics; Google Analytics is disabled).
 * The original embed tag on the home page (#mapmyvisitors, see
 * _includes/site/visitor_tracker.liquid) stays inert until the visitor opts in on the
 * Privacy Notice page. The choice is stored in localStorage as "granted" or "denied".
 */
(function () {
  var KEY = "visitor-tracking-consent";
  if (window.location.hostname !== "{{ site.url | remove: 'https://' | remove: 'http://' }}") return;

  function getChoice() {
    try {
      return window.localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function init() {
    // Home page: activate the original embed tag after opt-in.
    var tag = document.getElementById("mapmyvisitors");
    if (tag && tag.type === "text/plain" && getChoice() === "granted") {
      var s = document.createElement("script");
      s.id = tag.id;
      s.src = tag.getAttribute("data-src");
      tag.parentNode.replaceChild(s, tag);
    }

    // Privacy Notice page: status and opt-in / opt-out buttons.
    var status = document.getElementById("tracking-consent-status");
    var controls = document.getElementById("tracking-consent-controls");
    function showStatus() {
      if (status)
        status.textContent =
          getChoice() === "granted" ? "Visitor statistics are currently enabled." : "Visitor statistics are currently disabled.";
    }
    showStatus();
    if (controls) {
      controls.hidden = false;
      controls.addEventListener("click", function (e) {
        var choice = e.target.getAttribute("data-consent");
        if (!choice) return;
        try {
          window.localStorage.setItem(KEY, choice);
        } catch (err) {}
        showStatus();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
