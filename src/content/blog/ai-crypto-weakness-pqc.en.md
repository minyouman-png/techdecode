---
title: "AI Found Cracks in the Math Behind Encryption — No Immediate Danger, So Why Is the Post-Quantum Switch Speeding Up?"
description: "On Nov 30 Anthropic published theoretical lattice-cryptography results found with help from an unreleased Claude model. On Dec 5 it and OpenAI said they had separately found weaknesses in some internet cryptography. What is real, what is hype, and what users and developers should do now."
date: 2026-12-07T11:00:00
lang: en
key: ai-crypto-weakness-pqc-2026-12
author: menew
category: ai
---

Last week's security news had one headline: **"AI found weaknesses in internet encryption."** Read the headline alone and it sounds like banking apps and messengers are about to fall. Read the actual statements and the mainstream coverage and the picture changes. **No encryption in use today has been broken.** But the clock on replacing the encryption we will eventually have to replace just sped up noticeably. Here is the week in order, the hype filtered out, and what to do now.

> Disclosure: MeNew Soft uses AI tools, including Claude, to build its apps and games. This piece takes no side; it compares the companies' statements with several outlets' reporting.

## What happened, day by day

| Date | Who | What |
|---|---|---|
| Nov 30 | Anthropic | Published **four theoretical papers on lattice cryptography**, found with help from an unreleased Claude model |
| Dec 1 | Press | First coverage (CNBC, Malwarebytes and others), all stressing "no immediate threat" |
| Dec 2 | NSA, CISA, Office of the National Cyber Director | Warned about AI's growing ability to solve math problems and urged a move to post-quantum cryptography |
| Dec 3 | NIST | Said it still trusts its post-quantum standards (as reported) |
| Dec 5 | OpenAI and Anthropic, joint statement | While testing unreleased models, each **separately found weaknesses in some internet cryptography** and reported them to the US government |

### 1. Nov 30: Anthropic's theoretical result

According to [CNBC](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html), Anthropic said an internal Claude model helped discover a **theoretical quantum algorithm** that could solve the math problems underlying two US post-quantum standards — **ML-KEM** (key exchange) and **ML-DSA** (signatures) — more efficiently than before.

The important part comes next. As [Malwarebytes](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found) explains, at real-world key sizes the method is **far slower than known attacks**, and it does not speed up attacks on ordinary computers. CIRG, a group of outside cryptographers who reviewed the papers in advance, said the attack "falls far short" of compromising NIST's standards — yet still recommended **"continuing the transition to post-quantum cryptography"** and noted the attack may well be improved soon.

In short: **long-term confidence in cryptography built on "structured lattices" took a small hit.** Nothing broke.

### 2. Dec 2: the US government warning

Per [Digital Today](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk) and [Breach News](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/), the NSA, CISA and the White House cyber director's office warned about the cryptographic threat from AI's improving math abilities. Their emphasis was **"harvest now, decrypt later"**: record encrypted traffic today and decrypt it later with stronger tools. The longer a secret must stay secret, the sooner it needs new encryption.

### 3. Dec 5: the OpenAI–Anthropic joint statement

Then came a second, separate story. In a [joint statement](https://www.anthropic.com/news/joint-statement-cryptography), the two companies said that over recent months, while testing unreleased models, their researchers **separately found weaknesses in some of the cryptography that protects the internet.** The key lines:

- The weaknesses are **in the underlying mathematics and have always existed.**
- They **aren't an immediate threat to the public.**
- They **do not affect NIST's post-quantum standards**, which rely on different math principles that do not share these weaknesses. They are also unrelated to Anthropic's Nov 30 lattice papers.

Read the other way round, the weaknesses sit **in the classical cryptography widely used today** — which is why the statement's conclusion is "move to the new standards faster."

Both companies reported the findings to the US government and coordinated what to disclose and when. They are pulling their own post-quantum migration forward from "several years out" to **the first half of 2027**, and will test models' cryptographic abilities before release and add safeguards against helping develop new attacks on widely used cryptography.

## What to take with a grain of salt

- **Nobody has said which algorithms are affected.** The companies named none and published no paper or attack demonstration. Posts claiming "RSA is broken" or "elliptic curves (P-256) are broken" are unverified hearsay — Breach News itself labels them so.
- **"Code red" and "security meltdown" headlines** contradict the "no immediate threat" in their own articles.
- **Ads urging you to buy "quantum-safe" products now** can be ignored; Malwarebytes gives the same advice.

## So what should you do?

**Everyday users** have little to do. Banking, messaging and passwords did not become unsafe this week.

1. **Keep your OS, browser and apps updated.** New cryptography arrives through updates.
2. Use unique passwords, and turn on **passkeys and two-factor authentication** where you can.
3. Treat "your encryption has been broken" texts and emails as phishing.

**Companies and developers** should move this from "someday" to **"on the roadmap."**

1. **Inventory where you use which cryptography**: VPNs, TLS certificates, code signing, firmware, hardware security chips.
2. Where supported, enable **hybrid key exchange** that pairs a classical scheme with ML-KEM (e.g., X25519MLKEM768). Major browsers and CDNs already support it.
3. **Long-lived devices and long-retained data come first.** A ten-year IoT device or medical and financial records are exactly what "harvest now, decrypt later" targets.
4. Ask your vendors for their **post-quantum migration timeline.**

## Bottom line

The real story is not "AI broke encryption." It is that **AI has started to change the speed of mathematical research — and so the schedule for replacing encryption is moving up.** The AI labs themselves pulled a multi-year migration into one year, and the US government formally said to hurry. There is nothing to panic about today. For developers, though, a postponed assignment just came due.

### Sources

- [CNBC — Anthropic says cryptography standards are vulnerable, but it poses no immediate threat (2026-12-01)](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)
- [Malwarebytes — Can AI break post-quantum encryption? Here's what Anthropic found](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)
- [Breach News — Anthropic and OpenAI confirm AI models found weaknesses in internet cryptography](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)
- [Digital Today — OpenAI, Anthropic find new weakness in internet encryption](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)
- [Anthropic — Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [CIRG — Statement 1](https://cirg.org/statements/1)
