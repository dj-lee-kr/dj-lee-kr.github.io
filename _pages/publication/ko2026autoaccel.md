---
layout: page
title: "AUTO-Accel: A SW/HW Co-Design Framework with Adaptive Unified Buffer Mapping and Power-of-Two Quantization for FPGA-Based Object Detection Accelerators"
permalink: /publications/ko2026autoaccel/
nav: false
tag: JRTIP
contribution: Co-first authors
authors: Junha Ko<sup>*</sup>, <em>Dongjun Lee</em><sup>*</sup>, Youngchan Kim, and Hyun Kim
venue: <em>Journal of Real-Time Image Processing</em>, vol. 23, article 7, 2026 · Published online November 13, 2025
resources:
  PDF: /assets/pdf/publications/ko2026autoaccel-paper.pdf
  Publisher: https://link.springer.com/article/10.1007/s11554-025-01796-7
figures:
  - image: ko2026autoaccel.png
    width: 1281
    height: 620
    alt: The adaptive buffer extends activation storage for high-resolution layers and weight storage for low-resolution layers.
    caption: The striped buffer stores activations in high-resolution layers (left) and weights in low-resolution layers (right).
---

{% capture overview %}

AUTO-Accel combines quantization, on-chip memory allocation and a tiled processing pipeline to run object detection on an FPGA. We designed these components together to reduce off-chip memory traffic and simplify the arithmetic needed for inference. On a Xilinx ZCU102 running at 200 MHz, our INT8 MobileNetV1 SSD Lite detector processed 63.26 frames per second at 5.5 W with 256 × 256 inputs, or 11.50 frames per second per watt.

{% endcapture %}
{% capture story %}

## How the accelerator reuses memory

Early layers produce large feature maps. Later layers need more space for weights. A shared bank of on-chip memory switches between these two uses as the detector moves from layer to layer.

The accelerator processes feature maps in tiles and pipelines depthwise and pointwise convolutions to reuse intermediate results on chip. We also combine consecutive scaling steps and approximate the resulting factor with a sum of powers of two, so the scaling circuit can use shifts and additions.

{% endcapture %}
{% include_relative _paper.liquid %}
