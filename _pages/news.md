---
layout: page
title: News
permalink: /news/
nav: true
nav_order: 2
---

{% assign years = site.news | sort: "date" | reverse | group_by_exp: "item", "item.date | date: '%Y'" %}

<div class="news-archive">
  {% for year in years %}
    <h2>{{ year.name }}</h2>
    <ul class="news-index">
      {% for item in year.items %}
        <li>
          <a class="news-index-item" href="{{ item.url | relative_url }}">
            <span class="news-index-tag">{{ item.tag }}</span>
            <div class="news-index-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.summary }}</p>
              <time datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: "%b %-d, %Y" }}</time>
            </div>
            {% if item.figure %}
              <img src="{{ item.figure.image | prepend: '/assets/img/research/' | relative_url }}" alt="" loading="lazy">
            {% endif %}
          </a>
        </li>
      {% endfor %}
    </ul>
  {% endfor %}
</div>
