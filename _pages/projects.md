---
layout: page
title: Projects
permalink: /projects/
body_class: page-v2
description: Featured research projects by Yuqian Hu in foundation models, benchmarking, time-series modeling, sensor data quality and multimodal learning.
nav: false
---

<p class="section__lede">
  Selected research spanning foundation models, benchmarks, data quality, robust time-series modeling and multimodal learning.
  See <a href="{{ '/publications/' | relative_url }}">all publications</a> for the complete list.
</p>

<h2 class="sr-only">Featured projects</h2>

<ul class="projects-grid">
  {%- for project in site.data.projects -%}
    {% include site/project_card.liquid project=project %}
  {%- endfor -%}
</ul>
