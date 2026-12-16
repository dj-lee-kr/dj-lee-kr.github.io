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
figures:
  - title: PASCAL VOC · mAP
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
    caption: MobileNetV1 SSD Lite의 양자화 방식별 객체 탐지 성능. FP32를 제외한 세 방식에서는 가중치와 활성값을 모두 8비트로 양자화하였다.
---

{% capture overview %}

엣지 기기에서 MobileNetV1 SSD Lite의 스케일 연산 비용을 줄이기 위해 역양자화와 재양자화를 통합하는 기법을 제안하였다. 통합한 스케일을 2의 거듭제곱 항의 합으로 근사하여 곱셈을 시프트와 덧셈으로 대체하였다. 가중치와 활성값을 모두 8비트로 양자화한 모델은 PASCAL VOC에서 평균 정밀도(mAP) 63.27%를 달성하였다. FP32 모델과의 성능 차이는 0.74%p였다.

{% endcapture %}
{% capture story %}

## 스케일 근사에 여러 항을 사용한 이유

입력과 가중치, 출력의 스케일을 하나로 통합하면 역양자화와 재양자화를 한 번에 처리할 수 있다. 통합한 스케일을 2의 거듭제곱 한 항으로 근사하면 시프트 한 번으로 연산할 수 있으나, 표현 가능한 값 사이의 간격이 넓어 근사 오차가 커진다.

이를 완화하기 위해 잔여 오차를 줄이는 항을 순차적으로 선택하여 더하는 APoT 방식을 적용하였다. 그 결과 mAP는 단일 항을 사용한 경우의 51.24%에서 63.27%로 12.03%p 향상되었다.

{% endcapture %}
{% include_relative _paper.liquid %}
