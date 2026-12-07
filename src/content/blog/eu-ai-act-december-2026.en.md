---
title: "Since December 2, 'Nudify' AI Is Banned in the EU — What App and AI Developers Outside Europe Should Check"
description: "Two new prohibitions in the EU AI Act took effect on December 2: AI that generates non-consensual intimate imagery and AI that generates child sexual abuse material. The grace period for marking generative-AI output ended the same day. What changed, whether it applies to non-EU developers, and how the UK and others are moving."
date: 2026-12-07T09:00:00
lang: en
key: eu-ai-act-december-2026
author: menew
category: regulation
---

On December 2, another piece of the European Union's AI regulation kicked in. This time the scope is narrow and clear: it outright bans **AI that creates sexual imagery of people without their consent** — so-called "nudify" apps. The same day, the duty to mark generative-AI output as AI-made started applying to services that were already on the market. If you build an app with image generation, or offer an AI service to users abroad, this is worth checking once.

> This is general information compiled from public sources, not legal advice. Check with a professional before applying it to a real service.

## What is newly banned

The "Digital Omnibus on AI" amendment (Regulation (EU) 2026/1744), published in the Official Journal in July, added two items to Article 5, the list of prohibited AI practices. They apply from December 2 ([regulation-ai.eu](https://www.regulation-ai.eu/en/omnibus/)).

| Provision | What is banned |
|---|---|
| Art. 5(1)(ba) | AI that generates or manipulates **realistic images, video or audio of an identifiable real person's intimate parts or sexual activity** without that person's consent |
| Art. 5(1)(bb) | AI that generates or manipulates **child sexual abuse material** — no real person required |

The consent must be **freely given, specific, informed, unambiguous and explicit.** Edits that do not increase exposure — blurring, cropping, color grading, upscaling — do not count as "manipulation."

### Who is covered

- **Providers:** apps whose purpose is producing such imagery, obviously. But also systems where such output is a **reasonably foreseeable, reproducible result without significant technical modification and there are no reasonable safeguards** — including fixing reported misuse.
- **Deployers (professional users):** covered if they use a system for the purpose of producing such material.
- Private individuals acting purely personally fall outside the AI Act, though national criminal law still applies.
- The open-source exemption does not apply to these prohibitions.

### Fines

Breaching a prohibition can cost **up to €35 million or 7% of worldwide annual turnover.** Breaching the output-marking duty (Article 50) can cost up to €15 million or 3%. SMEs get the lower of the two amounts ([regulation-ai.eu](https://www.regulation-ai.eu/en/blog/ai-act-2-december-2026-obligations-by-role/)).

## The grace period that also ended: "made by AI" marking

Article 50(2) requires generative AI that produces images, video, audio or text to mark its output in a **machine-readable, detectable** way (watermarks, metadata and so on). Services launched on or after August 2, 2026 have been bound from day one. Services already on the EU market before then had until December 2 — **and that grace period is now over.** Assistive features that don't substantially change the input, like spell-check, are exempt.

## Does it apply to developers outside the EU?

It can. The AI Act looks not at where a company is based but at **whether it places a system on the EU market or its output is used in the EU.** Article 2 of the 2024 Act covers providers established outside the EU when they place AI systems on the EU market or put them into service there. If you published an app worldwide on Google Play, EU users can get it. Even a free app counts as "placed on the market" when supplied as part of a commercial activity.

If your app generates images or video, check at least these:

1. **Can a user upload a real person's photo and alter their body?** Even if unintended, if it reproducibly happens you need safeguards.
2. **A reporting channel and a handling process.** Receiving and acting on misuse reports is itself part of the safeguards the law refers to.
3. **Output marking.** Do you leave AI-generated provenance in metadata or a watermark?
4. If EU compliance is too heavy, **excluding EU countries from distribution** is a realistic option.

MeNew Soft's apps have no image-generation features, but this checklist is what I'll look at first before adding any.

## What got pushed back: high-risk AI duties

The same amendment delayed heavier duties. Obligations for **"high-risk" AI** used in hiring, credit scoring or education moved from August 2026 to **December 2, 2027.** AI embedded in regulated products such as medical devices and cars moved to **August 2, 2028.** What applies now is "bans" and "marking"; the heavy obligations are one to two years away.

## Elsewhere

- **UK:** Business Secretary Jonathan Reynolds pushed back on calls for a new AI law in a BBC interview on December 6, warning it could jeopardize Britain's access to frontier AI developed abroad ([Crypto Briefing](https://cryptobriefing.com/uk-government-rejects-new-ai-regulation/)) — the opposite direction from the EU.
- **South Korea:** The AI Basic Act took effect in January this year, setting a framework for high-impact AI and generative-AI labeling, without banning specific uses outright the way the EU does.

## Bottom line

This EU step is less a sweeping regulation than **a precision strike at one clear harm: sexual deepfakes.** Most app developers are unaffected. But the moment you add image generation, things change. "We didn't intend it" is not enough; what counts is whether you had safeguards and handled reports. The center of gravity is shifting from "what did you mean to build" to **"what could come out of it, and did you stop it."**

### Sources

- [regulation-ai.eu — Digital Omnibus on AI: Regulation (EU) 2026/1744](https://www.regulation-ai.eu/en/omnibus/)
- [regulation-ai.eu — AI Act, 2 December 2026: obligations by role](https://www.regulation-ai.eu/en/blog/ai-act-2-december-2026-obligations-by-role/)
- [i10x — AI Regulation This Week (Nov 30 to Dec 6, 2026)](https://i10x.ai/news/ai-regulation-this-week-eu-nudify-ban-second-circuit-dec-6-2026)
- [Crypto Briefing — UK government prioritises AI growth, rejects calls for new AI laws](https://cryptobriefing.com/uk-government-rejects-new-ai-regulation/)
- [EUR-Lex — Regulation (EU) 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
