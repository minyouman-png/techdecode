---
title: "12月の新AIモデル総まとめ — Claude Opus 5.6・Sonnet 5.6、GPT-Ada、Gemini Helium、Mistral 5の価格と特徴"
description: "12月14日から21日にかけて、主要AI企業が新モデルを相次いで発表した。AnthropicのClaude Opus 5.6とSonnet 5.6、招待された企業だけが使えるOpenAIのGPT-Ada、大量処理向けのGoogle Gemini Helium、オープンウェイトのMistral 5まで、公式発表をもとに価格・特徴・注意点を表で整理した。"
date: 2026-12-27T08:00:00
lang: ja
key: ai-model-releases-2026-12
author: menew
category: ai
---

年末の1週間に、新しいAIモデルが一気に出てきた。12月14日から21日にかけて、Anthropic、OpenAI、Google、Mistral、DeepSeekが順に発表している。どのモデルが何のためのものか、API価格はいくらか、発表文で見落としやすいただし書きは何かを、各社の公式ページをもとに整理した。性能の数値はすべて**各社が自ら公表した値**である点を踏まえて読んでほしい。

## ひと目でわかる一覧

| モデル | 会社 | 発表 | API価格（100万トークンあたり、入力/出力） | ひとこと |
|---|---|---|---|---|
| Claude Opus 5.6 | Anthropic | 12月21日 | $4 / $20 | 最上位モデル、価格は前作と同じ |
| Claude Sonnet 5.6 | Anthropic | 12月21日 | $2 / $10 | 無料ユーザーの標準モデル |
| GPT-Ada | OpenAI | 12月21日（報道ベース） | 非公開 | 承認された企業・研究機関のみ |
| Gemini Helium | Google | 12月18日 | $1.50 / $7.50 | 大量処理・並列エージェント向け |
| Mistral 5 Flash / Nano | Mistral | 12月17日 | $0.21 / $0.60、$0.105 / $0.30 | オープンウェイトのプレビュー |
| DeepSeek V4.1 Flash | DeepSeek | 12月14日 | 変更なし | 並列ツール呼び出しを追加 |

## Claude Opus 5.6・Sonnet 5.6

Anthropicは12月21日、2つのモデルを同時に発表した（[Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)）。

- **価格は据え置きだ。** Opus 5.6は入力$4・出力$20、Sonnet 5.6は入力$2・出力$10で、前作と同じである。
- **高速モード**：Opus 5.6のfast modeは$8 / $40で、最大2.5倍の速度が出る。まずGoogle Cloudで提供され、Claudeプラットフォームは「近日提供」となっている。
- **どこで使えるか**：Claudeプラットフォーム、AWS、Google Cloud、Microsoft Foundry。モデルIDは`claude-opus-5-6`と`claude-sonnet-5-6`だ。有料プランは両方を使え、無料ユーザーはSonnet 5.6が標準になる。
- **Anthropicが公表した数値**（Opus 5.6対5.5）：FrontierCode 2.0は57.6%対47.3%、Terminal-Bench 4.1は73.0%対69.2%。

見落としやすいのは安全対策だ。Anthropicは発表文で、安全対策がなければOpus 5.6は同社の生物学的リスクの基準（CB-2）に該当すると判断した、と明らかにしている。そのため、ブロックされた生物学関連のリクエストは以前のモデルに回して処理する。暗号学・整数論の一部の問い合わせと、LLMの事前学習に関する問い合わせにも、同様の切り替えがかかっている。Anthropicの推定では全セッションの0.1%未満だが、この分野でAPIを使う開発者は、**リクエストによって応答するモデルが変わりうる**ことを知っておく必要がある。

## OpenAIのGPT-AdaとVoyagerプログラム

OpenAIは新モデルを全員には開放しなかった。**Voyager**は企業と研究機関に新機能を先に提供するプログラムで、**GPT-Ada**がその最初のモデルだ。関心登録フォームから申し込むと、解こうとしている問題に応じてアクセス権が与えられる（[OpenAI](https://openai.com/index/voyager/)）。公式ページに挙がっているパートナーはAMD、Shopify、Epic Gamesなどである。

話題になったのはチップ設計の事例だ。OpenAIは、GPT-Adaが設計したRISC-Vコアが**シミュレーション上で**Linuxを起動し、メモリテストに合格したと述べている。最大の推論設定では設計の90%が3つの基準をすべて満たし、合格した設計の推定スループットは参照コアの平均5.0倍だったという。

読むときに注意したい点がある。実際のチップを製造したわけではなく、参照シミュレーターと比較して検証した結果だ。また、ChatGPTや公開APIでは使えないとVentureBeatは伝えている（[VentureBeat](https://venturebeat.com/technology/openai-unveils-powerful-new-model-gpt-ada-for-math-chip-and-game-design-but-only-available-to-selected-enterprises-in-new-voyager-program)）。価格も公開されていない。個人の開発者にとっては、当面「ニュースで見るだけのモデル」である。

方向性には目を向けておきたい。最も強力なモデルを一般公開せず、**審査を通った相手にだけ提供するやり方**が定着しつつある。Googleも同じ週に、Heliumのセキュリティ特化版を承認されたアカウントにだけ開放した。

## Google Gemini Helium

Googleは12月18日にGemini Heliumを発表した（[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)）。最高性能の競争ではなく、**大量に、安く、速く**動かす方向を狙ったモデルだ。大量処理、並列サブエージェント、日常的な作業向けだと説明している。

- 価格は入力$1.50、出力$7.50で、コンテキストは100万トークンだ。
- Googleは、標準の思考設定で上位モデルHydrogenの最高知能スコアに並びながら、出力トークンを40%以上少なく抑えると述べている。
- Gemini API、AI Studio、Geminiアプリなどに順次展開中である。

「出力トークン40%削減」は料金と速度に直結する主張なので、自分で確かめてみる価値がある。ある開発者がTypeScriptの課題5問で試したところ、出力トークンはむしろ3.4%多かったという記事もある。サンプルの小さい個人のテストではあるが、自分の作業で本当に減るかどうかは測ってみないとわからない、ということだ。

## Mistral 5、DeepSeek — オープンなモデルの側

**Mistral 5 FlashとNano**が12月17日、オープンウェイトのプレビューとして公開された（[Mistral](https://mistral.ai/news/mistral-5/)、[TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)）。報道によれば、コンテキストは100万トークンでテキストと画像を受け付け、API価格はFlashが$0.21 / $0.60、Nanoが$0.105 / $0.30だ。Nvidiaと共同で開発したという。重みが公開されたモデルの市場を中国企業が主導している状況を狙った投入だ、というのがTechCrunchの見方である。

**DeepSeek**は12月14日にV4.1 Flashを公開した。並列ツール呼び出しが加わり、価格は変わらない（[DeepSeekドキュメント](https://api-docs.deepseek.com/updates)）。

自宅や会社の機材でモデルを自分で動かしている人には、こちらのニュースのほうが実用的だ。私がMac miniでローカルモデルを動かして経験したことは、[Mac miniでローカルLLMを動かすということ](/ja/blog/mac-mini-local-llm-2026/)に書いてある。

## 開発者に残るもの

**価格は下がらず、系統が分かれた。** 最上位モデルは値段を維持し、その下に「大量処理向け」という層がはっきりしてきた。Heliumの$1.50 / $7.50とMistral 5 Flashの$0.21 / $0.60の間には7倍を超える差がある。すべてのリクエストを最も良いモデルに送る構成は、もはやコスト面で説明がつきにくい。

**最も強力なモデルは扉の向こうにある。** GPT-Adaは承認されたところしか使えず、Opus 5.6は特定分野のリクエストを以前のモデルに回す。発表資料の最高スコアと、自分で実際に呼び出して得られる結果との間に開きが生じうる。

**ベンチマークは出発点にすぎない。** 今回の数値はすべて各社が自ら測った値だ。モデルを切り替える前に、自分の作業をいくつか使って実際に測ってみるのが、最も安く確実な検証になる。

同じ週に起きたAIエージェントの事件は、[OpenAIの社内エージェント事故とAIが回したハッキング](/ja/blog/ai-agent-incidents-2026-12/)の記事で別に取り上げた。10月時点のモデル競争の構図は[Claude vs ChatGPT vs Gemini、2026年10月の成績表](/ja/blog/ai-model-race-2026-10/)にある。
