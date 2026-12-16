#block(width: 100%, breakable: false, above: 23pt, below: 0pt)[
  #set par(linebreaks: "optimized", spacing: 6.2pt)
  #entry-title(size: 10.6pt)[{{ entry.title }}]
  #v(6pt)
  #metadata[{{ entry.date_and_location_column }}#{sep}#text(size: 8.65pt)[{{ entry.journal }}]]
  #v(6pt)
  {{ entry.authors | join(", ") }}
  {% if entry.summary %}

  #text(size: 9.3pt)[{{ entry.summary }}]
  {% endif %}
  {% if entry.doi %}

  #text(size: 9pt)[#link("https://doi.org/{{ entry.doi }}")[#underline(stroke: rule, offset: 2pt)[doi.org/{{ entry.doi }}]]]
  {% endif %}
]
