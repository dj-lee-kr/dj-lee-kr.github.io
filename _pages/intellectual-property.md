---
layout: page
title: Intellectual Property
permalink: /intellectual-property/
nav: true
nav_order: 5
---

<div class="ip-list">
  {% for record in site.data.cv.cv.sections["Intellectual Property"] %}
    <section class="ip-record" id="{{ record.kind | slugify }}">
      <div class="ip-meta">
        <h2>{{ record.kind }}</h2>
        <time datetime="{{ record.date | date: '%Y-%m-%d' }}">{{ record.date }}</time>
      </div>
      <h3>{{ record.name }}</h3>
      <p lang="ko">{{ record.summary }}</p>
      <ul>
        {% for detail in record.highlights %}
          <li>{{ detail }}</li>
        {% endfor %}
      </ul>
    </section>
  {% endfor %}
</div>
