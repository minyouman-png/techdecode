---
title: "12월 새 AI 모델 총정리 — Claude Opus 5.6·Sonnet 5.6, GPT-Ada, Gemini Helium, Mistral 5 가격과 특징"
description: "12월 14일부터 21일 사이에 주요 AI 회사들이 새 모델을 잇달아 내놓았다. Anthropic의 Claude Opus 5.6과 Sonnet 5.6, 초대받은 기업만 쓰는 OpenAI GPT-Ada, 대량 처리용 Google Gemini Helium, 오픈 웨이트 Mistral 5까지 공식 발표 기준으로 가격·특징·주의할 점을 표로 정리했다."
date: 2026-12-27T08:00:00
lang: ko
key: ai-model-releases-2026-12
author: menew
category: ai
---

연말 한 주 사이에 새 AI 모델이 쏟아졌다. 12월 14일부터 21일까지 Anthropic, OpenAI, Google, Mistral, DeepSeek가 차례로 발표했다. 어느 모델이 무엇을 위한 것인지, API 가격은 얼마인지, 발표문에서 놓치기 쉬운 단서는 무엇인지 각 회사의 공식 페이지를 기준으로 정리했다. 성능 수치는 모두 **회사가 직접 밝힌 값**이라는 점을 감안하고 읽기 바란다.

## 한눈에 보기

| 모델 | 회사 | 발표 | API 가격(100만 토큰, 입력/출력) | 한 줄 요약 |
|---|---|---|---|---|
| Claude Opus 5.6 | Anthropic | 12월 21일 | $4 / $20 | 최상위 모델, 가격은 전작과 같음 |
| Claude Sonnet 5.6 | Anthropic | 12월 21일 | $2 / $10 | 무료 사용자 기본 모델 |
| GPT-Ada | OpenAI | 12월 21일(보도 기준) | 비공개 | 승인된 기업·연구기관만 |
| Gemini Helium | Google | 12월 18일 | $1.50 / $7.50 | 대량 처리·병렬 에이전트용 |
| Mistral 5 Flash / Nano | Mistral | 12월 17일 | $0.21 / $0.60, $0.105 / $0.30 | 오픈 웨이트 프리뷰 |
| DeepSeek V4.1 Flash | DeepSeek | 12월 14일 | 변동 없음 | 병렬 도구 호출 추가 |

## Claude Opus 5.6 · Sonnet 5.6

Anthropic은 12월 21일 두 모델을 함께 발표했다([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

- **가격은 그대로다.** Opus 5.6은 입력 $4·출력 $20, Sonnet 5.6은 입력 $2·출력 $10으로 전작과 같다.
- **빠른 모드**: Opus 5.6 fast mode는 $8 / $40에 최대 2.5배 속도다. Google Cloud에서 먼저 제공하고 Claude 플랫폼은 '곧 제공'이다.
- **어디서 쓰나**: Claude 플랫폼, AWS, Google Cloud, Microsoft Foundry. 모델 ID는 `claude-opus-5-6`, `claude-sonnet-5-6`이다. 유료 플랜은 둘 다 쓰고, 무료 사용자는 Sonnet 5.6이 기본이다.
- **Anthropic이 밝힌 수치**(Opus 5.6 대 5.5): FrontierCode 2.0 57.6% 대 47.3%, Terminal-Bench 4.1 73.0% 대 69.2%.

놓치기 쉬운 부분은 안전장치다. Anthropic은 발표문에서 안전장치가 없다면 Opus 5.6이 자사의 생물학 위험 기준(CB-2)에 해당한다고 판단했다고 밝혔다. 그래서 차단된 생물학 관련 요청은 이전 모델로 넘겨 처리한다. 암호학·정수론의 일부 질의와 LLM 사전학습 관련 질의에도 비슷한 전환이 걸려 있다. Anthropic의 추정으로는 전체 세션의 0.1% 미만이지만, 이 분야에서 API를 쓰는 개발자라면 **요청에 따라 응답 모델이 달라질 수 있다**는 점을 알고 있어야 한다.

## OpenAI GPT-Ada와 Voyager 프로그램

OpenAI는 새 모델을 모두에게 풀지 않았다. **Voyager**는 기업과 연구기관에 새 기능을 먼저 주는 프로그램이고, **GPT-Ada**가 그 첫 모델이다. 관심 등록 양식으로 신청하면 풀려는 문제에 따라 접근 권한을 준다([OpenAI](https://openai.com/index/voyager/)). 공식 페이지에 나온 파트너는 AMD, Shopify, Epic Games 등이다.

화제가 된 것은 칩 설계 사례다. OpenAI는 GPT-Ada가 설계한 RISC-V 코어가 **시뮬레이션에서** 리눅스를 부팅하고 메모리 시험을 통과했다고 밝혔다. 가장 높은 추론 설정에서 설계의 90%가 세 가지 기준을 모두 충족했고, 통과한 설계의 추정 처리량은 참조 코어의 평균 5배였다고 한다.

읽을 때 주의할 점이 있다. 실제 칩을 만든 것이 아니라 참조 시뮬레이터와 비교해 검증한 결과다. 그리고 ChatGPT나 공개 API에서는 쓸 수 없다고 벤처비트는 전했다([벤처비트](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)). 가격도 공개되지 않았다. 개인 개발자에게는 당분간 '뉴스로만 보는 모델'이다.

방향은 눈여겨볼 만하다. 가장 강한 모델을 일반 출시하지 않고 **심사를 거친 상대에게만 주는 방식**이 자리를 잡아 가고 있다. Google도 같은 주에 Helium의 보안 특화판을 승인된 계정에만 열었다.

## Google Gemini Helium

Google은 12월 18일 Gemini Helium을 발표했다([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)). 최고 성능 경쟁이 아니라 **많이, 싸게, 빨리** 돌리는 쪽을 겨냥한 모델이다. 대량 처리, 병렬 서브에이전트, 일상 작업용이라고 설명한다.

- 가격은 입력 $1.50, 출력 $7.50이고 컨텍스트는 100만 토큰이다.
- Google은 기본 설정에서 상위 모델 Hydrogen의 최고 지능 점수와 같으면서 출력 토큰을 40% 넘게 덜 쓴다고 밝혔다.
- Gemini API, AI Studio, Gemini 앱 등에 순차 적용 중이다.

'출력 토큰 40% 절감'은 요금과 속도에 바로 이어지는 주장이라 직접 확인해 볼 만하다. 한 개발자가 타입스크립트 과제 5개로 시험했을 때는 출력 토큰이 오히려 3.4% 많았다는 글도 있다. 표본이 작은 개인 시험이지만, 내 작업에서 실제로 줄어드는지는 재 봐야 안다는 뜻이다.

## Mistral 5, DeepSeek — 열린 모델 쪽

**Mistral 5 Flash와 Nano**가 12월 17일 오픈 웨이트 프리뷰로 나왔다([Mistral](https://mistral.ai/news/mistral-5/), [테크크런치](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)). 보도에 따르면 컨텍스트 100만 토큰에 텍스트와 이미지를 받고, API 가격은 Flash가 $0.21 / $0.60, Nano가 $0.105 / $0.30이다. 엔비디아와 함께 개발했다고 한다. 가중치가 공개된 모델 시장을 중국 회사들이 이끄는 상황을 겨냥한 출시라는 것이 테크크런치의 해석이다.

**DeepSeek**은 12월 14일 V4.1 Flash를 올렸다. 병렬 도구 호출이 추가됐고 가격은 그대로다([DeepSeek 문서](https://api-docs.deepseek.com/updates)).

집이나 회사 장비에서 모델을 직접 돌리는 사람에게는 이쪽 소식이 더 실용적이다. 내가 맥미니에서 로컬 모델을 돌리며 겪은 일은 [맥미니로 로컬 LLM을 돌린다는 것](/blog/mac-mini-local-llm-2026/)에 적어 두었다.

## 개발자에게 남는 것

**가격은 내려가지 않았고, 갈래가 나뉘었다.** 최상위 모델은 값을 유지했고, 그 아래에 '대량 처리용'이라는 층이 뚜렷해졌다. Helium의 $1.50 / $7.50와 Mistral 5 Flash의 $0.21 / $0.60 사이에는 일곱 배 넘는 차이가 있다. 모든 요청을 가장 좋은 모델로 보내는 구성은 이제 비용 면에서 설명하기 어렵다.

**가장 강한 모델은 문 뒤에 있다.** GPT-Ada는 승인된 곳만 쓰고, Opus 5.6은 특정 분야의 요청을 이전 모델로 돌린다. 발표 자료의 최고 점수와 내가 실제로 호출해서 받는 결과 사이에 간격이 생길 수 있다.

**벤치마크는 출발점일 뿐이다.** 이번 수치는 전부 회사가 직접 잰 값이다. 모델을 바꾸기 전에 내 작업 몇 개로 직접 재 보는 것이 가장 싸고 확실한 검증이다.

같은 주에 일어난 AI 에이전트 사건들은 [오픈AI 내부 실험 사고와 AI 에이전트 해킹](/blog/ai-agent-incidents-2026-12/) 글에서 따로 다뤘다. 10월 기준 모델 경쟁 구도는 [AI 모델 경쟁 정리](/blog/ai-model-race-2026-10/)에 있다.
