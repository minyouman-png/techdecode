---
title: "SmartDocument 12月更新汇总：手机里的AI帮你摘要和修改文档（1.2~1.4.1）"
description: "安卓文档应用SmartDocument在12月一个月内更新了四次。不把文档传到外面的端侧AI摘要、用对话修改文档、PDF与图片互转、PDF压缩·加密·拆分、30种模板，以及能查遍所有工作表的Excel查找，本文配截图整理了这些新功能。"
date: 2026-12-27T10:00:00
lang: zh
key: smartdocument-whats-new-2026-12
author: menew
category: ai
---

**SmartDocument（스마트도큐먼트）** 是我自己开发并上架Google Play的安卓文档应用。它能自动找出手机里的韩文（HWP）、Word、Excel、PowerPoint、PDF文件并集中到一起，一个应用就能阅读、修改和发送。12月我发布了四次更新。最大的变化是：**不用把文档传到手机外面，AI就能做摘要、帮你修改**。从12月10日的1.2.0到12月21日的1.4.1，变了哪些地方，这里一次讲清楚。

基本用法另见[SmartDocument使用指南](/zh/blog/smartdocument-guide-2026/)。本文只讲新功能。

## 一览

| 版本 | 发布 | 新增内容 |
|---|---|---|
| 1.2.0 | 12月10日 | 端侧AI摘要（Gemini Nano）、PDF压缩·加密·拆分、模板合集、保存为旧版韩文 HWP |
| 1.3.0 | 12月14日 | 打开文档前的AI摘要（漫画对话气泡）、用AI修改段落、为没有Nano的手机提供AI模型下载 |
| 1.4.0 | 12月18日 | 文档内AI摘要 + 用对话修改、PDF ↔ 图片、连接云端AI（可选） |
| 1.4.1 | 12月21日 | 改进Excel查找（所有工作表、直接跳到找到的单元格） |

## 1. 不把文档传到外面的AI摘要

想让AI给会议纪要或合同做摘要，却又犹豫，原因只有一个：文档会被上传到别人的服务器。SmartDocument默认的AI**只在手机里**运行，飞行模式下也能出摘要。

- **内置Gemini Nano的手机**（Galaxy Z Fold7等）不用另外下载，直接就能用。
- **没有Nano、内存12GB以上的手机**，下载一次AI模型（2.3GB）后就能用同样的功能。

摘要可以在两个地方调用。在文档列表里点文件菜单中的 **AI summary（AI摘要）**，不用打开文档，就会用漫画对话气泡告诉你里面讲了什么。收到好几个文件时，不必一个个打开看。文档打开后，则点上方的AI summary按钮。

速度因手机和文档长度而异。下面是我亲自测的数值。在带Gemini Nano的Fold7上，一页会议纪要用了10~16秒，长文档用了16~24秒。在下载模型来用的Galaxy S24 Ultra上，短文档约27秒，24KB的长文档用了80~90秒。比云端AI慢，但文档不会离开手机。

模型小，所以也有局限。长文档的摘要以前半部分为主，表格多的文档和翻译是它的弱项。摘要不对劲的话，用界面上的 Report a problem with this summary（报告此摘要的问题）告诉我就行。

## 2. 用对话修改文档

从1.4.0起，可以在摘要下方直接**用对话修改文档**。说一句“把日期改成3月5日”“把第一段改得更客气一些”，AI就会用卡片把改动的地方展示出来。被删掉的文字划红线，新文字用颜色标出。确认后点 **Put in document（写入文档）**，实际文档才会改变；写入之后也还能撤销。

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/chat_en.jpg" alt="AI摘要界面：上方是黄色摘要框，下方是提出“把第一段改得更客气一些”后，用红线显示改动句子的卡片" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

像“把A改成B”这样只替换文字的请求，不经过AI，只精确替换那几个字。这是为了防止AI连不相干的地方也动。

还有一种方法：在编辑界面选中段落，点 **AI edit（AI修改）**（1.3.0）。可从Fix spelling（纠正拼写）、Shorter（缩短）、Easier（更易懂）、More polite（更客气）、To English（译成英文）中选择。适合在发邮件或公文之前只润色一句话时用。

## 3. PDF与图片互转

- **PDF → 图片**：一页变成一张图片。JPG直接保存到相册；需要文字清晰就选PNG；想一次发很多张就选ZIP。也可以只选需要的页。Word和韩文文档也能用同样的方法转成图片。
- **图片 → PDF**：从相册、文件、相机中选照片，合成一个PDF。在其他应用里“分享”照片时选SmartDocument也行。

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/pdfimg_en.jpg" alt="把PDF保存为图片的窗口：JPG保存到相册（推荐）、PNG文字更清晰、一个ZIP文件按钮" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

要把PDF通知以图片形式发到群聊里，或者要把几张收据照片合成一个PDF提交时，就用它。带密码的PDF，当场输入密码即可转换。

## 4. PDF压缩·加密·拆分，以及模板

1.2.0增加了PDF工具。

- **PDF压缩**：减小照片很多的PDF的体积。我试过的一个1.2MB文件变成了323KB。超出邮件附件大小限制时用。
- **PDF加密**：用AES-256方式上锁。发送年终个税清算材料这类含个人信息的文件时用。
- **PDF拆分**：按每页或按页码范围拆分。从30页里只发3页时用。
- **模板合集**：简历、自我介绍信、辞职信、借条、收据、会议纪要等，含12种韩语模板在内，共4种语言30种。只要填几个空，就能生成韩文、Word或PDF文档。法律类文书仅供参考，重要合同建议请专业人士确认。
- **保存为旧版韩文 HWP**：新建文档和转换结果除了HWPX，也能保存为以前的HWP格式。要交给政府机关、学校这类只收HWP的地方时用。

## 5. Excel查找真的能找到了（1.4.1）

听到有人说“打开了Excel却搜不到”，我去查了一下，发现其实找到了，只是**找到的单元格在屏幕外面**。应用没有滚动到右边的列，而且只查当前看的那张工作表。1.4.1改成了这样：

- 在所有工作表中查找。
- 横向、纵向都直接跳到找到的单元格；不在同一张工作表时，连工作表也一起切换。
- 显示找到了几处、现在在哪里（工作表·单元格），用▲▼翻到上一处、下一处。
- 输入不带逗号的数字也能找到。输入31234567，就能找到31,234,567。空格不一样也能找到。
- 单元格因筛选或隐藏而看不到时，会解除后显示出来。

## 6. 云端AI，想用时才用

手机里的AI不擅长长文档、表格和翻译。这类工作可以**用自己的API密钥连接云端AI**（1.4.0）。在设置的 Cloud AI (optional)（云端AI，可选）里，从OpenAI、Gemini、Claude中选一个，或者直接填写OpenAI兼容服务器的地址。

<p style="text-align:center"><img src="/blog-assets/smartdocument-1-4/cloud_en.jpg" alt="设置中的Cloud AI (optional)界面：Use cloud AI开关、Service、Model、API key、Test connection" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

需要知道的有三点。

- **默认是关闭的。** 不打开，文档就不会传到手机外面。
- 打开之后，也只有在使用云端AI时，文档文字和请求才会发往你选的那家公司。第一次发送时会弹出同意窗口。
- API密钥加密保存在手机的安全存储中。费用由那家公司按你的密钥计收。

## 常见问题

**AI功能要付费吗？** 手机里的AI免费。云端AI需要支付所连接公司的API费用。

**我的手机也能用AI吗？** 内置Gemini Nano的手机，或内存在12GB以上的手机可以用。不符合条件的手机上，AI菜单不会显示，或者只能用云端AI。其余功能（阅读、编辑、PDF工具、模板）在任何手机上都能用。

**AI改错了怎么办？** AI不会直接改文档。它先把改动的地方给你看，点了Put in document才会生效。写入之后也还能撤销。

**iPhone上能用吗？** 目前只有安卓版。

## 安装与更新

已经在用的话，在Play商店更新即可。第一次用，请通过下面的链接安装。

**[在Play商店安装SmartDocument（免费）](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)**

功能介绍在[SmartDocument介绍页](/en/apps/smartdocument/)也有。如果有打不开的文档或奇怪的摘要，通过[联系页面](/zh/contact/)告诉我，我会在下次更新中处理。
