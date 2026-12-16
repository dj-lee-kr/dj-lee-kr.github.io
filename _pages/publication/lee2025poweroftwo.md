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
    caption: MobileNetV1 SSD Lite의 양자화 방식별 객체 탐지 성능. FP32를 제외한 세 방식은 가중치와 활성값을 모두 8비트로 표현했습니다.
---

{% capture overview %}

엣지 기기에서 MobileNetV1 SSD Lite를 실행할 때 스케일 연산에 필요한 곱셈기를 줄이기 위해 연속된 양자화 단계를 통합했습니다. 스케일을 2의 거듭제곱 항의 합으로 근사해 시프트와 덧셈만으로 계산할 수 있도록 했습니다. 가중치와 활성값을 모두 8비트로 양자화한 모델은 PASCAL VOC에서 평균 정밀도(mAP) 63.27%를 기록했습니다. FP32 모델과의 차이는 0.74%p였습니다.

{% endcapture %}
{% capture story %}

## 여러 항으로 스케일을 표현하는 이유

입력과 가중치, 출력의 스케일을 하나로 합치면 역양자화와 재양자화를 한 번에 처리할 수 있습니다. 이 값을 2의 거듭제곱 하나로 근사하면 시프트 한 번으로 계산할 수 있지만, 표현 가능한 값 사이의 간격이 넓어 오차가 커집니다.

남은 오차를 줄이는 항을 하나씩 골라 더하는 APoT 방식을 적용했습니다. 단일 항을 사용할 때와 비교해 mAP가 51.24%에서 63.27%로 12.03%p 높아졌습니다.

{% endcapture %}
{% include_relative _paper.liquid %}
