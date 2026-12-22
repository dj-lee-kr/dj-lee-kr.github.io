---
layout: page
title: Selected for the 2026 AI Seoul Tech Research Support Program
date: 2026-06-05
permalink: /news/2026-ai-seoul-tech/
inline: false
tag: Scholarship
card:
  image: arcs
  keyword: AI Seoul Tech
  blurb: I received support to run compressed LLMs on FPGAs.
summary: Selected as a master's researcher for the 2026 AI Seoul Tech Research Support Program supported by the Seoul Future Foundation🥳
related_posts: false
facts:
  Organization: Seoul Future Foundation
  Selection: Master’s researcher
  Focus: Low-bit vector quantization and FPGA accelerators
related:
  View publications: /publications/
  Research experience: /cv/#research-experience
---

{% capture story %}

The Seoul Future Foundation selected me as a master’s researcher for the 2026 AI Seoul Tech Research Support Program.

My research asks how to keep the memory savings of a compressed language model when it runs on hardware. In a mixture-of-experts model, a device may store many sets of weights even though each token uses only a few of them.

I’m studying how to represent groups of weights with short codes and how an FPGA can use those codes efficiently during inference.

{% endcapture %}
{% include_relative _news-item.liquid %}
