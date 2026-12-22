---
layout: page
title: "Toward Efficient Deployment of Mixture of Experts Models: Quantization and Compression Analysis"
permalink: /publications/lee2026moedeployment/
nav: false
tag: ICEIC
presentation: Oral Presentation
authors: <em>Dongjun Lee</em>, Jin Shin, and Hyun Kim
venue: <em>2026 International Conference on Electronics, Information, and Communication (ICEIC)</em> · Macao, China · January 20, 2026
resources:
  PDF: /assets/pdf/publications/lee2026moedeployment-paper.pdf
  Slides: /assets/pdf/publications/lee2026moedeployment-slides.pdf
  Publisher: https://ieeexplore.ieee.org/abstract/document/11386441
figures:
  - title: Switch-Transformer Base-128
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
    caption: Storage required by Switch-Transformer Base-128 in FP16 and after encoding the same ternary expert weights with dictionary or Huffman coding.
---

{% capture overview %}

We studied how to reduce the memory required by mixture-of-experts (MoE) language models while preserving prediction quality and keeping decoding time short. On Switch-Transformer Base-128, experts accounted for 13.92 GB of the 14.28 GB model. We quantized the expert weights to three values, then compared two ways to store them. Dictionary coding reduced the model to 1.19 GB and took 0.72 seconds to decode.

{% endcapture %}
{% capture story %}

## Prediction quality and decoding time

We first compared two ways of choosing the ternary weights. GPTQ compensates for errors introduced as it quantizes the weights. It achieved a loss of 2.27 on WikiText-2, compared with 4.27 for rounding to the nearest value and 1.97 for the original FP16 model.

Huffman coding compressed the model to 1.06 GB, saving another 0.13 GB over dictionary coding. In our implementation, unpacking the Huffman codes took 2,479.43 seconds. Both timings measure how long it took to reconstruct the weights before inference.

{% endcapture %}
{% include_relative _paper.liquid %}
