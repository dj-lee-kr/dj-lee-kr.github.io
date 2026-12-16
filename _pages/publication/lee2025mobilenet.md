---
layout: page
title: Optimization Technique for MobileNet V1 SSD Lite Using Inter-Quartile Range-Based Outlier Detection
permalink: /publications/lee2025mobilenet/
nav: false
tag: KCS
authors: <em>Dongjun Lee</em>, Seungil Lee, and Hyun Kim
venue: <em>The 32nd Korean Conference on Semiconductors (KCS 2025)</em>, Feb 2025
resources:
  PDF: /assets/pdf/publications/lee2025mobilenet-paper.pdf
  Poster: /assets/pdf/publications/lee2025mobilenet-slides.pdf
figure:
  image: lee2025mobilenet.png
  width: 1281
  height: 1030
  alt: The non-outlier interval extends 1.5 interquartile ranges below the first quartile and above the third quartile.
  source: Poster · Fig. 2
  caption: The interquartile range (IQR) sets the two thresholds. Weights outside them retain full precision.
related:
  KCS 2025 poster award: /news/2025-kcs-outstanding-poster-award/
---

{% capture story %}

## Which weights need full precision?

A few extreme weights can stretch the range that a 4-bit quantizer has to cover. With only 16 levels available, this leaves many ordinary weights sharing the same value.

We used the interquartile range to identify outliers and kept those weights in FP32. We quantized the remaining weights to INT4 and the activations to INT8.

On our four-class detection dataset, this raised detection accuracy from **40.94% to 58.42%**. The full-precision model scored 59.45% on the same dataset (poster, Table 1).

{% endcapture %}
{% include_relative _paper.liquid %}
