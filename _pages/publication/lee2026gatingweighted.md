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
figures:
  - image: lee2026gatingweighted.png
    width: 1281
    height: 486
    alt: 전문가별 양자화 오차와 라우팅 가중치를 반영한 오차를 비교한 선 그래프
    caption: 전문가별 출력 오차에 라우팅 가중치를 반영하기 전과 후의 상대 손실. 두 곡선의 차이는 각 전문가가 최종 출력에 기여하는 정도에 따라 달라집니다.
---

{% capture overview %}

혼합 전문가(MoE) 모델의 가중치를 2비트로 양자화하면 전문가별 출력 오차가 다음 계층의 입력 분포까지 바꿀 수 있습니다. 이 오차를 줄이기 위해 라우터가 각 전문가에 부여한 가중치를 이용해 전문가별 스케일을 보정하는 기법(GESC)을 제안했습니다.

가중치 2비트, 활성값 16비트 조건에서 기존 E8 격자 양자화에 GESC를 적용했습니다. Qwen2-MoE-57B의 퍼플렉서티는 10.29에서 7.59로, DeepSeek-V2-Lite의 퍼플렉서티는 9.03에서 7.38로 낮아졌습니다. 7개 과제의 평균 제로샷 정확도는 각각 2.48%p와 3.58%p 높아졌습니다.

{% endcapture %}
{% capture story %}

## 라우팅 가중치를 반영한 오차 보정

라우터는 토큰마다 전문가를 선택하고 각 전문가의 출력을 얼마나 반영할지 결정합니다. 같은 크기의 오차라도 가중치가 큰 전문가에서 발생하면 최종 출력에 더 큰 영향을 미칩니다.

보정용 데이터에서 양자화 전후의 출력 차이를 측정하고, 라우팅 가중치가 큰 토큰의 오차에 더 비중을 두어 스케일을 구했습니다. 이 값을 양자화된 가중치에 미리 반영해 추론 시 추가 곱셈이 필요하지 않습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
