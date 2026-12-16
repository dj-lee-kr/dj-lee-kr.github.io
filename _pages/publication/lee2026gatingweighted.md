---
layout: page
title: MoE 모델의 초저비트 양자화를 위한 Gating-Weighted Expert Scale 보정 기법
permalink: /publications/lee2026gatingweighted/
nav: false
tag: IEIE
authors: <em>이동준</em>, 구광현, 김현
venue: <em>2026년도 대한전자공학회 하계종합학술대회</em>, Jun 2026
resources:
  PDF: /assets/pdf/publications/lee2026gatingweighted-paper.pdf
  Poster: /assets/pdf/publications/lee2026gatingweighted-slides.pdf
language: ko
figure:
  image: lee2026gatingweighted.png
  width: 1281
  height: 486
  alt: 전문가별 양자화 오차와 라우팅 가중치를 반영한 오차를 비교한 선 그래프
  source: 포스터 그림 1
  caption: 개별 전문가의 오차가 커도 라우터가 낮은 가중치를 부여하면 최종 출력에 미치는 영향은 작아집니다.
---

{% capture story %}

## 전문가별 오차가 최종 출력에 미치는 영향

Mixture-of-Experts(MoE) 모델에서는 라우터가 토큰마다 전문가를 고르고 각 출력에 가중치를 부여합니다. 따라서 두 전문가의 양자화 오차가 같아도 최종 출력에 미치는 영향은 다릅니다.

E8 격자 양자화 후 라우팅 가중치를 반영해 전문가별 스케일을 보정했습니다. 보정값을 미리 적용하므로 추론 시 곱셈이 추가되지 않습니다.

가중치 2비트, 활성값 16비트 조건에서 Qwen2-MoE-57B의 퍼플렉서티는 **10.29에서 7.59로** 낮아졌습니다. 7개 과제의 평균 제로샷 정확도는 Qwen2-MoE-57B에서 2.48%p, DeepSeek-V2-Lite에서 3.58%p 높아졌습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
