---
title: "The Smart Notice Concept — Photograph a School Notice and the Things to Bring and the Dates Go Into Your Calendar"
description: "The concept for Smart Notice, an app where you photograph a school notice, a daily notice notebook or an after-school academy announcement and it pulls out the things to bring, the due dates and the events into a calendar and a checklist. How it keeps your child's information on the phone, the safeguards that stop AI from making up dates, and the homework still left."
date: 2026-12-29T11:00:00
lang: en
key: smart-school-notice-idea-2026-12
author: menew
category: ai
---

Raise an elementary schooler in Korea and the paper and notifications pour in. School notices sent home to parents, the daily notice notebook the child brings back, after-school program guides, announcements from private academies, consent forms for field trips. Reading them is not hard. The problem is **forgetting after you've read them**. The consent form due by Thursday and the supplies to bring on Friday are written in a single line in the middle of the text. **Smart Notice** is an app concept for fishing out that one line. It is the second of my [nine candidates for the next app](/en/blog/next-smart-app-ideas-2026-12/), and it hasn't been built yet.

## What kind of app is it?

1. You photograph the paper, share an announcement from the school's app, or send a screen capture.
2. The app pulls out three things. **What to hand in by when**, **what to bring when**, and **what event happens when**.
3. It shows what it pulled out side by side with the original text. Once you confirm, it goes into the calendar and the checklist.
4. It reminds you the evening before. "Tomorrow's supplies: indoor shoes, colored pencils."

If you have two children, it shows things separately for each child. You can also see the week's to-dos on a single page on Monday morning.

## There are school apps already, so why a separate one?

There are already several apps that deliver school announcements. Apps like [School Together](https://apps.apple.com/kr/app/%EC%8A%A4%EC%BF%A8%ED%88%AC%EA%B2%8C%EB%8D%94-%EA%B5%AC-%EC%8A%A4%EC%BF%A8%EB%A7%98/id985000712), where you receive school notices, daily notices, schedules and messages. These apps do **delivery**. What Smart Notice wants to do is the next step, **organizing**. The school app, texts from the academy and paper notices each arrive somewhere different, but your to-dos need to be in one place. So it competes with none of those apps and instead takes in announcements from anywhere and organizes them.

## Why process everything on the phone?

A school notice contains the child's name, school, grade and class, and sometimes even health information. Not putting that on someone else's server is this app's first promise. Reading the photo and pulling out the content all happen on the phone. On-device AI that reads photos directly is something I've already tested in a diary app we're building. On a Galaxy S24 Ultra, reading and summarizing three photos took about 40 seconds.

## Keeping AI from making up dates

The scariest mistake in this app is **inventing a date that doesn't exist**. AI can make up plausible dates and supplies. While building the diary app, I saw it myself: when I gave the AI schedule information, it made up things that never happened. So there are three safeguards.

- **Only text that is in the original is used.** The app marks which line of the original each extracted date and item came from. Anything not in the original is thrown out.
- **Dates are found by rules first.** An expression like "by Thursday, December 3" can be found without AI. AI is used only to tell whether that date is a due date or an event date.
- **It goes into the calendar only after a person confirms.** Nothing is added automatically.

Thanks to this, even on phones that can't run an AI model, the basic features work with text recognition and date finding alone.

## Where it could expand

The same approach works on other paper too. Apartment maintenance fee bills, tax payment notices, fine notices, health checkup notices. In all of them the core is "what, by when, how much". If it works well for school notices, it can expand into **"photograph a piece of paper and it becomes a to-do"**.

## Problems I haven't solved yet

- **Handwritten notice notebooks.** Text recognition may not work well on a notebook the child copied down by hand.
- **Notices laid out as tables.** Small on-device models are weak on documents with big tables, like weekly study plans.
- **Relative dates like "next Wednesday".** You need to know the day the notice was written to work them out.
- **How often will people use it?** Whether it becomes an app you open every week or one you try once and forget, I won't know until I build it.

The last question matters most. I'm the parent of an elementary schooler myself, so I plan to use it at home for a semester first and then decide. If you're dealing with the same hassle, please tell me through the [contact page](/en/contact/) which announcements are the easiest to miss.
