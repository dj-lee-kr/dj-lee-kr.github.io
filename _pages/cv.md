---
layout: page
permalink: /cv/
title: CV
nav: true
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
      {% assign first_item = section[1] | first %}
      {% if first_item.bullet %}
        <ul class="cv-interests">
          {% for item in section[1] %}
            <li>{{ item.bullet }}</li>
          {% endfor %}
        </ul>
      {% elsif first_item.label %}
        <dl class="cv-skills">
          {% for item in section[1] %}
            <dt>{{ item.label }}</dt>
            <dd>{{ item.details }}</dd>
          {% endfor %}
        </dl>
      {% else %}
        {% for item in section[1] %}
          {% if item.institution or item.company or item.name or item.title %}
            <div class="cv-record">
              <span class="cv-date">
                {% assign date_text = item.date | append: "" %}
                {% if item.start_date %}
                  {{ item.start_date | append: "-01" | date: "%b %Y" }} –
                  {% if item.end_date == "present" %}present{% else %}{{ item.end_date | append: "-01" | date: "%b %Y" }}{% endif %}
                {% elsif date_text.size == 7 %}
                  {{ date_text | append: "-01" | date: "%b %Y" }}
                {% elsif date_text.size == 10 %}
                  {{ date_text | date: "%b %-d, %Y" }}
                {% else %}
                  {{ date_text | default: item.location }}
                {% endif %}
              </span>
              <div class="cv-description">
                <h3>
                  {% if item.institution %}
                    {{ item.degree }} in {{ item.area }}
                  {% elsif item.doi %}
                    <a href="https://doi.org/{{ item.doi }}">{{ item.title }}</a>
                  {% else %}
                    {{ item.position | default: item.name | default: item.title }}
                  {% endif %}
                </h3>
                {% if item.institution or item.company %}
                  <p class="cv-venue">{{ item.institution | default: item.company }} · {{ item.location }}</p>
                {% elsif item.location %}
                  {% if item.date or item.start_date %}<p class="cv-venue">{{ item.location }}</p>{% endif %}
                {% endif %}
                {% if item.authors %}
                  {% assign shared = item.co_first_authors | default: 0 | plus: 0 %}
                  <p class="cv-authors">
                    {%- for author in item.authors -%}
                      {{- author | replace: "**", "*" | markdownify | strip | remove: '<p>' | remove: '</p>' -}}
                      {%- if forloop.index <= shared -%}<sup>*</sup>{%- endif -%}
                      {%- unless forloop.last -%}, {% endunless %}
                    {%- endfor -%}
                    {% if item.co_first_authors %}
                      <small class="author-credit">* {% if item.authors contains "**이동준**" %}공동 1저자{% else %}Co-first authors{% endif %}</small>
                    {% endif %}
                  </p>
                  <p class="cv-venue"><em>{{ item.journal }}</em></p>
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
            </div>
          {% else %}
            <p class="cv-summary">{{ item }}</p>
          {% endif %}
        {% endfor %}
      {% endif %}
    </section>
  {% endfor %}
</div>
