---
title: "12月新AI模型汇总——Claude Opus 5.6·Sonnet 5.6、GPT-Ada、Gemini Helium、Mistral 5的价格与特点"
description: "12月14日至21日，各大AI公司接连推出新模型：Anthropic的Claude Opus 5.6和Sonnet 5.6、只有受邀企业才能用的OpenAI GPT-Ada、面向大批量处理的Google Gemini Helium，以及开放权重的Mistral 5。本文以官方发布为准，用表格整理价格、特点和需要注意的地方。"
date: 2026-12-27T08:00:00
lang: zh
key: ai-model-releases-2026-12
author: menew
category: ai
---

年底的一周之内，新AI模型扎堆发布。12月14日至21日，Anthropic、OpenAI、Google、Mistral、DeepSeek先后发布了新模型。哪个模型是做什么用的，API价格是多少，发布文中有哪些容易漏看的限定条件，本文以各公司的官方页面为准做了整理。阅读时请留意：性能数字全部是**各公司自己公布的数值**。

## 一览

| 模型 | 公司 | 发布 | API价格（每百万token，输入/输出） | 一句话概括 |
|---|---|---|---|---|
| Claude Opus 5.6 | Anthropic | 12月21日 | $4 / $20 | 最高端模型，价格与上一代相同 |
| Claude Sonnet 5.6 | Anthropic | 12月21日 | $2 / $10 | 免费用户的默认模型 |
| GPT-Ada | OpenAI | 12月21日（据报道） | 未公开 | 仅限获批的企业和研究机构 |
| Gemini Helium | Google | 12月18日 | $1.50 / $7.50 | 面向大批量处理与并行智能体 |
| Mistral 5 Flash / Nano | Mistral | 12月17日 | $0.21 / $0.60，$0.105 / $0.30 | 开放权重预览版 |
| DeepSeek V4.1 Flash | DeepSeek | 12月14日 | 无变动 | 新增并行工具调用 |

## Claude Opus 5.6 · Sonnet 5.6

Anthropic在12月21日同时发布了这两款模型（[Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)）。

- **价格不变。** Opus 5.6为输入$4、输出$20，Sonnet 5.6为输入$2、输出$10，与上一代相同。
- **快速模式**：Opus 5.6的fast mode价格为$8 / $40，速度最高可达2.5倍。先在Google Cloud上提供，Claude平台则是“即将推出”。
- **在哪里用**：Claude平台、AWS、Google Cloud、Microsoft Foundry。模型ID是`claude-opus-5-6`和`claude-sonnet-5-6`。付费套餐两款都能用，免费用户默认使用Sonnet 5.6。
- **Anthropic公布的数字**（Opus 5.6对5.5）：FrontierCode 2.0为57.6%对47.3%，Terminal-Bench 4.1为73.0%对69.2%。

容易漏看的是安全防护措施。Anthropic在发布文中表示，已判定如果没有防护措施，Opus 5.6达到了该公司的生物风险阈值（CB-2）。因此，被拦截的生物学相关请求会转交给之前的模型处理。密码学和数论的部分查询，以及与LLM预训练相关的查询，也设置了类似的切换。按Anthropic的估计，这只占全部会话的不到0.1%，但在这些领域使用API的开发者需要知道：**响应的模型可能因请求而不同**。

## OpenAI的GPT-Ada与Voyager计划

OpenAI没有把新模型开放给所有人。**Voyager**是一项先向企业和研究机构提供新功能的计划，**GPT-Ada**是其中的第一款模型。通过意向登记表申请后，OpenAI会根据申请者想解决的问题授予访问权限（[OpenAI](https://openai.com/index/voyager/)）。官方页面列出的合作伙伴有AMD、Shopify、Epic Games等。

引起热议的是芯片设计的案例。OpenAI表示，GPT-Ada设计的RISC-V内核**在仿真中**启动了Linux并通过了内存测试。据称，在最高推理强度下，90%的设计满足全部三项标准，通过的设计的估算吞吐量平均为参考内核的5.0倍。

阅读时有几点需要注意。这并不是造出了真实的芯片，而是与参考仿真器对比验证的结果。另外，据VentureBeat报道，它在ChatGPT和公开API中都无法使用（[VentureBeat](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)）。价格也没有公开。对个人开发者来说，它暂时还是“只能在新闻里看到的模型”。

这个方向值得留意。不把最强的模型面向大众发布，而是**只提供给通过审核的对象**，这种做法正在成为常态。Google也在同一周只向获批的账号开放了Helium的安全专用版。

## Google Gemini Helium

Google在12月18日发布了Gemini Helium（[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)）。它瞄准的不是最高性能的竞争，而是**跑得多、跑得便宜、跑得快**。Google介绍说，它面向大批量处理、并行子智能体和日常任务。

- 价格为输入$1.50、输出$7.50，上下文为100万token。
- Google表示，在默认思考设置下，它与上位模型Hydrogen的最高智能分数持平，同时少用40%以上的输出token。
- 正在陆续推送到Gemini API、AI Studio、Gemini应用等。

“输出token减少40%”这一说法直接关系到费用和速度，值得亲自验证。也有文章提到，一位开发者用5道TypeScript题目测试时，输出token反而多了3.4%。这只是样本很小的个人测试，但也说明，在自己的工作中是否真的减少，要量过才知道。

## Mistral 5、DeepSeek——开放模型这一边

**Mistral 5 Flash和Nano**在12月17日以开放权重预览版的形式发布（[Mistral](https://mistral.ai/news/mistral-5/)、[TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)）。据报道，它们的上下文为100万token，可接收文本和图像，API价格为Flash $0.21 / $0.60、Nano $0.105 / $0.30。据称是与英伟达共同开发的。TechCrunch的解读是，这次发布针对的是由中国公司引领的公开权重模型市场。

**DeepSeek**在12月14日上线了V4.1 Flash，新增了并行工具调用，价格不变（[DeepSeek文档](https://api-docs.deepseek.com/updates)）。

对于在家里或公司的设备上自己跑模型的人来说，这一边的消息更实用。我在Mac mini上跑本地模型时遇到的事情，写在了[用Mac mini跑本地大模型（LLM）意味着什么](/zh/blog/mac-mini-local-llm-2026/)里。

## 留给开发者的几点

**价格没有下降，而是分出了层次。** 最高端模型维持了原价，在它们下面，“大批量处理用”这一层变得清晰起来。Helium的$1.50 / $7.50与Mistral 5 Flash的$0.21 / $0.60之间相差七倍以上。把所有请求都发给最好的模型，这种配置如今在成本上已经很难说得通。

**最强的模型在门后面。** GPT-Ada只有获批的机构能用，Opus 5.6会把特定领域的请求转给之前的模型。发布资料里的最高分，与我实际调用得到的结果之间，可能出现差距。

**基准测试只是起点。** 这次的数字全部是各公司自己测的。更换模型之前，拿自己的几项任务亲自量一量，是最便宜也最可靠的验证。

同一周发生的AI智能体事件，另在[OpenAI内部智能体事故与AI执行的黑客攻击](/zh/blog/ai-agent-incidents-2026-12/)一文中讨论。截至10月的模型竞争格局见[Claude vs ChatGPT vs Gemini，2026年10月成绩单](/zh/blog/ai-model-race-2026-10/)。
