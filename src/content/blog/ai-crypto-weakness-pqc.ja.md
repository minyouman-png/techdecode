---
title: "AIが暗号の数学に隙を見つけた — 今すぐの危険はないのに、なぜ「耐量子暗号」への移行が早まるのか"
description: "11月30日、Anthropicは未公開のClaudeモデルで見つけた格子暗号の理論結果を公表し、12月5日にはOpenAIと共同で「インターネット暗号の一部に弱点をそれぞれ独自に発見した」と声明を出した。何が事実で何が誇張か、一般ユーザーと開発者がいま何をすべきかをまとめた。"
date: 2026-12-07T11:00:00
lang: ja
key: ai-crypto-weakness-pqc-2026-12
author: menew
category: ai
---

先週のセキュリティニュースは、ほぼ一つの話題で埋め尽くされた。**「AIがインターネット暗号の弱点を見つけた」。** 見出しだけ読めば、銀行アプリもメッセンジャーもいまにも破られそうに思える。だが実際の発表文と主要メディアの報道を順に読んでいくと、構図はまったく違う。**いま破られた暗号は一つもない。** ただ、「いつかは置き換えなければならない暗号」を置き換える時計が、目に見えて速く進み始めた。本記事では一週間の発表を日付順に整理し、誇張された主張をふるい落としたうえで、いま何をすればよいかを書く。

> お断り：MeNew Softはアプリやゲームの開発にClaudeをはじめとするAIツールを使っている。本記事は特定の企業に肩入れせず、発表文と複数メディアの報道を突き合わせて書いた。

## 一週間に何が起きたのか

| 日付 | 誰が | 何を |
|---|---|---|
| 11月30日 | Anthropic | 未公開のClaudeモデルが手助けした**格子暗号の理論論文4本**を公開 |
| 12月1日 | 主要メディア | CNBC・Malwarebytesなどが第一報、「今すぐの脅威ではない」と強調 |
| 12月2日 | 米NSA・CISA・国家サイバー長官室 | AIの数学問題を解く能力が暗号にもたらす脅威を警告、耐量子暗号への移行を促す |
| 12月3日 | 米NIST | 自らの耐量子暗号標準は引き続き信頼していると表明（報道ベース） |
| 12月5日 | OpenAI・Anthropic共同声明 | リリース前モデルの試験中に**インターネット暗号の一部の弱点をそれぞれ独自に発見**し、米政府に報告 |

### ① 11月30日、Anthropicの理論結果

[CNBCの報道](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)によれば、Anthropicは社内のClaudeモデルが**理論上の量子アルゴリズム**の発見に貢献したと明らかにした。このアルゴリズムは、米国の耐量子暗号標準二つ、鍵交換用の**ML-KEM**と電子署名用の**ML-DSA**の土台にある数学問題を、従来より効率よく解ける。

肝心なのはその先だ。[Malwarebytesのまとめ](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)によれば、この手法は実際に使われるサイズの暗号では**既知の攻撃よりはるかに遅い。** 通常のコンピューターによる攻撃が速くなったわけでもない。論文を事前に受け取って検討した外部の暗号学者グループCIRGは、この攻撃がNIST標準を破る水準には「とうてい及ばない」と評価した。そのうえで**「耐量子暗号への移行を続けよ」**と勧告し、攻撃が近いうちに改良される可能性もあると付け加えた。

まとめるとこうなる。**「構造を持つ格子」という特定の数学の上に築かれた暗号への長期的な信頼が、少し揺らいだ。** 破られたものは何もない。

### ② 12月2日、米政府の警告

[デジタルトゥデイ](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)と[Breach News](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)の報道によれば、NSA・CISA・ホワイトハウス国家サイバー長官室は、AIが数学問題を解く能力を高めることで生じる暗号への脅威を警告した。彼らが特に強調したのは**「今収集し、後で解読する（harvest now, decrypt later）」**だ。いまやり取りされている暗号文を保存しておき、後でより強力な技術で解読する攻撃である。長く秘密にしておくべき情報ほど、いま暗号を替えなければならないということだ。

### ③ 12月5日、OpenAIとAnthropicの共同声明

ここで、もう一つ別の話が加わる。両社は共同声明で、ここ数か月リリース前のモデルを試験するなかで、**インターネットで使われている暗号の一部の弱点をそれぞれ独自に発見した**と明らかにした。声明の要点は三つだ。

- 弱点は**数学そのものに元から存在していたもの**である。
- **一般の人々にとって今すぐの脅威にはならない。**
- **NISTが発表した耐量子標準には影響しない。** 新標準は別の数学原理に依拠しており、同じ弱点を持たないという。11月30日の格子論文とも別件だ。

裏返して読めば、弱点は**いま広く使われている従来の暗号の側**にあるということになる。だからこそ声明の結論も「新標準へ早く移行しよう」なのだ。

両社は弱点をただちに米政府に報告し、何をいつ公開するかを政府と調整したという。自社システムの耐量子暗号への移行は**2027年上半期**までに終えるとした。もともとは「数年後」とされていた日程だ。今後はモデルを出す前に暗号攻撃の能力を試験し、広く使われる暗号への新たな攻撃を手助けしないよう安全策を組み込むとも述べた。

## 割り引いて聞くべきこと

同じ週に出た記事のなかには、事実の先を行ったものも多かった。

- **「どの暗号が弱くなったのか」は公表されていない。** 両社はアルゴリズム名を明かしておらず、論文も実際の攻撃デモも出していない。「RSAが破られた」「楕円曲線（P-256）が破られた」といった記事は未確認の伝聞だ。Breach Newsもこれを未確認と明記している。
- **「セキュリティ大混乱」「コードレッド」といった見出し**は、記事本文の「今すぐの脅威ではない」と食い違う。
- **「量子安全」製品を今すぐ買えという広告**は無視してよい。Malwarebytesも同じ助言をしている。

## では、いま何をすればよいか

**一般ユーザー**がすべきことは多くない。銀行もメッセンジャーもパスワードも、今日突然危険になったわけではない。

1. OS・ブラウザ・アプリを**最新にアップデート**する。暗号の置き換えは、結局アップデートを通じて届く。
2. パスワードはサービスごとに使い分け、可能なら**パスキーと2段階認証**を有効にする。
3. 「あなたの暗号が破られた」というSMSやメールはフィッシングと見なす。

**企業・開発者**にとっては、今回の件を「いつか」ではなく**「計画表に載せる仕事」**に変える時だ。

1. **どこでどの暗号を使っているか、まず一覧を作る。** VPN、TLS証明書、コード署名、ファームウェア、機器内のセキュリティチップまでだ。
2. 対応している環境では、従来の鍵交換とML-KEMを併用する**ハイブリッド方式**（例：X25519MLKEM768）を有効にする。主要ブラウザやCDNはすでに対応している。
3. **長く使う機器と長く保管するデータ**が優先だ。10年使うIoT機器や、医療・金融記録のように長く秘密であるべき情報は、「今収集、後で解読」の標的になる。
4. 納入を受けている機器・サービスの業者に、**耐量子暗号への移行スケジュール**を確認する。

## まとめ

今回の本質は「AIが暗号を破った」ではない。**AIが数学研究のスピードを変え始め、そのために暗号を置き換える日程も前倒しされつつある**ということだ。数年かかるとされていた移行を、AI企業自身が1年以内に引き寄せた。米政府も公式に急げと言った。今すぐ怯える必要はない。ただ、開発者には先送りしていた宿題ができた。

### 出典

- [CNBC — Anthropic says cryptography standards are vulnerable, but it poses no immediate threat (2026-12-01)](https://www.cnbc.com/2026/12/01/anthropic-ai-math-security-shortcut.html)
- [Malwarebytes — Can AI break post-quantum encryption? Here's what Anthropic found](https://www.malwarebytes.com/blog/ai/2026/12/can-ai-break-post-quantum-encryption-heres-what-anthropic-found)
- [Breach News — Anthropic and OpenAI confirm AI models found weaknesses in internet cryptography](https://breachnews.com/research/anthropic-openai-ai-cryptography-weaknesses/)
- [Digital Today — OpenAI, Anthropic find new weakness in internet encryption](https://www.digitaltoday.co.kr/en/view/135618/openai-anthropic-find-new-weakness-in-internet-encryption-why-alarm-if-no-immediate-risk)
- [Anthropic — Joint statement on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [CIRG — Statement 1](https://cirg.org/statements/1)
