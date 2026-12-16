---
layout: page
title: 초저비트 LLM 가중치 양자화를 위한 격자 Code 보정 및 Power-of-Two 기반 Scale 근사 기법
permalink: /publications/lee2026latticecode/
nav: false
tag: IEIE
authors: <em>이동준</em>, 구광현, 김현
venue: <em>2026년도 대한전자공학회 추계학술대회</em> · 2026년 11월 27일 · 포스터 세션 4(반도체) · GEP-0342
resources:
  PDF: /assets/pdf/publications/lee2026latticecode-paper.pdf
  Poster: /assets/pdf/publications/lee2026latticecode-slides.pdf
language: ko
figure:
  image: lee2026latticecode.png
  width: 1281
  height: 872
  alt: 2항에서 3항으로 늘리면 PPL이 크게 낮아지지만 4항에서는 면적만 크게 늘어나는 그래프
  source: 포스터 그림 1
  caption: 2의 거듭제곱 항 개수에 따른 스케일 연산기 면적과 Llama-3-8B의 WikiText-2 PPL. 두 지표 모두 낮을수록 좋습니다.
---

{% capture story %}

## 스케일을 세 항으로 근사한 이유

가중치 8개를 16비트 격자 코드 하나로 표현하고, 앞서 누적된 양자화 오차와 출력 민감도를 고려해 코드를 보정했습니다. 스케일은 2의 거듭제곱을 더해 표현했습니다. 이렇게 하면 곱셈 대신 시프트와 덧셈으로 스케일을 적용할 수 있습니다.

Llama-3-8B에서 같은 격자 코드에 세 항을 적용하자 FP32 스케일 대비 WikiText-2의 퍼플렉서티(PPL)는 **0.006 증가**했고, 스케일 연산기의 셀 면적은 **14.3% 감소**했습니다. 면적은 NanGate 45 nm 라이브러리로 합성해 비교했습니다.

네 항으로 늘리면 PPL은 약 0.002 더 낮아지지만 면적은 35% 증가합니다. 이 차이를 고려해 세 항을 선택했습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
