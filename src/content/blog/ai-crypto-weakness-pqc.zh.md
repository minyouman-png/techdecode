---
title: "AI找到了密码数学的漏洞——眼下并无危险，为何抗量子密码（后量子密码）迁移却在提速"
description: "11月30日，Anthropic公布了借助未发布的Claude模型得出的格密码理论成果；12月5日，又与OpenAI发表联合声明，称各自发现了部分互联网加密的弱点。哪些是事实、哪些是夸大，普通用户和开发者现在该做什么，本文一次讲清。"
date: 2026-12-07T11:00:00
lang: zh
key: ai-crypto-weakness-pqc-2026-12
author: menew
category: ai
---

上周的安全新闻几乎被同一件事占满：**"AI找到了互联网加密的弱点。"** 光看标题，仿佛银行App和聊天软件马上就要被攻破。可把官方声明和主要报道逐一读下来，画面就不一样了。**目前没有任何一种在用的加密被攻破。** 只是，"迟早要换的加密"的更换时钟明显加快了。本文按日期梳理这一周的各项发布，滤掉夸大的说法，再写下现在该做什么。

> 事先说明：MeNew Soft在开发App和游戏时会使用包括Claude在内的AI工具。本文不偏袒任何一家公司，而是对照官方声明与多家媒体的报道写成。

## 这一周发生了什么

| 日期 | 谁 | 做了什么 |
|---|---|---|
| 11月30日 | Anthropic | 公布由未发布Claude模型协助完成的**4篇格密码理论论文** |
| 12月1日 | 主要媒体 | CNBC、Malwarebytes等首批报道，强调"并非迫在眉睫的威胁" |
| 12月2日 | 美国NSA、CISA、国家网络总监办公室 | 警告AI解数学题的能力对加密构成威胁，敦促向抗量子密码迁移 |
| 12月3日 | 美国NIST | 表示仍然信任本机构的抗量子密码标准（据报道） |
| 12月5日 | OpenAI与Anthropic联合声明 | 在测试未发布模型时**各自独立发现部分互联网加密的弱点**，并已报告美国政府 |

### ① 11月30日，Anthropic的理论成果

据[CNBC报道](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)，Anthropic表示其内部Claude模型帮助找到了一种**理论上的量子算法**。该算法能比以往更高效地求解美国两项抗量子密码标准——用于密钥交换的**ML-KEM**和用于数字签名的**ML-DSA**——所依赖的数学问题。

关键在后面。据[Malwarebytes的梳理](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)，在实际使用的密钥规模下，这种方法**比已知攻击慢得多**，也没有让普通计算机上的攻击变快。提前拿到论文进行审阅的外部密码学家团体CIRG认为，这一攻击距离攻破NIST标准"还差得很远"。但他们同时建议**"继续推进向抗量子密码的迁移"**，并补充说这一攻击可能在不久后得到改进。

归纳一下：**对建立在"结构化格"这一特定数学之上的密码，人们的长期信心略有动摇。** 没有任何东西被攻破。

### ② 12月2日，美国政府的警告

据[Digital Today](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)和[Breach News](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)报道，NSA、CISA和白宫国家网络总监办公室就AI解数学题能力增强所带来的加密威胁发出警告。他们特别强调的是**"现在收集，日后解密（harvest now, decrypt later）"**：把现在传输的密文存下来，等将来有了更强的技术再破解。越是需要长期保密的信息，越应该现在就更换加密。

### ③ 12月5日，OpenAI与Anthropic联合声明

故事到这里又多了一层。两家公司在联合声明中表示，过去几个月在测试未发布模型的过程中，**各自独立发现了互联网所用部分加密的弱点**。声明的核心有三句话：

- 弱点**原本就存在于数学本身**。
- **对普通大众不构成迫在眉睫的威胁。**
- **不影响NIST发布的抗量子标准。** 新标准依赖不同的数学原理，不存在同样的弱点。这也与11月30日的格密码论文无关。

反过来读，弱点在于**目前广泛使用的传统加密**一侧。所以声明的结论也是"尽快迁移到新标准"。

据称，两家公司第一时间向美国政府报告了这些弱点，并与政府协调了公开什么、何时公开。它们表示，将在**2027年上半年**前完成自家系统的抗量子密码迁移——原本这件事被排在"几年之后"。两家还表示，今后在发布模型前会测试其密码攻击能力，并加入安全措施，防止模型协助开发针对广泛使用的加密的新攻击。

## 需要打个折扣听的说法

同一周出现的文章里，也有不少跑在了事实前面。

- **"哪种加密变弱了"并未公开。** 两家公司没有点名任何算法，也没有发布论文或实际攻击演示。"RSA被攻破了""椭圆曲线（P-256）被攻破了"之类的文章，都是未经证实的传言。Breach News也将其标为未证实。
- **"安全大地震""红色警报"之类的标题**，与报道正文里"并非迫在眉睫的威胁"自相矛盾。
- **催你马上购买"量子安全"产品的广告**可以无视。Malwarebytes也给出了同样的建议。

## 那么现在该做什么

**普通用户**要做的事不多。银行、聊天软件、密码并没有在今天变得危险。

1. 把操作系统、浏览器和App**更新到最新**。加密的更换最终都会通过更新到来。
2. 每个服务使用不同的密码，尽可能开启**通行密钥（Passkey）和两步验证**。
3. 凡是"你的加密已被攻破"的短信或邮件，一律当作钓鱼。

**企业和开发者**是时候把这件事从"总有一天"变成**"写进计划表的事"**了。

1. **先列一份清单：在哪里用了哪种加密。** 包括VPN、TLS证书、代码签名、固件，乃至设备里的安全芯片。
2. 在支持的地方，开启传统密钥交换与ML-KEM并用的**混合方式**（例如X25519MLKEM768）。主流浏览器和CDN已经支持。
3. **长期使用的设备和长期保存的数据**优先。要用十年的IoT设备、医疗和金融记录这类需要长期保密的信息，正是"现在收集，日后解密"的目标。
4. 向供应设备和服务的厂商询问其**抗量子迁移时间表**。

## 总结

这件事的本质并不是"AI攻破了加密"，而是**AI开始改变数学研究的速度，因此更换加密的日程也在提前**。原本说要好几年的迁移，AI公司自己把它压缩到了一年以内。美国政府也正式喊出了"抓紧"。眼下没什么好害怕的。只是对开发者来说，一份拖延已久的作业到期了。

### 来源

- [CNBC — Anthropic says cryptography standards are vulnerable, but it poses no immediate threat (2026-12-01)](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)
- [Malwarebytes — Can AI break post-quantum encryption? Here's what Anthropic found](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)
- [Breach News — Anthropic and OpenAI confirm AI models found weaknesses in internet cryptography](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)
- [Digital Today — OpenAI, Anthropic find new weakness in internet encryption](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)
- [Anthropic — Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [CIRG — Statement 1](https://cirg.org/statements/1)
