---
title: "AI가 암호 수학의 빈틈을 찾았다 — 당장 위험은 없는데, 왜 '양자내성 암호' 전환이 빨라지나"
description: "11월 30일 Anthropic이 미공개 클로드 모델로 찾은 격자 암호 관련 이론 결과를 공개했고, 12월 5일에는 OpenAI와 함께 '인터넷 암호 일부에서 약점을 따로 찾았다'는 공동 성명을 냈다. 무엇이 사실이고 무엇이 과장인지, 일반 사용자와 개발자가 지금 할 일은 무엇인지 정리했다."
date: 2026-12-07T11:00:00
lang: ko
key: ai-crypto-weakness-pqc-2026-12
author: menew
category: ai
---

지난주 보안 뉴스는 거의 한 가지 이야기로 채워졌다. **"AI가 인터넷 암호의 약점을 찾았다."** 제목만 보면 은행 앱도 메신저도 당장 뚫릴 것 같다. 실제 발표문과 주요 보도를 차례로 읽어 보면 그림이 다르다. **지금 깨진 암호는 없다.** 다만 '언젠가 바꿔야 할 암호'를 바꾸는 시계가 눈에 띄게 빨라졌다. 이 글은 일주일 동안 나온 발표를 날짜순으로 정리하고, 과장된 주장을 걸러 낸 뒤, 지금 무엇을 하면 되는지 적는다.

> 밝혀 둘 점: 미뉴소프트는 앱·게임을 만들 때 클로드를 비롯한 AI 도구를 쓴다. 이 글은 특정 회사를 편들지 않고, 발표문과 여러 매체의 보도를 대조해 썼다.

## 일주일 동안 무슨 일이 있었나

| 날짜 | 누가 | 무엇을 |
|---|---|---|
| 11월 30일 | Anthropic | 미공개 클로드 모델이 도운 **격자 암호 이론 논문 4편** 공개 |
| 12월 1일 | 주요 매체 | CNBC·Malwarebytes 등 첫 보도, "당장 위협 아님" 강조 |
| 12월 2일 | 미국 NSA·CISA·국가사이버국장실 | AI의 수학 문제 풀이 능력이 암호에 주는 위협 경고, 양자내성 암호 전환 촉구 |
| 12월 3일 | 미국 NIST | 자기 기관의 양자내성 암호 표준은 여전히 신뢰한다고 밝힘(보도 기준) |
| 12월 5일 | OpenAI·Anthropic 공동 성명 | 출시 전 모델 시험 중 **인터넷 암호 일부의 약점을 각자 따로 발견**, 미국 정부에 보고 |

### ① 11월 30일, Anthropic의 이론 결과

[CNBC 보도](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)에 따르면 Anthropic은 내부 클로드 모델이 **이론상의 양자 알고리즘**을 찾는 데 도움을 줬다고 밝혔다. 이 알고리즘은 미국의 양자내성 암호 표준 두 가지, 키 교환용 **ML-KEM**과 전자서명용 **ML-DSA**의 바탕이 되는 수학 문제를 기존보다 효율적으로 풀 수 있다.

중요한 건 그다음이다. [Malwarebytes 정리](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)에 따르면 이 방법은 실제 쓰이는 크기의 암호에서는 **알려진 공격보다 훨씬 느리다.** 일반 컴퓨터로 하는 공격이 빨라진 것도 아니다. 논문을 미리 받아 검토한 외부 암호학자 모임 CIRG는 이 공격이 NIST 표준을 깨는 수준에 "한참 못 미친다"고 봤다. 그러면서도 **"양자내성 암호로의 전환을 계속하라"**고 권고했고, 공격이 가까운 시일 안에 개선될 수 있다고 덧붙였다.

정리하면 이렇다. **'구조가 있는 격자'라는 특정 수학 위에 세운 암호에 대한 장기적 믿음이 조금 흔들렸다.** 깨진 것은 없다.

### ② 12월 2일, 미국 정부의 경고

[디지털투데이](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)와 [Breach News](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/) 보도에 따르면 NSA·CISA·백악관 국가사이버국장실은 AI가 수학 문제를 푸는 능력이 커지면서 생기는 암호 위협을 경고했다. 이들이 특히 강조한 것은 **"지금 수집하고 나중에 해독(harvest now, decrypt later)"**이다. 지금 오가는 암호문을 저장해 두었다가 나중에 더 강한 기술로 푸는 공격이다. 오래 비밀이어야 하는 정보일수록 지금 바꿔야 한다는 뜻이다.

### ③ 12월 5일, OpenAI와 Anthropic 공동 성명

여기서 이야기가 하나 더 붙는다. 두 회사는 공동 성명에서 지난 몇 달 동안 출시 전 모델을 시험하다가 **인터넷에서 쓰이는 암호 일부의 약점을 각자 따로 발견했다**고 밝혔다. 성명의 핵심 문장은 세 가지다.

- 약점은 **수학 자체에 원래 있던 것**이다.
- **일반 대중에게 당장 위협이 되지는 않는다.**
- **NIST가 발표한 양자내성 표준에는 영향이 없다.** 새 표준은 다른 수학 원리에 기대고 있어 같은 약점이 없다고 했다. 11월 30일의 격자 논문과도 별개다.

뒤집어 읽으면 약점은 **지금 널리 쓰이는 기존 암호 쪽**에 있다는 뜻이다. 그래서 성명의 결론도 '새 표준으로 빨리 옮기자'다.

두 회사는 약점을 곧바로 미국 정부에 보고했고, 무엇을 언제 공개할지 정부와 조율했다고 한다. 자기 회사 시스템의 양자내성 암호 전환은 **2027년 상반기**까지 끝내겠다고 밝혔다. 원래는 "몇 년 뒤"로 잡혀 있던 일정이다. 앞으로 모델을 내놓기 전에 암호 공격 능력을 시험하고, 널리 쓰이는 암호에 대한 새 공격을 돕지 못하도록 안전장치를 넣겠다고도 했다.

## 걸러 들어야 할 것

같은 주에 나온 글 가운데는 사실보다 앞서 나간 것도 많았다.

- **"어떤 암호가 약해졌는지"는 공개되지 않았다.** 두 회사는 알고리즘 이름을 밝히지 않았고, 논문이나 실제 공격 시연도 내놓지 않았다. "RSA가 깨졌다", "타원곡선(P-256)이 깨졌다" 같은 글은 확인되지 않은 전언이다. Breach News도 이를 미확인이라고 적었다.
- **"보안 대란", "코드 레드" 같은 제목**은 기사 본문의 "당장 위협 아님"과 맞지 않는다.
- **'양자 안전' 제품을 당장 사라는 광고**는 무시해도 된다. Malwarebytes도 같은 조언을 했다.

## 그럼 지금 무엇을 하면 되나

**일반 사용자**는 할 일이 많지 않다. 은행·메신저·비밀번호가 오늘 위험해진 것은 아니다.

1. 운영체제·브라우저·앱을 **최신으로 업데이트**한다. 암호 교체는 결국 업데이트로 들어온다.
2. 비밀번호는 서비스마다 다르게 쓰고, 가능하면 **패스키와 2단계 인증**을 켠다.
3. "당신의 암호가 깨졌다"는 문자·메일은 피싱으로 본다.

**회사·개발자**는 이번 일을 '언젠가'가 아니라 **'계획표에 넣을 일'**로 바꿀 때다.

1. **어디에 어떤 암호를 쓰는지 목록부터 만든다.** VPN, TLS 인증서, 코드 서명, 펌웨어, 기기 안의 보안칩까지다.
2. 지원되는 곳에서는 기존 키 교환과 ML-KEM을 함께 쓰는 **하이브리드 방식**(예: X25519MLKEM768)을 켠다. 주요 브라우저와 CDN은 이미 지원한다.
3. **오래 쓰는 기기와 오래 보관하는 데이터**가 먼저다. 10년 갈 IoT 기기, 의료·금융 기록처럼 오래 비밀이어야 하는 정보는 '지금 수집, 나중에 해독'의 표적이 된다.
4. 납품받는 장비·서비스 업체에 **양자내성 전환 일정**을 물어본다.

## 정리

이번 일의 본질은 "AI가 암호를 깼다"가 아니다. **AI가 수학 연구의 속도를 바꾸기 시작했고, 그래서 암호를 바꾸는 일정도 앞당겨지고 있다**는 것이다. 몇 년 걸릴 거라던 전환을 AI 회사들 스스로 1년 안으로 당겼다. 미국 정부도 서두르라고 공식적으로 말했다. 당장 겁낼 일은 없다. 다만 개발자에게는 미뤄 둔 숙제가 생겼다.

### 출처

- [CNBC — Anthropic says cryptography standards are vulnerable, but it poses no immediate threat (2026-12-01)](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)
- [Malwarebytes — Can AI break post-quantum encryption? Here's what Anthropic found](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)
- [Breach News — Anthropic and OpenAI confirm AI models found weaknesses in internet cryptography](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)
- [Digital Today — OpenAI, Anthropic find new weakness in internet encryption](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)
- [Anthropic — Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [CIRG — Statement 1](https://cirg.org/statements/1)
