---
title: "The Smart Forms Concept — What If Your Phone Filled In the Blanks on Hangul (hwp) Application Forms?"
description: "The concept for Smart Forms, an app that ends retyping your name, address and contact details on every application form. How it finds and fills the blanks in Hangul, Word and PDF forms, why your resident registration number never leaves the phone, what makes Hangul files hard, and the problems I haven't solved yet."
date: 2026-12-29T10:00:00
lang: en
key: smart-form-filler-idea-2026-12
author: menew
category: ai
---

A school after-school program application, a power of attorney for the community service center, the paperwork for a new job. The forms differ, but what you write on them is almost the same. Name, date of birth, address, contact number, bank account number. **Smart Forms** is an app concept meant to end that repetition. It is the first of my [nine candidates for the next app](/en/blog/next-smart-app-ideas-2026-12/), and what follows is my thinking at the stage before anything is built.

## What kind of app is it?

1. You enter your details once. If you have a family, you keep a separate set for each person.
2. You open the form file you received. Hangul (hwp or hwpx — the Hangul word processor format used by Korean government offices and schools), Word, PDF, or a photo of a paper form.
3. The app finds the blanks and shows you what it will put in each. "Full name → Hong Gildong", "Address → ○○ City …".
4. You check and tap, and you get the filled-in file. Send it or print it as is.

The app **always shows you what it filled in before putting it in.** It is the same principle as AI editing in [SmartDocument](/en/apps/smartdocument/). Paperwork gets rejected over a single wrong character.

## Why process everything on the phone?

Application forms contain your resident registration number, home address and bank account number. That is the information you least want to upload to a cloud AI. Smart Forms handles both your details and the form file only on the phone. In this app, "no upload" is not decoration. It is the very reason to use it.

## Why Hangul forms are hard

Services that fill in PDF forms with AI already exist. [WPS's AI form filler](https://www.wps.com/feature/ko-KR/ai-form-filler/) is one example. But most forms from Korean government offices and schools are Hangul files, and I couldn't find an app that fills in Hangul forms on a phone (as far as I searched in December 2026).

There is a reason. In a Hangul file, changing even one character means the paragraph shape, the cell structure of tables and the line-break information all have to stay consistent with each other. If AI rewrites the whole file, tables tend to break or a corruption warning appears. We took a different route. Menewsoft's [Hangul web editor](/apps/hwp/) **leaves the structure of the original file as it is and swaps in only the characters that changed.** Smart Forms will work the same way. The AI decides only "what goes in this field", and a proven editor does the job of changing the file.

## What the AI does and doesn't do

- **What it does**: reads a field's label and matches it to the right item in your details. It recognizes that "Full name", "Name" and "Applicant" are all the same field.
- **What it doesn't do**: make things up. A field that isn't in your details is left blank, and the app asks you.

Obvious fields like "Full name" can be matched with a word list alone, without AI. So I plan to make the basic features work even on phones that can't run an AI model.

## Problems I haven't solved yet

- **Signatures and seals.** Putting in a handwritten signature is doable, but many places don't accept electronic signatures.
- **Checkboxes and circles.** "Mark ○ in the applicable box" looks different on every form, so it is hard to find automatically.
- **Photos of paper.** Laying text over a photo you took tends to end up misaligned with the lines. At first it is safer to handle file forms only.
- **The legacy hwp format.** It has to be converted to hwpx, filled in, and saved back as hwp. Whether the layout survives that has to be checked form by form.

## How to start

Rather than building a separate app right away, I want to try it first as **a single "Fill with my details" button in SmartDocument**. If I start with the 30 templates already built in, we know where the fields are, so there is nothing to get wrong. After that I'll widen it to forms made by others.

If there is a form you use often and think "I wish just this one filled itself in", please tell me through the [contact page](/en/contact/). I'll test that form first.
