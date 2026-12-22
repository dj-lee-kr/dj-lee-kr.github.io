---
layout: page
title: Outstanding On-site Poster Award at KCS 2025
date: 2025-02-14
permalink: /news/2025-kcs-outstanding-poster-award/
inline: false
tag: Award
card:
  image: news-fan
  keyword: KCS 2025 Poster
  blurb: I won a poster award for 4‑bit object detection.
summary: Received the On-site Outstanding Poster Award at the 32nd Korean Conference on Semiconductors (KCS 2025)🏆
related_posts: false
figures:
  - image: kcs-poster.jpg
    width: 760
    height: 1075
    link: /assets/pdf/publications/lee2025mobilenet-slides.pdf
    alt: Open the KCS 2025 poster on interquartile range-based outlier detection (PDF).
    caption: Our KCS 2025 poster on outlier detection for MobileNetV1 SSD Lite, co-authored with Seungil Lee and Hyun Kim.
related:
  Read the KCS paper: /publications/lee2025mobilenet/
---

{% capture story %}

I received the Outstanding On-site Poster Award (현장우수포스터상) in the undergraduate poster session at the 32nd Korean Conference on Semiconductors.

Our poster explored a question about MobileNetV1 SSD Lite. When compressing a detector to four bits, which weights should we leave at full precision?

We used the interquartile range to identify outliers. Keeping those weights at full precision brought detection accuracy to 58.42%, close to the full-precision model’s 59.45% on our four-class dataset.

{% endcapture %}
{% include_relative _news-item.liquid %}
