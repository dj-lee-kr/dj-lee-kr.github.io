---
layout: page
title: IQR 정규화를 이용한 SSD 기반 도로장애물 탐지 모델 경량화 방법
permalink: /publications/ko2024iqr/
nav: false
tag: IEIE
contribution: 공동 1저자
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
    caption: 자체 도로 장애물 데이터셋에서 측정한 SSD 모델의 탐지 정확도. W4A4는 가중치와 활성값을 모두 4비트로 양자화한 조건을 나타낸다.
---

{% capture overview %}

엣지 기기에서 도로 장애물을 탐지하기 위해 MobileNetV1 SSD Lite에 사분위 범위(IQR) 정규화를 적용한 저비트 양자화 기법을 제안하였다. 중앙값과 IQR을 기준으로 가중치와 활성값을 정규화하여 극단값이 양자화 오차에 미치는 영향을 줄였다. 자체 데이터셋에서 가중치와 활성값을 모두 4비트로 양자화한 결과, 탐지 정확도는 기존 정수 양자화의 36.84%에서 78.20%로 향상되었다.

{% endcapture %}
{% capture story %}

## 사분위 범위를 이용한 정규화

4비트로 표현할 수 있는 값은 16개이다. 소수의 극단값으로 인해 양자화 범위가 넓어지면 분포의 중앙에 밀집한 여러 값이 동일한 정수로 매핑되어 양자화 오차가 증가한다.

각 값에서 중앙값을 뺀 뒤 제3사분위수와 제1사분위수의 차이인 IQR로 나누어 정규화하였다. 이때 분포의 가운데 50%에 해당하는 구간의 폭이 정규화 기준이 된다. 가중치와 활성값을 모두 8비트로 양자화한 조건에서도 정확도가 83.42%에서 84.28%로 향상되었다.

{% endcapture %}
{% include_relative _paper.liquid %}
