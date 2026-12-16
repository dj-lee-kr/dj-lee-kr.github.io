---
layout: page
title: 하드웨어 친화적인 Power-of-Two 스케일 팩터 기반 MobileNetV1 SSD Lite 양자화
permalink: /publications/lee2025poweroftwo/
nav: false
tag: IEIE
authors: <em>이동준</em>, 강범진, 김현
venue: <em>2025년도 대한전자공학회 하계종합학술대회</em>, Jun 2025
resources:
  PDF: /assets/pdf/publications/lee2025poweroftwo-paper.pdf
  Poster: /assets/pdf/publications/lee2025poweroftwo-slides.pdf
  Publisher: https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12332106
language: ko
chart:
  title: PASCAL VOC · mAP
  unit: "%"
  max: 100
  rows:
    - name: FP32
      value: "64.01"
    - name: 균일 양자화
      value: "63.10"
    - name: 단일 PoT
      value: "51.24"
    - name: 제안 방식 (APoT)
      value: "63.27"
      highlight: true
  source: 논문 표 1
  caption: MobileNetV1 SSD Lite의 객체 탐지 성능. FP32를 제외한 세 방식은 가중치와 활성값을 모두 8비트로 양자화했습니다.
---

{% capture story %}

## 시프트와 덧셈으로 구현하는 스케일 연산

스케일을 2의 거듭제곱 하나로 제한하면 시프트만으로 곱셈을 대체할 수 있습니다. 하지만 선택 가능한 값의 간격이 넓어 원래 스케일과 큰 차이가 생길 수 있습니다.

입력과 가중치, 출력의 스케일을 하나로 합친 뒤, 남은 오차를 줄이는 2의 거듭제곱 항을 하나씩 골라 더했습니다. 이 과정을 미리 수행하면 추론 시에는 시프트와 덧셈만 필요합니다.

PASCAL VOC에서 평균 정밀도(mAP)는 단일 항을 쓸 때의 51.24%에서 **63.27%로 12.03%p 상승**했습니다. FP32 모델과의 차이는 0.74%p였습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
