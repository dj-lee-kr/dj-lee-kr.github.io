#split(
  {% if cv.photo %}
  image("{{ cv.photo.name }}", width: {{ design.header.photo_width }}, alt: "{{ cv._plain_name }}"),
  {% else %}
  [],
  {% endif %}
  [
    #grid(
      columns: (auto, auto), column-gutter: 10pt, align: horizon,
      heading(level: 1)[{{ cv.name }}],
      box(fill: white, stroke: rule, radius: 5pt, inset: (x: 8pt, y: 5pt))[
        #box(baseline: 0.55pt, circle(radius: 2.8pt, fill: rgb("#00b672"), stroke: none))
        #h(1.5pt) #text(size: 8.6pt)[{{ cv.location }}]
      ],
    )
    #v(9pt)
    #text(size: {{ design.typography.font_size.headline }}, fill: {{ design.colors.headline.as_rgb() }})[{{ cv.headline }}]
    #v(6pt)
    #set text(size: 9.6pt, weight: "regular")
    #link("mailto:{{ cv.email }}")[#text("{{ cv.email }}")]
    #sep
    #link("{{ cv.website }}")[{{ cv.website | string | clean_url }}]
    {% for network in cv.social_networks or [] %}
    #sep #link("{{ network.url }}")[{{ network.network }}]
    {% endfor %}
    {% for item in cv.custom_connections %}
    #sep #link("{{ item.url }}")[{{ item.placeholder }}]
    {% endfor %}
  ],
  alignment: horizon,
)
