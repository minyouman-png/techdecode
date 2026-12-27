---
title: "December's New AI Models: Claude Opus 5.6 and Sonnet 5.6, GPT-Ada, Gemini Helium and Mistral 5 — Prices and Key Points"
description: "Between December 14 and 21 the major AI companies shipped new models one after another: Anthropic's Claude Opus 5.6 and Sonnet 5.6, OpenAI's invitation-only GPT-Ada for enterprises, Google's Gemini Helium for high-volume work, and the open-weight Mistral 5. Prices, features and caveats in one table, based on the official announcements."
date: 2026-12-27T08:00:00
lang: en
key: ai-model-releases-2026-12
author: menew
category: ai
---

New AI models poured out in a single week at the end of the year. From December 14 to 21, Anthropic, OpenAI, Google, Mistral and DeepSeek announced releases one after another. This post sorts out which model is for what, what the API costs, and which caveats are easy to miss in the announcements, using each company's official page as the reference. Keep in mind while reading that every performance figure here is **the company's own number**.

## At a glance

| Model | Company | Announced | API price (per 1M tokens, input/output) | In one line |
|---|---|---|---|---|
| Claude Opus 5.6 | Anthropic | Dec 21 | $4 / $20 | Top-tier model, same price as its predecessor |
| Claude Sonnet 5.6 | Anthropic | Dec 21 | $2 / $10 | Default model for free users |
| GPT-Ada | OpenAI | Dec 21 (per press coverage) | Not disclosed | Approved enterprises and research institutions only |
| Gemini Helium | Google | Dec 18 | $1.50 / $7.50 | For high-volume work and parallel agents |
| Mistral 5 Flash / Nano | Mistral | Dec 17 | $0.21 / $0.60, $0.105 / $0.30 | Open-weight preview |
| DeepSeek V4.1 Flash | DeepSeek | Dec 14 | Unchanged | Adds parallel tool calls |

## Claude Opus 5.6 and Sonnet 5.6

Anthropic announced the two models together on December 21 ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

- **Prices are unchanged.** Opus 5.6 is $4 input and $20 output, Sonnet 5.6 is $2 input and $10 output, the same as their predecessors.
- **Fast mode**: Opus 5.6 fast mode costs $8 / $40 and runs up to 2.5 times faster. It is available first on Google Cloud; on the Claude Platform it is "coming soon".
- **Where to use them**: the Claude Platform, AWS, Google Cloud and Microsoft Foundry. The model IDs are `claude-opus-5-6` and `claude-sonnet-5-6`. Paid plans get both, and Sonnet 5.6 is the default for free users.
- **Figures published by Anthropic** (Opus 5.6 vs 5.5): FrontierCode 2.0 57.6% vs 47.3%, Terminal-Bench 4.1 73.0% vs 69.2%.

The part that is easy to miss is the safeguards. Referring to its biological risk threshold (CB-2), Anthropic wrote in the announcement: "We have now determined that, without safeguards, Opus 5.6 meets this threshold." Blocked biology-related requests are therefore handed off to an earlier model. A similar switch applies to some queries in cryptography and number theory, and to queries about LLM pretraining. By Anthropic's estimate this affects fewer than 0.1% of all sessions, but developers who use the API in these fields should know that **the model answering can differ depending on the request**.

## OpenAI GPT-Ada and the Voyager program

OpenAI did not release its new model to everyone. **Voyager** is a program that gives enterprises and research institutions new capabilities first, and **GPT-Ada** is its first model. You apply through an interest form, and access is granted depending on the problem you want to solve ([OpenAI](https://openai.com/index/voyager/)). The partners named on the official page include AMD, Shopify and Epic Games.

What drew attention was the chip design example. OpenAI states: "In simulation, the RISC‑V core designed by GPT-Ada boots Linux and passes a memory test." It also says, "At maximum reasoning effort, 90% of designs from our model met all three criteria", and that the passing designs' average estimated throughput was 5.0× that of the reference core.

There are things to watch for when reading this. No physical chip was made; the result was verified against a reference simulator. And according to VentureBeat, the model is not available in ChatGPT or the public API ([VentureBeat](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)). No price has been disclosed either. For individual developers it is, for the time being, a model you only read about in the news.

The direction is worth noting. Instead of a general release for the strongest model, **giving it only to vetted parties** is becoming an established approach. In the same week, Google also opened a security-focused version of Helium only to approved accounts.

## Google Gemini Helium

Google announced Gemini Helium on December 18 ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)). It is not aimed at the race for top performance but at running **a lot, cheaply and fast**. Google describes it as a model for high-volume processing, parallel subagents and everyday tasks.

- The price is $1.50 input and $7.50 output, with a 1 million token context.
- Google says of the model: "At its default thinking setting, it matches Hydrogen's top intelligence score while using over 40% fewer output tokens." Hydrogen is the higher-tier model.
- It is rolling out in stages to the Gemini API, AI Studio, the Gemini app and elsewhere.

The claim of over 40% fewer output tokens translates directly into cost and speed, so it is worth checking yourself. One developer wrote that in a test on five TypeScript tasks, output tokens were actually 3.4% higher. It is a personal test with a small sample, but it means you only find out whether the savings show up in your own work by measuring.

## Mistral 5 and DeepSeek — the open side

**Mistral 5 Flash and Nano** came out on December 17 as an open-weight preview ([Mistral](https://mistral.ai/news/mistral-5/), [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)). According to reports, they have a 1 million token context and accept text and images, and the API price is $0.21 / $0.60 for Flash and $0.105 / $0.30 for Nano. They were reportedly developed together with Nvidia. TechCrunch reads the launch as aimed at a market for open-weight models that Chinese companies currently lead.

**DeepSeek** put up V4.1 Flash on December 14. Parallel tool calls were added and the price is unchanged ([DeepSeek docs](https://api-docs.deepseek.com/updates)).

For people who run models themselves on hardware at home or at work, this is the more practical news. I wrote up what I ran into running local models on a Mac mini in [What It Actually Means to Run a Local LLM on a Mac mini](/en/blog/mac-mini-local-llm-2026/).

## What developers are left with

**Prices did not come down; the lineup split into tiers.** The top models held their prices, and a distinct "high-volume" tier took shape below them. Between Helium's $1.50 / $7.50 and Mistral 5 Flash's $0.21 / $0.60 there is a gap of more than seven times. A setup that sends every request to the best model is now hard to justify on cost.

**The strongest models are behind a door.** GPT-Ada is only for approved organizations, and Opus 5.6 routes requests in certain fields to an earlier model. A gap can open between the top score in the launch materials and the result I actually get when I call the model.

**Benchmarks are only a starting point.** Every figure this time was measured by the company itself. Before switching models, measuring on a few of your own tasks is the cheapest and most reliable check.

The AI agent incidents from the same week are covered separately in [OpenAI's internal agent incident and AI-run hacking](/en/blog/ai-agent-incidents-2026-12/). The state of the model race as of October is in [Claude vs ChatGPT vs Gemini, October 2026 Scorecard](/en/blog/ai-model-race-2026-10/).
