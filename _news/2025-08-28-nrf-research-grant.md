---
layout: page
title: NRF Master’s Student Research Encouragement Grant
date: 2025-08-28
permalink: /news/2025-nrf-research-grant/
inline: false
tag: Project
card:
  image: planes
  keyword: NRF Research Grant
  blurb: The NRF funded my work on multiplier-free AI hardware.
summary: Selected for a new project under the 2025 Master's Student Research Encouragement Grant supported by the National Research Foundation of Korea✨
related_posts: false
facts:
  Role: Principal investigator
  Period: September 2025 – August 2026
  Project: Multiplier-Free Hardware Platform Design Based on Ultra-Low Precision Quantization for Expert Layers
related:
  Explore the NRF project: /projects/multiplier-free-expert-layer/
---

{% capture story %}

I received the 2025 Master’s Student Research Encouragement Grant from the National Research Foundation of Korea to study how low-precision weights can simplify the hardware inside a language model accelerator.

Consider a weight that can take just three values, −1, 0 or +1. When accumulating a weighted sum, the circuit can subtract the input, skip it or add it. Each choice avoids a general-purpose multiplier.

My project investigates how to use these operations in the expert layers of a mixture-of-experts model while preserving prediction quality.

{% endcapture %}
{% include_relative _news-item.liquid %}
