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
figures:
  - image: lee2026latticecode.png
    width: 1281
    height: 872
    alt: 2항에서 3항으로 늘리면 PPL이 크게 낮아지지만 4항에서는 면적만 크게 늘어나는 그래프
    caption: 스케일 근사에 사용한 항의 수에 따른 연산기 셀 면적(왼쪽 축)과 Llama-3-8B의 WikiText-2 PPL(오른쪽 축). 두 지표 모두 낮을수록 좋다.
---

{% capture overview %}

대규모 언어 모델(LLM)의 가중치를 2비트로 양자화할 때 발생하는 예측 성능 저하와 스케일 연산 비용을 함께 줄이는 기법을 제안하였다. 가중치 8개를 하나의 16비트 격자 코드로 표현하고, 앞선 계층에서 누적된 오차와 출력 민감도를 고려하여 코드를 보정하였다. 각 행의 스케일은 부호가 있는 2의 거듭제곱 항의 합으로 근사하여 곱셈을 시프트와 덧셈으로 대체하였다.

추가 학습 없이 WikiText-2에서 Llama-2-7B와 Llama-3-8B는 각각 6.57과 8.99의 퍼플렉서티(PPL)를 달성하였다. NanGate 45 nm 라이브러리로 합성한 스케일 연산기의 셀 면적은 FP32 스케일을 사용한 경우보다 14.3% 감소하였다.

{% endcapture %}
{% capture story %}

## 스케일을 세 항으로 근사한 이유

Llama-3-8B에서 보정된 격자 코드를 고정하고 스케일을 표현하는 항의 수에 따른 PPL과 연산기 면적을 비교하였다. 두 항을 사용하면 FP32 스케일 대비 연산기 면적은 42.3% 감소하였으나 PPL은 0.22 증가하였다. 세 항을 사용한 경우 PPL 증가폭은 0.006으로 줄었다.

세 항에서 네 항으로 늘렸을 때 PPL은 약 0.002 더 낮아졌으나 연산기 면적은 35% 증가하였다. 이에 따라 각 행의 스케일을 최대 세 항으로 근사하였다.

{% endcapture %}
{% include_relative _paper.liquid %}
