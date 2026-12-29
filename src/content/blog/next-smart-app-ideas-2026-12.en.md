---
title: "What to Build After SmartDocument — 9 Candidates for Our Next On-Device AI App"
description: "Nine app ideas Menewsoft is considering as the follow-up to SmartDocument, the AI document app that never sends your documents anywhere. Why Smart Forms, Smart Notice and Smart Screenshot come first, the three criteria I used to pick candidates, and the ideas I dropped."
date: 2026-12-29T09:00:00
lang: en
key: next-smart-app-ideas-2026-12
author: menew
category: ai
---

Building [SmartDocument](/en/apps/smartdocument/) confirmed one thing for me. **AI that runs only on the phone can do useful work.** It can summarize documents, rewrite paragraphs and even read photos. So what should I build next with the same technology? Here are the nine candidates Menewsoft is looking at right now, exactly as they stand. Nothing has been chosen yet. This post is not an announcement of plans. It is me sorting out my thinking, and I'm writing it because I want to hear what readers think.

## First, what I decided not to build

Before looking for candidates I went through the market. Two things stood out.

- **There are already plenty of general-purpose "offline AI chat" apps.** Google Play has dozens of similar apps, and the ones on the list I looked at had downloads in the 100 to 1,000 range. Google's own free app, [AI Edge Gallery](https://www.androidauthority.com/gemma-4-ai-edge-gallery-3656199/), sits in the same spot.
- **Meeting and call recording summaries are crowded too.** Most are locked behind paid subscriptions, and they overlap with features phone makers ship by default.

So I decided not to build an "AI app". People don't go looking for AI. They want to deal with **the one piece of paper or the one screen in their hand right now** — a school notice sent home to parents, an application form, a mobile gift voucher (a "gifticon", as they are called in Korea).

## Three criteria for picking candidates

1. **The problem has to have a search term.** A small developer has no ad budget. An app gets found only if there are words people really type into the store, like the Korean for "fill in hwp" or "gifticon manager". (hwp is the Hangul word processor format used by Korean government offices and schools.)
2. **"No upload" has to be a real reason.** The more reluctant you are to put something on someone else's server — a resident registration number, a child's name, a bank account number — the more on-device AI is worth.
3. **The core has to work without AI.** An on-device AI model needs a phone with 8GB of memory or more and a 2 to 4GB download. On phones that don't meet that, the basic features should still work with text recognition and rules alone. AI is a bonus.

## The three I picked first

### 1. Smart Forms — fills in the blanks on application forms for you

An app where you enter your details once and it finds and fills in the name, address and contact fields on Hangul (hwp), Word and PDF application forms. There are apps that fill in PDF forms, but I couldn't find one that fills in Hangul forms on a phone. We already have [an editor that changes Hangul documents while keeping the original intact](/apps/hwp/). The detailed concept is in the [Smart Forms post](/en/blog/smart-form-filler-idea-2026-12/).

### 2. Smart Notice — photograph a school notice and it becomes a to-do

An app where you photograph a school notice or your child's daily notice notebook and it pulls out the things to bring, the due dates and the events, and turns them into calendar entries and a checklist. Every household with an elementary schooler goes through this every week. The detailed concept is in the [Smart Notice post](/en/blog/smart-school-notice-idea-2026-12/).

### 3. Smart Screenshot — tidies up the captures piled up in your gallery

An app where AI reads your screenshots, sorts them into gifticons, bank account numbers, reservations, addresses and recipes, and warns you before a gifticon expires. The detailed concept is in the [Smart Screenshot post](/en/blog/smart-screenshot-idea-2026-12/).

## The other six candidates

| Idea | One-line description | The catch |
|---|---|---|
| Smart Group Chat | Reads group chat notifications and sums them up as "3 announcements you missed today" | Review for notification access permission, messengers' own summary features |
| Smart Contract Reader | Photograph a housing lease or an employment contract and it points out clauses that work against you | Accuracy of a small AI model, risk of being mistaken for legal advice |
| Smart Pill Bag | Explains pharmacy medicine bags and health checkup results in plain words, with medication reminders | A mistake can harm someone's health, review for health apps |
| Smart Flashcards | Makes quizzes and word cards from photos of handwritten notes and textbooks | Students' phones are often short on memory |
| Smart Ledger | Reads card notifications to record spending automatically and organizes expense receipts | A market big companies already hold |
| Smart Shield | Checks texts and links on your parents' phone for smishing, on the device | Overlaps with built-in features from carriers and phone makers |

The contract reader and the pill bag are the most useful, but they also **do the most damage when they are wrong.** Small on-device models are weak on long text and tables. That is a limit I ran into myself with SmartDocument. So I'm putting these two off until the models get better.

## What I'm sure of and what I don't know

- **What I'm sure of**: the technology works. I confirmed it on real phones — document summaries and editing in SmartDocument, and photo reading in a diary app I'm building.
- **What I don't know**: demand. I haven't confirmed with numbers that people would really install any of the candidates above. So instead of building a big app in one go, I plan to put each one into SmartDocument first as a small feature and watch the response.

## I want to hear from you

If there is one you think "I'd use that", or a piece of paper that annoys you every single time, please tell me through the [contact page](/en/contact/). I'll build whatever comes up most, first.
