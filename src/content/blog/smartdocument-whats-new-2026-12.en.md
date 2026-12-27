---
title: "SmartDocument December Update Roundup — On-Device AI Now Summarizes and Edits Your Documents (1.2 to 1.4.1)"
description: "SmartDocument, the Android document app, shipped four updates in December. On-device AI summaries that never send your document anywhere, editing by chat, PDF to image and back, PDF compress, password and split, 30 templates, and an Excel search that covers every sheet — all the new features, with screenshots."
date: 2026-12-27T10:00:00
lang: en
key: smartdocument-whats-new-2026-12
author: menew
category: ai
---

**SmartDocument** is an Android document app I built myself and published on Google Play. It automatically finds the Hangul, Word, Excel, PowerPoint and PDF files on your phone, gathers them in one place, and lets you read, edit and send them from a single app. I shipped four updates in December. The biggest change is that **AI now summarizes and edits your documents without sending them off the phone**. This post covers everything that changed from 1.2.0 on December 10 to 1.4.1 on December 21.

The basics are in the separate [SmartDocument guide](/en/blog/smartdocument-guide-2026/). This post covers only the new features.

## At a glance

| Version | Released | What's new |
|---|---|---|
| 1.2.0 | December 10 | On-device AI summary (Gemini Nano), PDF compress, password and split, templates, saving as legacy Hangul (HWP) |
| 1.3.0 | December 14 | AI summary before opening a document (comic speech bubbles), AI paragraph editing, downloadable AI model for phones without Nano |
| 1.4.0 | December 18 | AI summary inside the document plus editing by chat, PDF ↔ images, cloud AI connection (optional) |
| 1.4.1 | December 21 | Better Excel search (all sheets, jumps straight to the matching cell) |

## 1. AI summaries that never send your document anywhere

There is one reason people hesitate to have AI summarize meeting minutes or a contract: the document gets uploaded to someone else's server. SmartDocument's default AI runs **only on the phone**. You get a summary even in airplane mode.

- **Phones with Gemini Nano built in** (the Galaxy Z Fold7, for example) work right away with nothing to download.
- **Phones with 12GB of memory or more but no Nano** get the same features after a one-time download of the AI model (2.3GB).

You can ask for a summary in two places. In the document list, tap **'AI summary'** in a file's menu and the app shows you what the document is about in comic speech bubbles before you open it. When you've received several files, you don't have to open them one by one. With a document open, tap the AI summary button at the top.

Speed depends on the phone and the length of the document. These are the numbers I measured myself. On a Fold7 with Gemini Nano, one page of meeting minutes took 10 to 16 seconds and a long document took 16 to 24 seconds. On a Galaxy S24 Ultra using the downloaded model, a short document took about 27 seconds and a long 24KB document took 80 to 90 seconds. That is slower than cloud AI, but the document never leaves the phone.

It is a small model, so it has limits. For long documents the summary leans on the first part, and it is weak on table-heavy documents and translation. If a summary looks wrong, let me know with 'Report a problem with this summary' on the screen.

## 2. Editing a document by chat

From 1.4.0 you can **edit the document by chat**, right below the summary. Say something like "change the date to March 5" or "make the first paragraph more polite", and the AI shows the changes on a card. Deleted text is struck through in red and new text is shown in color. The actual document changes only after you check the card and tap **'Put in document'**, and you can still undo after that.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/chat_en.jpg" alt="AI summary screen: a yellow summary box at the top, and below it a card showing the changed sentence struck through in red after the request 'make the first paragraph more polite'" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

A request that only swaps text, like "change A to B", skips the AI and replaces exactly those characters. This keeps the AI from touching places it shouldn't.

You can also select a paragraph in the editing screen and tap **'AI edit'** (1.3.0). Choose from Fix spelling, Shorter, Easier, More polite or To English. It is for polishing a single sentence just before you send an email or an official letter.

## 3. Converting between PDF and images

- **PDF → images**: each page becomes one image. JPG goes straight to the gallery; choose PNG when the text needs to be sharp, or ZIP to send many pages at once. You can also pick only the pages you need. Word and Hangul documents become images the same way.
- **Images → PDF**: pick photos from the gallery, files or the camera and combine them into one PDF. You can also 'share' photos from another app and choose SmartDocument.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/pdfimg_en.jpg" alt="Dialog for saving a PDF as images: buttons for JPG to the gallery (recommended), PNG sharper text, and One ZIP file" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Use it to post a PDF notice to a group chat as pictures, or to hand in several receipt photos as one PDF. For a password-protected PDF, enter the password on the spot and it converts.

## 4. PDF compress, password and split — and templates

1.2.0 added more PDF tools.

- **Compress PDF**: shrinks PDFs with lots of photos. A 1.2MB file I tested came out at 323KB. Use it when you hit an email attachment limit.
- **Password-protect PDF**: locks the file with AES-256. Use it when sending files with personal information, such as year-end tax documents.
- **Split PDF**: split by page or by page range. Use it to send just 3 pages out of 30.
- **Templates**: 30 templates in 4 languages, including 12 in Korean — résumé, cover letter, resignation letter, IOU, receipt, meeting minutes and more. Fill in a few fields and you get a Hangul, Word or PDF document. The legal forms are for reference only, so have an expert check any important contract.
- **Save as legacy Hangul (HWP)**: new documents and conversion results can be saved in the older HWP format as well as HWPX. Use it when submitting to places that accept only HWP, such as government offices and schools.

## 5. Excel search that actually finds things (1.4.1)

Someone told me "I opened an Excel file and search doesn't work." When I looked into it, the search was finding the text, but **the matching cell was off screen.** The app didn't scroll to columns on the right, and it searched only the sheet you were looking at. In 1.4.1 I changed it as follows.

- It searches every sheet.
- It jumps straight to the matching cell, both horizontally and vertically, and switches sheets if the match is on another one.
- It shows how many matches there are and where you are now (sheet and cell), and you move between them with ▲▼.
- It finds numbers typed without commas. Type 31234567 and it finds 31,234,567. It also finds text when the spacing differs.
- If the cell is hidden by a filter or by hidden rows or columns, it reveals it.

## 6. Cloud AI only when you want it

The on-device AI is weak on long documents, tables and translation. For those jobs you can **connect a cloud AI with your own API key** (1.4.0). Under 'Cloud AI (optional)' in Settings, choose OpenAI, Gemini or Claude, or enter the address of an OpenAI-compatible server yourself.

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/cloud_en.jpg" alt="The Cloud AI (optional) screen in Settings: Use cloud AI switch, Service, Model, API key and Test connection" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Three things to know.

- **It is off by default.** Unless you turn it on, your documents do not leave the phone.
- Even after you turn it on, the document text and your request go to the company you chose only when you use cloud AI. A consent dialog appears the first time you send.
- The API key is stored encrypted in the phone's secure storage. The company bills usage to your key.

## FAQ

**Do I have to pay for the AI features?** The on-device AI is free. Cloud AI costs whatever the connected company charges for its API.

**Does the AI work on my phone?** It works on phones with Gemini Nano built in, or phones with 12GB of memory or more. On other phones the AI menus don't appear, or only cloud AI is available. Everything else (reading, editing, PDF tools, templates) works on any phone.

**What if the AI's edit is wrong?** The AI never changes the document directly. It shows you the changes first, and they are applied only when you tap 'Put in document'. You can undo after that too.

**Does it work on iPhone?** It is Android only for now.

## Install and update

If you already use the app, just update it in the Play Store. If you're new, install it from the link below.

**[Install SmartDocument from the Play Store (free)](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)**

The features are also described on the [SmartDocument app page](/en/apps/smartdocument/). If a document won't open or a summary looks wrong, tell me through the [contact page](/en/contact/) and I'll address it in the next update.
