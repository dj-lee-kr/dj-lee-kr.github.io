---
layout: default
title: IP
description: Intellectual Property
permalink: /intellectual-property/
nav: true
nav_order: 5
---

{% assign years = site.data.cv.cv.sections["Intellectual Property"] | group_by_exp: "record", "record.date | date: '%Y'" %}

<div class="post">
  <header class="post-header">
    <h1 class="post-title">{{ page.description }}</h1>
  </header>
  <article>
    <div class="publications ip-list">
      {% for year in years %}
        <h2 class="bibliography">{{ year.name }}</h2>
        <ol class="bibliography">
          {% for record in year.items %}
            {% assign filing = record.highlights.first | split: " · " %}
            <li class="ip-record" id="{{ record.kind | slugify }}">
              <div class="row">
                <div class="col col-sm-2 abbr">
                  <span class="badge" title="{{ record.kind }}">{{ record.kind | split: " " | first }}</span>
                </div>
                <div class="col-sm-8">
                  <h3 class="title">
                    <span lang="en">{{ record.name }}</span>
                    {% if record.summary %}<span lang="ko">{{ record.summary }}</span>{% endif %}
                  </h3>
                  <div class="periodical">
                    <em>{{ filing.last }}</em> · <span>{{ filing.first }}</span> ·
                    <time datetime="{{ record.date | date: '%Y-%m-%d' }}">{{ record.date }}</time>
                  </div>
                  {% for detail in record.highlights offset: 1 %}
                    <div class="ip-credit">{{ detail | replace: "Dongjun Lee", "<em>Dongjun Lee</em>" }}</div>
                  {% endfor %}
                </div>
              </div>
            </li>
          {% endfor %}
        </ol>
      {% endfor %}
    </div>
  </article>
</div>
