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
figures:
  - image: lee2025mobilenet.png
    width: 1281
    height: 1030
    alt: The non-outlier interval extends 1.5 interquartile ranges below the first quartile and above the third quartile.
    caption: The two outer regions mark the weights retained in FP32. The central interval contains the weights quantized to INT4.
related:
  KCS 2025 poster award: /news/2025-kcs-outstanding-poster-award/
---

{% capture overview %}

We developed a mixed-precision approach to compress MobileNetV1 SSD Lite for object detection on edge devices. We used the interquartile range (IQR) to identify outlier weights, kept those weights in FP32 and stored the rest in four bits. With 8-bit activations, the detector achieved 58.42% accuracy on our four-class dataset, compared with 59.45% for the full-precision model.

{% endcapture %}
{% capture story %}

## Which weights need full precision?

A 4-bit quantizer has just 16 levels. If a few extreme weights stretch the range, many weights near the center of the distribution map to the same level. Quantizing all weights to four bits reduced accuracy to 40.94% in our experiment.

We measured the spread of the middle half of the weights using the IQR. We kept a weight in full precision if it fell more than 1.5 IQRs below the first quartile or above the third quartile.

{% endcapture %}
{% include_relative _paper.liquid %}
