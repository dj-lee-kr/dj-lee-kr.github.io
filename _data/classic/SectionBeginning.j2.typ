{% if snake_case_section_title in ["international_journal_publications", "intellectual_property"] %}
#pagebreak(weak: true)
{% endif %}
{% set labels = {
  "technical_skills": "Skills",
  "international_journal_publications": "International journals",
  "international_conference_publications": "International conferences",
  "domestic_conference_publications": "Domestic conferences",
  "teaching_experience": "Teaching",
  "certifications_and_training": "Certifications & training",
  "leadership_and_activities": "Leadership & activities",
  "awards_and_honors": "Awards",
} %}
{% set profile = snake_case_section_title in ["summary", "education", "research_interests", "research_experience", "technical_skills"] %}
#section([{{ section_title }}], [{{ labels.get(snake_case_section_title, section_title) }}], spacing: {{ "31pt" if profile else "21pt" }})[
{% if profile %}
#set text(size: 10.4pt)
#set list(spacing: 8pt)
#let record = record.with(spacing: 20pt)
{% endif %}
{% if snake_case_section_title == "research_interests" %}
#show: keep-ending
{% elif snake_case_section_title in ["intellectual_property", "certifications_and_training"] %}
#let record = record.with(combine: true)
{% elif snake_case_section_title in ["teaching_experience", "leadership_and_activities"] %}
#let record = record.with(inline-date: true)
{% endif %}
