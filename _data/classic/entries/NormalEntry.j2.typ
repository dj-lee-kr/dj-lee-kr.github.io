{% set lines = entry.main_column.splitlines() %}
#record(
  [{{ lines[0] }}],
  [{{ entry.date_and_location_column.splitlines() | join("#{sep}") }}],
  [{{ lines[1:] | join("\n\n") }}],
  {% if entry.summary %}
  description: [{{ entry.summary }}],
  {% endif %}
)
