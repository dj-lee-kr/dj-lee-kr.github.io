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
figures:
  - title: 도로 장애물 탐지 정확도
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
    caption: 자체 도로 장애물 데이터셋에서 측정한 SSD 모델의 탐지 정확도. W4A4는 가중치와 활성값을 모두 4비트로 표현한 조건입니다.
---

{% capture overview %}

엣지 기기에서 도로 장애물을 탐지하기 위해 MobileNetV1 SSD Lite의 가중치와 활성값을 낮은 비트 수로 표현하는 방법을 연구했습니다. 극단값으로 인한 양자화 오차를 줄이기 위해 중앙값과 사분위 범위(IQR)를 이용한 정규화를 적용했습니다. 자체 데이터셋에서 가중치와 활성값을 모두 4비트로 양자화했을 때 탐지 정확도가 36.84%에서 78.20%로 높아졌습니다.

{% endcapture %}
{% capture story %}

## 가운데 50%의 값을 기준으로 삼은 이유

4비트로 표현할 수 있는 값은 16개입니다. 소수의 극단값이 양자화 범위를 넓히면 중앙에 몰린 값들이 같은 값으로 반올림되면서 원래의 차이가 사라집니다.

데이터에서 중앙값을 뺀 뒤, 제3사분위수와 제1사분위수의 차이인 IQR로 나누어 정규화했습니다. 가중치와 활성값을 모두 8비트로 표현한 경우에도 정확도가 83.42%에서 84.28%로 높아졌습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
