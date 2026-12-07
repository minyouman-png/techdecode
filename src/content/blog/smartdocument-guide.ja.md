---
title: "HWPファイルをスマホで開く方法 — 韓国の「ハングル」文書も読める文書ビューアアプリ、SmartDocument使い方ガイド"
description: "カカオトークで届いたHWP（韓国のハングル文書）、ダウンロードしたPDF、仕事のExcelまで、スマホ内の文書を自動で探して種類別にまとめるAndroidの文書ビューアアプリ「SmartDocument」。画面付きの使い方、Gemini・ChatGPT・Claudeに文書分析を任せる新機能、無料インストール方法を紹介する。"
date: 2026-11-18T10:00:00
lang: ja
key: smartdocument-guide-2026
author: menew
category: ai
---

スマホで文書を開くたびに、同じことに悩まされていた。カカオトーク（韓国で最も広く使われているメッセンジャー）で受け取ったハングル文書（HWP）がどのフォルダにあるのかわからない、開くには別のアプリを入れなければならない、誤字一つ直すにも結局PCの前に座ることになる。だから自分で作った。**SmartDocument（スマートドキュメント）**は、スマホ内のすべての文書を自動で探して種類別にまとめ、一つのアプリで読んで、直して、送れるAndroidの文書アプリだ。今回のアップデートでは、**文書をAIに任せて要約・分析する機能**も加わった。

**Google Playで正式リリース**しており、無料で入手できる → [PlayストアでSmartDocumentをインストール](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)。本記事では画面キャプチャとともに、HWPビューア・文書ビューアとして使う方法をまとめた。紹介動画とひと目でわかるマニュアルは[SmartDocument紹介ページ](/en/apps/smartdocument/)に集めてある。

## ひと目でわかる機能

- **自動検索・分類**：スマホ全体（ダウンロード、カカオトーク、文書フォルダなど）の文書を探し、ハングル・Word・Excel・PowerPoint・PDF・テキストに分けて表示する。
- **閲覧・編集・保存**：一つのアプリでハングル（HWP・HWPX）、Word、Excel、PowerPointを開き、その場で修正できる。直した内容は元の形式のまま保存する。
- **古い文書や特殊な形式も**：ハングル97以前（HWP 3.0）の文書、ハンセル・ハンショー（ハンコムの表計算・プレゼンソフト）、Excelバイナリ（.xlsb）、Apple Pages・Numbers・Keynote、電子書籍（EPUB）、XPSまで開ける。
- **送信**：元のファイル・PDF・圧縮（ZIP）から選び、カカオトーク・メール・ドライブに送る。
- **パスワード付き文書を開く**：PDF・ハングル・Word・Excel・PowerPointにかかったパスワードを入力すれば、閲覧専用で開ける。元ファイルのパスワードはそのまま残す。
- **AIに分析を任せる**：要約、要点整理、表・数値分析、レビュー・校正、やさしく説明から選び、Gemini・ChatGPT・Claudeのアプリにそのまま渡す。

| 種類 | 開ける形式 |
|---|---|
| ハングル | HWP, HWPX, HWT·HWTX（テンプレート）, HML, HWP 3.0 |
| Word | DOCX, DOC, DOTX·DOCM, RTF, ODT, Pages |
| Excel | XLSX, XLS, XLSB, XLSM·XLTX, CSV·TSV, ODS, ハンセル(.cell), Numbers |
| PowerPoint | PPTX, PPT, PPSX·POTX, ODP, ハンショー(.show), Keynote |
| その他 | PDF, XPS, EPUB, TXT·MD |

## 1. 初回起動：文書を自動で探してくれる

最初に起動すると、**「文書をどこで探しますか？」**と一度だけ尋ねられる。**スマホ全体から探す**（おすすめ）をタップし、次の画面で「権限を許可」をオンにして戻れば、すぐに文書を集めてくる。特定のフォルダだけを選んでもよい。ただしAndroidはDownloadフォルダそのものを選べないようにしているので、ダウンロードした文書まで見たいなら「スマホ全体から探す」が便利だ。続いて使い方の案内が4枚表示され、設定から見直すこともできる。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/0_setup.jpg" alt="初期設定画面：文書をどこで探しますか？ おすすめのスマホ全体から探すと許可しに行くボタン、その下に選んだフォルダだけ探す" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/1_home.jpg" alt="SmartDocumentのホーム画面：上に検索欄、下にすべて・ハングル・Word・Excel・PowerPoint・PDF・最近・お気に入り・テキスト・電子書籍のボタンと文書数" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

- ホームの**すべて・ハングル・Word・Excel・PowerPoint・PDF**ボタンを押すと、スマホ内のその種類の文書が一度に表示される。最近使った文書・お気に入りもボタン一つで開ける。
- 検索欄は**ファイル名だけでなく本文の内容、さらにハングルの初声（ㅅㅇㄱㅎ）**まで検索する。
- 一覧の**並べ替え**ボタンで更新日・名前・サイズ・種類・**入手元（カカオトーク・ダウンロードなど）**ごとに表示し、期間やサイズで絞り込める。
- 文書の行の右端にある**⋮**を押すと、編集・共有・名前の変更・削除などのメニューが出る。

## 2. 文書を読んで直す

文書をタップするとすぐに閲覧画面が開き、右上の**編集**を押せば修正できる。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/2_word.jpg" alt="Word文書の閲覧画面：2026年事業計画書の見出し、太字、箇条書き、表" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Word・ハングル文書は、誤字を直しても太字や色といった文字書式がそのまま残るよう、**変わった部分だけ**を書き換えて保存する。元に戻す・やり直し、検索・置換もある。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/3_excel.jpg" alt="Excel編集画面：セル番地と数式バー、日付・品目・数量・単価の表、下部に並べ替え・フィルター・オートSUM・行の追加ツール" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Excelはセルをタップして値を変え、下のツールバーで**並べ替え・フィルター・オートSUM・行/列の追加・削除**を行う。数式も計算される。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/4_ppt.jpg" alt="PowerPoint編集画面：スライドのプレビューとタイトル・テキストボックスの編集欄、スライドの上下移動・複製・削除ボタン" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

PowerPointはスライドごとに文字を直し、順序の入れ替え・複製・削除ができる。

## 3. 送信：受け取る相手に合った形式で

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/5_share.jpg" alt="共有シート：元のファイル・PDFで・圧縮（ZIP）の選択ボタンと、Gmail・Drive・Messages・Bluetooth・Quick Shareのお気に入り" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

共有ボタンを押すと、**元のファイル / PDFで / 圧縮（ZIP）**を選べる。相手のスマホにハングルやOfficeのアプリがなさそうなら、PDFで送ればよい。よく使うアプリ6つはお気に入りとして上部に固定される。

## 4. 新機能：AIに分析を任せる

長い公文書、契約書、会議資料をスマホで受け取ったとき、「で、結局何をすればいいのか」を早く知りたいことは多い。文書を開いて**その他 → AIに分析を任せる**を押せばよい。

<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:620px;margin:18px auto">
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/more.jpg" alt="文書画面でその他を押したところ。一番上にAIに分析を任せる" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">① その他 → AIに分析を任せる</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/aisheet.jpg" alt="AIに分析を任せるシート：Gemini・ChatGPT・Claudeのアイコンと、要約・要点整理・表分析・レビュー・やさしく説明のボタン" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">② AIアプリと任せる作業を選ぶ</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/guide.jpg" alt="送信前の案内ウィンドウ：サーバー処理に関する注意と貼り付け方法、今後表示しないのチェックボックス" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">③ 送信前の案内（今後表示しないにできる）</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/gem_result.jpg" alt="Geminiが添付された事業計画書を要約した画面：文書名、推進の背景、項目別の金額" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">④ Geminiが文書を要約した結果</figcaption></figure>
</div>

1. スマホに入っているAIアプリ（Gemini・ChatGPT・Claudeなど）が表示される。一つを選ぶ。
2. 任せる作業を選ぶ。**要約 / 要点整理・やること / 表・数値分析 / レビュー・校正 / やさしく説明**
3. 初回だけ案内が表示される。文書がそのAI企業のサーバーで処理されるという内容だ。「今後表示しない」にチェックすれば、次からはすぐに進む。
4. AIアプリが開き、文書が添付される。送信を押せば完了だ。

ここにSmartDocumentならではの利点が一つある。**GeminiのようなAIアプリは、ハングル（HWP・HWPX）やPowerPointのファイルを直接受け取れない。** そこでSmartDocumentが送信前に自動で変換する。ハングル・PowerPointはPDFに、ハンセル・Numbersのような表計算文書はExcel（XLSX）に変換して渡す。実際にハングル97時代の公文書の書式をGeminiに送ったところ、法令の条項や機関名まで正確に整理してくれた。

> **Gemini・Claudeを使うときのコツ**：この二つのアプリは、依頼文を入力欄に自動で入れてくれない。SmartDocumentが依頼文をあらかじめコピーしておくので、入力欄を長押しして「貼り付け」してから送信すればよい。ChatGPTは依頼文が自動で入力される。

## 5. 設定

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/6_settings.jpg" alt="設定画面：言語、文書の検索（フォルダの追加・スマホ全体から探す・隠しファイル・今すぐ再検索）、使い方、文書をタップしたとき（確認する・すぐ閲覧・すぐ編集）" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

- **文書をタップしたとき**：確認する / すぐ閲覧 / すぐ編集から選ぶ（初期設定はすぐ閲覧）。
- **使い方**：初回起動時に見た案内4枚をもう一度見る。
- **以前のバージョンを保管**：保存するたびに以前の内容をスマホ内に保管し、「情報・バージョン履歴」から元に戻せる（5〜50個）。
- **本文検索**：オンにしておくと、文書内の文字でも検索できる。

## よくある質問

**カカオトークで受け取った文書が一覧に表示されません。** 最近のAndroidは、カカオトーク専用フォルダを他のアプリが読めないようにブロックしている。カカオトークで文書を開いてから「他のアプリで開く → SmartDocument」を選ぶとコピーが保管され、次から一覧に表示される。

**文書が外部に送られることはありますか？** 閲覧・編集・検索はすべてスマホ内だけで処理する。文書が外に出るのは、自分で共有したときか、「AIに分析を任せる」でAIアプリに送ったときだけだ。

**パスワード付きの文書も開けますか？** 開ける。カードや給与の明細書のようなPDF、ハングル（HWP・HWPX・HWP 3.0）、Word・Excel・PowerPoint、OpenOffice文書にかかったパスワードを入力すれば、閲覧専用で開ける。元ファイルのパスワードはそのままで、パスワードなしのコピーが必要なら「その他 → 名前を付けて保存」を使えばよい。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/password.jpg" alt="パスワード付きPDFを開くときに表示されるパスワード入力ウィンドウ：キャンセル・開くボタン" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

**開けない文書もありますか？** 作成者が保護をかけた配布用のハングル文書は、閲覧はできるが編集やAIへの送信はできない。古いWord（.doc）やApple文書にかかったパスワードは、まだ開けない。

## インストール

SmartDocumentはGoogle Playで正式リリースされている。Androidスマホで下のリンクをタップすれば、すぐにインストールできる。

**[PlayストアでSmartDocumentをインストール（無料）](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)**

Playストアで「SmartDocument」と検索してもよい。普段使っている文書、特にハングル文書を開いてみて、開けない・表示が崩れる文書があれば[お問い合わせページ](/ja/contact/)で知らせてもらえると大きな助けになる。役に立ったと思ったら、Playストアに星とひとことレビューを残してもらえると、他の人がアプリを見つける力になる。

このアプリも、このサイトの他のツールやゲームと同じくAIコーディングエージェントと一緒に作った。制作の過程は[AIコーディングエージェントにブラウザゲームを5本作らせてみた](/ja/blog/shipping-five-ai-built-games-2026/)に書いてある。
