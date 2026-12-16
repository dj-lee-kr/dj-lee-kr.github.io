---
layout: page
title: IQR 정규화를 이용한 SSD 기반 도로장애물 탐지 모델 경량화 방법
permalink: /publications/ko2024iqr/
nav: false
tag: IEIE
authors: 고준하<sup>*</sup>, <em>이동준</em><sup>*</sup>, 최다훈<sup>*</sup>, 구광현, 김현
venue: <em>2024년도 대한전자공학회 하계종합학술대회</em>, Jun 2024
resources:
  PDF: /assets/pdf/publications/ko2024iqr-paper.pdf
  Poster: /assets/pdf/publications/ko2024iqr-slides.pdf
  Publisher: https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11891036
language: ko
chart:
  title: 도로 장애물 탐지 정확도
  unit: "%"
  max: 100
  rows:
    - name: FP32
      value: "83.21"
    - name: 기본 양자화 · W4A4
      value: "36.84"
    - name: IQR 정규화 · W4A4
      value: "78.20"
      highlight: true
  source: 논문 표 1
  caption: 자체 데이터셋에서 평가한 SSD 모델의 정확도. W4A4는 가중치와 활성값을 모두 4비트로 표현한 조건입니다.
---

{% capture story %}

## 극단값에 덜 민감한 양자화 기준

가중치와 활성값을 4비트로 표현하면 사용할 수 있는 값은 16개뿐입니다. 일부 극단값이 전체 범위를 넓히면 대부분의 값이 좁은 구간에 몰리면서 양자화 오차가 커집니다.

SSD 기반 도로 장애물 탐지 모델에 중앙값과 사분위 범위(IQR)를 이용한 정규화를 적용했습니다. 가운데 50%의 값이 분포한 범위를 기준으로 정규화한 뒤, 범위를 제한하고 반올림했습니다.

가중치와 활성값이 모두 4비트일 때 정확도는 **36.84%에서 78.20%로** 높아졌습니다. 같은 방법을 8비트에 적용했을 때는 84.28%를 기록했습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
