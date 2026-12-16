// The left margin carries the headings. Keep full section names for PDF bookmarks.
#let ink = {{ design.colors.body.as_rgb() }}
#let title-color = {{ design.colors.name.as_rgb() }}
#let muted = {{ design.colors.footer.as_rgb() }}
#let rail = 84pt
#let gap = 21pt
#let rule = 0.55pt + rgb("#dedfe1")
#let sep = box(
  inset: (x: 5pt), baseline: 1pt,
  rect(width: 0.6pt, height: 8pt, fill: rgb("#bfc2c5"), stroke: none),
)
#set document(
  title: "{{ settings.pdf_title }}",
  author: "{{ cv._plain_name }}",
  date: datetime(year: {{ settings._resolved_current_date.year }}, month: {{ settings._resolved_current_date.month }}, day: {{ settings._resolved_current_date.day }}),
)
#set text(
  font: ("{{ design.typography.font_family.body }}", "Noto Sans CJK KR", "Malgun Gothic"),
  size: {{ design.typography.font_size.body }}, fill: ink, weight: "light", lang: "en", hyphenate: false,
)
#set par(leading: {{ design.typography.line_spacing }}, spacing: 5.3pt, justify: false)
#set list(marker: text(fill: muted, size: 8pt)[•], body-indent: 0.6em, spacing: 5.5pt)
#show regex("[–—]"): "-"
#show strong: it => underline(
  stroke: 0.45pt + muted, offset: 2pt,
  text(fill: title-color, weight: "regular", it.body),
)
#show link: set text(fill: {{ design.colors.links.as_rgb() }})
#set page(
  paper: "{{ design.page.size }}",
  fill: rgb("#fafafa"),
  margin: (
    left: {{ design.page.left_margin }}, right: {{ design.page.right_margin }},
    top: {{ design.page.top_margin }}, bottom: {{ design.page.bottom_margin }},
  ),
  footer-descent: 25%,
  footer: context {
    set text(size: 8pt, fill: muted, weight: "regular")
    pad(left: rail + gap)[{{ cv.name }} #sep {{ cv._top_note }} #h(1fr) #counter(page).display("1 / 1", both: true)]
  },
)

#show heading.where(level: 1): it => text(
  size: {{ design.typography.font_size.name }}, fill: title-color, weight: "regular", it.body,
)
#let split(left-col, right-col, alignment: top) = grid(
  columns: (rail, 1fr), column-gutter: gap,
  align: (right + alignment, left + alignment),
  left-col, right-col,
)
#let section(title, label, body, spacing: 21pt) = block(width: 100%, above: spacing, below: 0pt, {
  show heading.where(level: 2): it => move(dy: -3.2pt, box(
    fill: rgb("#ededee"), radius: 5pt, inset: (x: 7pt, y: 5.5pt),
    align(center, text(
      size: {{ design.typography.font_size.section_titles }}, fill: {{ design.colors.section_titles.as_rgb() }},
      weight: "regular", tracking: 0.15pt, upper(label),
    )),
  ))
  split(heading(level: 2, title), body)
})

#let metadata(content) = text(size: 9pt, fill: muted, weight: "regular", content)
// Avoid leaving a single word on the last line of long titles or short descriptions.
#let keep-ending(body) = {
  show regex("[^ ]+ [^ ]+ [^ ]+$"): last => box(last)
  body
}

#let entry-title(body, size: 11.4pt) = text(
  size: size, weight: "regular", fill: title-color, keep-ending(body),
)
#let record(title, details, notes, description: [], combine: false, inline-date: false, spacing: 14pt) = block(
  width: 100%, breakable: false, above: spacing, below: 0pt,
  {
    entry-title(title)
    if details != [] {
      if inline-date { h(7pt) } else { v(4.6pt) }
      metadata(details)
    }
    if description != [] {
      if combine {
        sep
        metadata(description)
      } else {
        v(5pt)
        description
      }
    }
    if notes != [] {
      v(5pt)
      notes
    }
  },
)
