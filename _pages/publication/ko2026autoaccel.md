---
layout: page
title: "AUTO-Accel: A SW/HW Co-Design Framework with Adaptive Unified Buffer Mapping and Power-of-Two Quantization for FPGA-Based Object Detection Accelerators"
permalink: /publications/ko2026autoaccel/
nav: false
tag: JRTIP
authors: Junha Ko<sup>*</sup>, <em>Dongjun Lee</em><sup>*</sup>, Youngchan Kim, and Hyun Kim
venue: <em>Journal of Real-Time Image Processing</em>, vol. 23, article 7, 2026 · Published online November 13, 2025
resources:
  PDF: /assets/pdf/publications/ko2026autoaccel-paper.pdf
  Publisher: https://link.springer.com/article/10.1007/s11554-025-01796-7
figure:
  image: ko2026autoaccel.png
  width: 1281
  height: 620
  alt: The adaptive buffer extends activation storage for high-resolution layers and weight storage for low-resolution layers.
  source: Fig. 5
  caption: The striped memory bank switches between activations and weights as the feature maps shrink.
---

{% capture story %}

## One buffer for two workloads

Early layers in an object detector produce large feature maps. Later layers need more space for weights. AUTO-Accel reassigns a shared bank of on-chip memory at each layer so that both stages can use the same hardware.

The accelerator pipelines depthwise and pointwise convolutions. It also approximates scale factors with sums of powers of two, replacing multiplication in the scaling step with shifts and additions.

On a Xilinx ZCU102 at 200 MHz, the INT8 MobileNetV1 SSD Lite detector processed **63.26 frames per second at 5.5 W** with 256 × 256 inputs. That corresponds to 11.50 frames per second per watt (Table 2).

{% endcapture %}
{% include_relative _paper.liquid %}
