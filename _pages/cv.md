---
layout: page
permalink: /cv/
title: CV
nav: false
nav_order: 1
cv_pdf: /assets/rendercv/rendercv_output/Dongjun_Lee_CV.pdf
---

{% assign cv = site.data.cv.cv %}

<div class="academic-cv">
  <div class="cv-contact">
    <span>{{ cv.name }} · <a href="mailto:{{ cv.email }}">{{ cv.email }}</a></span>
    <a class="publication-detail-button" href="{{ page.cv_pdf | relative_url }}">Download CV (PDF)</a>
  </div>
  {% for section in cv.sections %}
    <section id="{{ section[0] | slugify }}">
      <h2>{{ section[0] }}</h2>
      {% for item in section[1] %}
        {% if item.bullet %}
          <p>{{ item.bullet }}</p>
        {% elsif item.label %}
          <p><strong>{{ item.label }}</strong> · {{ item.details }}</p>
        {% elsif item.institution or item.company or item.name or item.title %}
          <div class="cv-record">
            <div class="cv-heading">
              <h3>
                {% if item.institution %}
                  {{ item.degree }} in {{ item.area }}
                {% elsif item.doi %}
                  <a href="https://doi.org/{{ item.doi }}">{{ item.title }}</a>
                {% else %}
                  {{ item.position | default: item.name | default: item.title }}
                {% endif %}
              </h3>
              <span>
                {% assign date_text = item.date | append: "" %}
                {% if item.start_date %}
                  {{ item.start_date | append: "-01" | date: "%b %Y" }} –
                  {% if item.end_date == "present" %}present{% else %}{{ item.end_date | append: "-01" | date: "%b %Y" }}{% endif %}
                {% elsif date_text.size == 7 %}
                  {{ date_text | append: "-01" | date: "%b %Y" }}
                {% elsif date_text.size == 10 %}
                  {{ date_text | date: "%b %-d, %Y" }}
                {% else %}
                  {{ date_text }}
                {% endif %}
              </span>
            </div>
            {% if item.institution or item.company %}
              <p>{{ item.institution | default: item.company }} · {{ item.location }}</p>
            {% elsif item.location %}
              <p>{{ item.location }}</p>
            {% endif %}
            {% if item.authors %}
              <p>{{ item.authors | join: ", " | markdownify | remove: '<p>' | remove: '</p>' }}</p>
              <p><em>{{ item.journal }}</em></p>
            {% endif %}
            {% if item.summary %}<p>{{ item.summary }}</p>{% endif %}
            {% if item.highlights %}
              <ul>
                {% for detail in item.highlights %}
                  <li>{{ detail }}</li>
                {% endfor %}
              </ul>
            {% endif %}
          </div>
        {% else %}
          <p>{{ item }}</p>
        {% endif %}
      {% endfor %}
    </section>
  {% endfor %}
</div>
