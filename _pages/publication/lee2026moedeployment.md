---
layout: page
title: "Toward Efficient Deployment of Mixture of Experts Models: Quantization and Compression Analysis"
permalink: /publications/lee2026moedeployment/
nav: false
tag: ICEIC
authors: <em>Dongjun Lee</em>, Jin Shin, and Hyun Kim
venue: <em>2026 International Conference on Electronics, Information, and Communication (ICEIC)</em> · Oral presentation · Macao, China · January 20, 2026
resources:
  PDF: /assets/pdf/publications/lee2026moedeployment-paper.pdf
  Slides: /assets/pdf/publications/lee2026moedeployment-slides.pdf
  Publisher: https://ieeexplore.ieee.org/abstract/document/11386441
chart:
  title: Switch-Transformer Base-128
  unit: " GB"
  max: 15
  rows:
    - name: FP16 baseline
      value: "14.28"
    - name: Ternary + dictionary
      value: "1.19"
      highlight: true
    - name: Ternary + Huffman
      value: "1.06"
  source: Table III
  caption: Stored model size. Both coding methods use the same ternary expert weights.
---

{% capture story %}

## How much time does compression cost?

Experts accounted for **13.92 GB of a 14.28 GB model**. We quantized their weights to three values, then compared two ways of encoding them for storage.

Dictionary coding reduced the model to **1.19 GB** and took **0.72 seconds** to decode. Huffman coding saved another 0.13 GB, but decoding took 2,479.43 seconds in our implementation.

These timings measure the work of unpacking the compressed weights. They exclude the time spent generating tokens.

{% endcapture %}
{% include_relative _paper.liquid %}
