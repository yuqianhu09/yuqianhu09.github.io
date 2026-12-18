---
layout: page
permalink: /patents/
title: Patents
body_class: page-v2
description: Patents of Yuqian Hu — patent applications and grants in wireless sensing, signal processing and machine learning for perception, grouped by patent family.
nav: false
---

{%- assign families = site.data.patents -%}
{%- assign n_filings = 0 -%}
{%- assign n_granted = 0 -%}
{%- assign jurisdictions = '' -%}
{%- for fam in families -%}
{%- assign n_filings = n_filings | plus: fam.filings.size -%}
{%- for f in fam.filings -%}
{%- if f.status == 'granted' -%}{%- assign n_granted = n_granted | plus: 1 -%}{%- endif -%}
{%- unless jurisdictions contains f.jurisdiction -%}{%- assign jurisdictions = jurisdictions | append: f.jurisdiction | append: ',' -%}{%- endunless -%}
{%- endfor -%}
{%- endfor -%}
{%- assign jurisdictions = jurisdictions | split: ',' | sort -%}

<p class="pub-page-intro">Patent applications and grants across multiple jurisdictions, grouped by patent family.</p>

<dl class="patent-stats" aria-label="Portfolio counts">
  <div><dt>{{ families.size }}</dt><dd>Patent Families</dd></div>
  <div><dt>{{ n_filings }}</dt><dd>Patent Filings</dd></div>
  <div><dt>{{ n_granted }}</dt><dd>Granted Patents</dd></div>
</dl>

<form class="patent-filters" id="patent-filters" hidden aria-label="Filter patents">
  <label>Jurisdiction
    <select name="jurisdiction">
      <option value="">All</option>
      {%- for j in jurisdictions -%}<option value="{{ j }}">{{ j }}</option>{%- endfor -%}
    </select>
  </label>
  <label>Status
    <select name="status">
      <option value="">All</option>
      <option value="granted">Granted Patent</option>
      <option value="application">Patent Application</option>
    </select>
  </label>
  <p class="patent-filters__count" aria-live="polite"></p>
</form>

<h2 class="sr-only">Patent families</h2>

<ol class="patent-list" id="patent-list">
  {%- for fam in families -%}
    <li class="patent-family" id="patent-{{ fam.id }}">
      <h3 class="pub__title">{{ fam.title }}</h3>
      <ul class="patent-filings">
        {%- for f in fam.filings -%}
          <li class="patent-filing" data-jurisdiction="{{ f.jurisdiction }}" data-status="{{ f.status }}">
            <p class="pub__authors">{% include site/authors.liquid authors=f.inventors %}</p>
            <dl class="patent-meta">
              <div><dt>Jurisdiction</dt><dd>{{ f.office }} ({{ f.jurisdiction }})</dd></div>
              <div>
                <dt>Status</dt>
                <dd>
                  {%- if f.status == 'granted' -%}Granted Patent{%- else -%}Patent Application{%- endif -%}
                </dd>
              </div>
              {%- if f.application_number -%}
                <div><dt>Application</dt><dd>{{ f.application_number }}, filed {{ f.filing_date | date: '%b %-d, %Y' }}</dd></div>
              {%- elsif f.identifier -%}
                <div><dt>Number</dt><dd>{{ f.identifier }}, filed {{ f.filing_date | date: '%b %-d, %Y' }}</dd></div>
              {%- endif -%}
              {%- if f.publication_number -%}
                <div><dt>Publication</dt><dd>{{ f.publication_number }}{% if f.publication_date %}, {{ f.publication_date | date: '%b %-d, %Y' }}{% endif %}</dd></div>
              {%- endif -%}
              {%- if f.grant_number -%}
                <div><dt>Patent</dt><dd>{{ f.grant_number }}, granted {{ f.grant_date | date: '%b %-d, %Y' }}</dd></div>
              {%- endif -%}
              {%- if f.title_as_listed -%}
                <div><dt>Listed title</dt><dd>{{ f.title_as_listed }}</dd></div>
              {%- endif -%}
            </dl>
            <ul class="inline-links">
              <li><a href="{{ f.link }}">{% if f.verified %}Patent record{% else %}Reference{% endif %}</a></li>
            </ul>
          </li>
        {%- endfor -%}
      </ul>
    </li>
  {%- endfor -%}
</ol>

<script>
  (function () {
    var form = document.getElementById("patent-filters");
    if (!form) return;
    form.hidden = false;
    var count = form.querySelector(".patent-filters__count");
    function apply() {
      var j = form.jurisdiction.value, s = form.status.value, shown = 0;
      document.querySelectorAll("#patent-list .patent-family").forEach(function (fam) {
        var visible = 0;
        fam.querySelectorAll(".patent-filing").forEach(function (row) {
          var ok = (!j || row.dataset.jurisdiction === j) && (!s || row.dataset.status === s);
          row.hidden = !ok;
          if (ok) visible++;
        });
        fam.hidden = visible === 0;
        shown += visible;
      });
      count.textContent = shown + (shown === 1 ? " filing shown" : " filings shown");
    }
    form.addEventListener("change", apply);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    apply();
  })();
</script>
