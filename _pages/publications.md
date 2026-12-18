---
layout: page
permalink: /publications/
title: Publications
body_class: page-v2
description: Complete list of publications by Yuqian Hu in reverse chronological order, covering machine learning for sensing, foundation models, benchmarks, WiFi and mmWave perception, and multimodal learning.
nav: false
---

{%- assign by_year = site.data.publications | group_by: 'year' | sort: 'name' | reverse -%}

<p class="pub-page-intro">
  {{ site.data.publications | size }} publications, newest first. My name is shown in <strong class="pub__me">bold</strong>.
  For citation metrics, see my <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar profile</a>.
</p>

<nav class="pub-years" aria-label="Jump to year">
  {%- for group in by_year -%}
    <a href="#year-{{ group.name }}">{{ group.name }}</a>{% unless forloop.last %}<span aria-hidden="true"> · </span>{% endunless %}
  {%- endfor -%}
</nav>

{%- for group in by_year -%}

  <h2 class="pub-year" id="year-{{ group.name }}">{{ group.name }}</h2>
  <ol class="pub-list">
    {%- for pub in group.items -%}
      {% include site/pub_entry.liquid pub=pub thumb=true %}
    {%- endfor -%}
  </ol>
{%- endfor -%}
