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
  {% include_relative cv/_icons.liquid %}
  <aside class="cv-guide" aria-label="CV navigation">
    <div class="cv-illustration">
      <div class="cv-orbit" aria-hidden="true">
        <svg viewBox="0 0 360 360" fill="none">
          <defs>
            <clipPath id="cv-silhouette" clipPathUnits="objectBoundingBox">
              <path transform="scale(.000797448)" d="M658 156 Q719 113 794 139 Q856 155 903 212 Q967 264 1008 370 Q1028 416 1017 459 Q1046 541 1000 621 L990 672 Q993 702 985 730 Q995 878 896 1000 C850 1058 832 1085 755 1090 Q663 1095 533 1019 Q472 985 449 940 Q432 908 419 906 Q388 911 359 884 Q321 867 302 834 C264 775 267 734 274 710 L248 633 Q216 578 229 522 Q217 462 253 403 Q307 242 448 173 Q566 95 658 156Z"/>
            </clipPath>
            <path id="cv-star" d="M0 -11C1 -2 2 -1 11 0C2 1 1 2 0 11C-1 2 -2 1 -11 0C-2 -1 -1 -2 0 -11Z" fill="currentColor"/>
          </defs>
          <g stroke="currentColor" transform="rotate(-28 180 180)">
            <ellipse cx="180" cy="180" rx="180" ry="112" opacity=".28"/>
            <circle cx="0" cy="180" r="4" fill="currentColor" stroke="none"/>
            <circle cx="360" cy="180" r="5" fill="var(--global-bg-color)" stroke-width="1.5"/>
          </g>
          <use href="#cv-star" transform="translate(66 86) scale(1.2)"/>
          <use href="#cv-star" transform="translate(85 67) scale(.55)" opacity=".65"/>
          <use href="#cv-star" transform="translate(296 263) scale(.95)"/>
        </svg>
      </div>
      <div class="cv-head">
        <button id="face" type="button" aria-label="Make Dongjun smile">
          <img id="portrait" src="{{ '/assets/img/glossy_face.png' | relative_url }}" alt="" width="1254" height="1254" loading="eager" fetchpriority="high" draggable="false">
          <canvas width="612" height="528" aria-hidden="true"></canvas>
        </button>
      </div>
    </div>
    <nav class="cv-chapters" aria-label="CV sections" hidden>
      <span class="cv-current"></span>
      <div class="cv-steps">
        <a class="cv-previous" aria-label="Previous section">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14.5 12 7.5l7 7"/></svg>
        </a>
        <span class="cv-index"></span>
        <a class="cv-next" aria-label="Next section">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9.5 7 7 7-7"/></svg>
        </a>
      </div>
    </nav>
  </aside>
  <div class="cv-content">
    <section class="cv-intro" id="summary" aria-label="Summary">
      <div class="cv-identity">
        <span class="cv-eyebrow"><span aria-hidden="true">👋</span> Hi, I’m</span>
        <h2>{{ cv.name }} <span lang="ko">이동준</span></h2>
      </div>
      <p class="cv-position">{{ cv.headline }} at <a href="https://www.seoultech.ac.kr/">SeoulTech</a></p>
      <p class="cv-summary">
        At <a href="https://idsl.seoultech.ac.kr/">IDSL</a>, I study how to run large language models with less memory and computation.
        I work on everything from quantizing model weights to designing the circuits that use them.
      </p>
      <div class="cv-contact">
        <a class="publication-detail-button" href="{{ page.cv_pdf | relative_url }}" download>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>
          Download CV <span>PDF</span>
        </a>
        <a class="cv-email" href="mailto:{{ cv.email }}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6 8.5 6.5L20.5 6"/></svg>
          {{ cv.email }}
        </a>
      </div>
    </section>
    {% include_relative cv/_research.liquid %}

    {% for section in cv.sections %}
      {% if section[0] == 'Summary' or section[0] contains 'Publications' or section[0] == 'Intellectual Property' %}{% continue %}{% endif %}
      {% assign section_id = section[0] | slugify %}
      <section id="{{ section_id }}">
        <h2><svg class="cv-symbol" viewBox="0 0 24 24" aria-hidden="true"><use href="#cv-{{ section_id }}"/></svg>{{ section[0] }}</h2>
        {% if section_id == 'research-interests' %}
          {% include_relative cv/_interests.liquid %}
        {% elsif section_id == 'technical-skills' %}
          <dl class="cv-skills">
            {% for group in site.data.cv_web.tools %}
              <div class="cv-toolset">
                <dt>{{ group[0] }}</dt>
                <dd>
                  {% for tool in group[1] %}
                    <button type="button" class="cv-tool" aria-expanded="false" aria-label="{{ tool[1].first }}" aria-describedby="hint-{{ tool[0] }}">
                      <span class="cv-tool-icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#cv-tool-{{ tool[0] }}"/></svg>
                      </span>
                      {{ tool[1].first }}
                      <span class="cv-hint" id="hint-{{ tool[0] }}" role="tooltip">{{ tool[1].last }}</span>
                    </button>
                  {% endfor %}
                </dd>
              </div>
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
                    {% else %}
                      {{ item.position | default: item.name | default: item.title }}
                    {% endif %}
                  </h3>
                  {% if item.institution or item.company %}
                    <p class="cv-venue">{{ item.institution | default: item.company }} · {{ item.location }}</p>
                  {% elsif item.location %}
                    {% if item.date or item.start_date %}<p class="cv-venue">{{ item.location }}</p>{% endif %}
                  {% endif %}
                  {% unless section_id == 'research-experience' or section_id == 'teaching-experience' or section_id == 'leadership-and-activities' %}
                    {% if item.summary %}<p>{{ item.summary }}</p>{% endif %}
                    {% if item.highlights %}
                      <div class="cv-highlights">
                        {% for detail in item.highlights %}
                          <p>{{ detail }}</p>
                        {% endfor %}
                      </div>
                    {% endif %}
                  {% endunless %}
                </div>
              </div>
            {% else %}
              <p>{{ item }}</p>
            {% endif %}
          {% endfor %}
        {% endif %}
      </section>
    {% endfor %}

  </div>
</div>

<script defer src="{{ '/assets/js/cv-portrait.js' | relative_url }}?v=2"></script>
<script defer src="{{ '/assets/js/cv-scroll.js' | relative_url }}?v=4"></script>
