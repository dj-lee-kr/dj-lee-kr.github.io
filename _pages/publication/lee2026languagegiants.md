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
figures:
  - image: lee2026languagegiants.png
    width: 1281
    height: 880
    alt: Diagrams of pruning, quantization, knowledge distillation, approximation and parameter sharing.
    caption: Five families of model compression techniques and the operations or parameters each one changes.
---

{% capture overview %}

This survey examines how to reduce the memory and computation required to run large language models. We bring together research on efficient Transformer architectures and methods for compressing trained models. We compare their effects on accuracy, memory use and inference latency, then outline how to combine them for different deployment constraints.

{% endcapture %}
{% capture story %}

## Choosing an optimization for a device

At the architectural level, we examine attention, feed-forward networks, normalization and positional encoding. For example, changing how attention processes a long sequence can reduce the work required to generate each token.

When model weights exceed the available memory, quantization and parameter sharing offer two ways to reduce storage. Quantization stores fewer bits per weight. Parameter sharing lets several layers reuse one set of weights. We also examine pruning, knowledge distillation and approximation.

{% endcapture %}
{% include_relative _paper.liquid %}
