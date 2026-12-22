---
layout: page
title: SeoulTech selects our team for the 2025 PYIT program
date: 2025-06-09
permalink: /news/2025-pyit-selection/
inline: false
tag: Project
card:
  image: layers
  keyword: SeoulTech PYIT
  blurb: Our team was selected to speed up MoE inference.
summary: Selected for the 2025 Promising Young Investigator Teams (PYIT) research support program at SeoulTech☺️
related_posts: false
facts:
  Role: Co-researcher
  Period: June 9 – August 20, 2025
  Project: Efficient Inference and Acceleration System for MoE-Based Large Language Models
related:
  Explore the PYIT project: /projects/pyit-moe-acceleration/
---

{% capture story %}

SeoulTech selected our team for the 2025 Promising Young Investigator Teams (PYIT) Research Support Program.

A mixture-of-experts language model uses only a few experts for each token. If the selected weights are still in off-chip memory when the token arrives, the accelerator has to wait.

We studied whether we could predict which experts to load before the router makes its decision. We also explored ternary quantization to reduce the amount of data each transfer requires.

{% endcapture %}
{% include_relative _news-item.liquid %}
