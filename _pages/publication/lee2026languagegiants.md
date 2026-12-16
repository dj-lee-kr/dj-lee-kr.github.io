---
layout: page
title: "Towards Efficient Language Giants: A Comprehensive Survey on Structural Optimizations and Compression Techniques for Large Language Models"
permalink: /publications/lee2026languagegiants/
nav: false
tag: NN
authors: Gilhyeon Lee<sup>*</sup>, Seonggeun Kim<sup>*</sup>, <em>Dongjun Lee</em>, Kyungmin Goh, and Hyun Kim
venue: <em>Neural Networks</em>, vol. 201, article 108900, Sep 2026
resources:
  PDF: /assets/pdf/publications/lee2026languagegiants-paper.pdf
  Publisher: https://www.sciencedirect.com/science/article/pii/S0893608026003618
figure:
  image: lee2026languagegiants.png
  width: 1281
  height: 880
  alt: Diagrams of pruning, quantization, knowledge distillation, approximation and parameter sharing.
  source: Fig. 3
  caption: Five approaches to model compression, illustrated by the operations or parameters each one changes.
---

{% capture story %}

## Where does an LLM spend memory and compute?

A model can be too large to fit on a device, or it can fit and still take too long to generate a token. This survey organizes optimization methods around the parts of a language model that drive those costs.

At the architectural level, we examine how changes to attention, feed-forward layers, normalization and positional encoding affect inference. At the model level, we compare **five families of compression techniques**.

For example, quantization reduces the number of bits used to store a weight. Parameter sharing reduces the number of distinct weights a device must store. The two approaches place different demands on the hardware that runs the model.

{% endcapture %}
{% include_relative _paper.liquid %}
