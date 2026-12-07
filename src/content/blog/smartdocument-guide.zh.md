---
title: "手机怎么打开KakaoTalk收到的HWP文件？HWP阅读器、文档阅读器应用SmartDocument使用指南"
description: "从KakaoTalk收到的HWP文件、下载文件夹里的PDF、公司的Excel表格，安卓应用SmartDocument能自动找出手机里的文档并按类型归类。本文配截图介绍用法、让Gemini·ChatGPT·Claude分析文档的新功能及安装方法，可在Google Play免费下载。"
date: 2026-11-18T10:00:00
lang: zh
key: smartdocument-guide-2026
author: menew
category: ai
---

每次用手机打开文档，都会遇到同样的事：从KakaoTalk（韩国最常用的聊天软件）收到的韩文（HWP）文件不知道存在哪个文件夹，要打开还得另装应用，改一个错字最后还是得坐到电脑前。所以我自己做了一个。**SmartDocument（스마트도큐먼트）** 是一款安卓文档应用，能自动找出手机里的所有文档并按类型归类，一个应用就能阅读、修改和发送。这次更新还加入了**把文档交给AI做摘要和分析的功能**。

它已**在Google Play正式上架**，可以免费下载 → [在Play商店安装SmartDocument](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)。本文配上截图，整理了把它当作HWP阅读器、文档阅读器来用的方法。介绍视频和一目了然的使用手册，都放在[SmartDocument介绍页](/en/apps/smartdocument/)。

## 功能一览

- **自动查找与分类**：找出整部手机（下载、KakaoTalk、文档文件夹等）中的文档，按韩文（HWP）、Word、Excel、PowerPoint、PDF、文本分类显示。
- **阅读、修改、保存**：一个应用就能打开韩文（HWP·HWPX）、Word、Excel、PowerPoint文件并直接修改，改好的内容按原格式保存。
- **旧文档和少见格式也行**：韩文97之前（HWP 3.0）的文档、Hancom的韩文表格（Hancell）和韩文演示（Hanshow）、Excel二进制格式（.xlsb）、Apple Pages·Numbers·Keynote、电子书（EPUB），乃至XPS都能打开。
- **发送**：可在原文件、PDF、压缩包（ZIP）中任选一种，通过KakaoTalk、邮件、云盘发送。
- **打开带密码的文档**：输入PDF、韩文、Word、Excel、PowerPoint文件的密码后，即可以只读方式打开。原文件的密码保持不变。
- **交给AI分析**：在摘要、要点整理、表格与数字分析、审阅与校对、通俗解释中任选一项，直接转交给Gemini、ChatGPT、Claude应用。

| 类型 | 可打开的格式 |
|---|---|
| 韩文（HWP） | HWP, HWPX, HWT·HWTX(模板), HML, HWP 3.0 |
| Word | DOCX, DOC, DOTX·DOCM, RTF, ODT, Pages |
| Excel | XLSX, XLS, XLSB, XLSM·XLTX, CSV·TSV, ODS, 韩文表格(.cell), Numbers |
| PowerPoint | PPTX, PPT, PPSX·POTX, ODP, 韩文演示(.show), Keynote |
| 其他 | PDF, XPS, EPUB, TXT·MD |

## 1. 首次运行：自动帮你找文档

第一次打开时，只会问一次**"要在哪里查找文档？"**。点**在整部手机中查找**（推荐），在下一个界面打开"允许权限"后返回，就会立刻收集文档。也可以只选特定文件夹。不过安卓禁止直接选择Download文件夹本身，所以想连下载的文档一起看，选"在整部手机中查找"更方便。接着会出现4页使用说明，之后也可以在设置里重新查看。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/0_setup.jpg" alt="首次设置界面：要在哪里查找文档？推荐的在整部手机中查找与去允许按钮，下方是只在我选的文件夹中查找" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/1_home.jpg" alt="SmartDocument主界面：上方是搜索框，下方是全部·韩文·Word·Excel·PowerPoint·PDF·最近·收藏·文本·电子书按钮及文档数量" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

- 点主界面的**全部·韩文·Word·Excel·PowerPoint·PDF**按钮，手机里该类型的文档会一次性列出来。最近、收藏也是一个按钮就能打开。
- 搜索框不只能搜**文件名，还能搜正文内容，甚至韩文初声（如ㅅㅇㄱㅎ）**。
- 用列表的**排序**按钮，可以按修改日期、名称、大小、类型、**来源（KakaoTalk、下载等）**查看，也能按时间段、大小筛选。
- 点文档行末尾的**⋮**，会出现编辑、分享、重命名、删除等菜单。

## 2. 阅读和修改文档

点一下文档就会打开阅读界面，点右上角的**编辑**即可修改。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/2_word.jpg" alt="Word文档阅读界面：2026年商业计划书的标题、粗体字、项目符号列表、表格" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Word和韩文文档在保存时**只改动变化的部分**，所以改了错字，粗体、颜色等文字格式也会原样保留。还有撤销、重做、查找和替换。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/3_excel.jpg" alt="Excel编辑界面：单元格地址和公式输入栏，日期·品名·数量·单价表格，下方是排序·筛选·自动求和·添加行工具" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

Excel点单元格就能改值，在下方工具栏里可以**排序、筛选、自动求和、添加或删除行/列**。公式也会计算。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/4_ppt.jpg" alt="PowerPoint编辑界面：幻灯片预览与标题·文本框编辑栏，幻灯片上移·下移·复制·删除按钮" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

PowerPoint可以逐页修改文字，还能调整顺序、复制、删除幻灯片。

## 3. 发送：按收件人选合适的格式

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/5_share.jpg" alt="分享面板：原文件·转为PDF·压缩(ZIP)选择按钮，以及Gmail·Drive·Messages·Bluetooth·Quick Share收藏" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

点分享按钮，可以选择**原文件 / 转为PDF / 压缩(ZIP)**。如果对方手机上可能没有韩文或Office应用，发PDF就行。常用的6个应用会作为收藏固定在上方。

## 4. 新功能：交给AI分析

用手机收到长篇公文、合同、会议资料时，常常想尽快知道"所以到底要我做什么？"。打开文档，点**更多 → 交给AI分析**即可。

<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:620px;margin:18px auto">
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/more.jpg" alt="在文档界面点开更多的样子，最上方是交给AI分析" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">① 更多 → 交给AI分析</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/aisheet.jpg" alt="交给AI分析面板：Gemini·ChatGPT·Claude图标，以及摘要·要点整理·表格分析·审阅·通俗解释按钮" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">② 选择AI应用和要做的事</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/guide.jpg" alt="发送前的提示窗口：服务器处理注意事项与粘贴方法，以及不再显示复选框" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">③ 发送前的提示（可设为不再显示）</figcaption></figure>
<figure style="margin:0;text-align:center"><img src="/blog-assets/smartdocument-guide/gem_result.jpg" alt="Gemini对附件商业计划书作出摘要的界面：文档名称、推进背景、各项金额" loading="lazy" style="width:100%;border-radius:12px;border:1px solid rgba(128,128,128,.35)"><figcaption style="font-size:.85em;opacity:.8;margin-top:6px">④ Gemini对文档的摘要结果</figcaption></figure>
</div>

1. 手机上安装的AI应用（Gemini、ChatGPT、Claude等）会显示出来，选一个。
2. 选择要做的事：**摘要 / 要点整理·待办事项 / 表格·数字分析 / 审阅·校对 / 通俗解释**
3. 第一次会弹出一则提示，内容是文档将在该AI公司的服务器上处理。勾选"不再显示"后，下次就会直接跳过。
4. AI应用打开，文档已附上。点发送就完成了。

这里有一个SmartDocument独有的优点。**Gemini之类的AI应用无法直接接收韩文（HWP·HWPX）或PowerPoint文件。** 所以SmartDocument会在发送前自动转换：韩文和PowerPoint转成PDF，韩文表格、Numbers之类的表格文档转成Excel（XLSX）再转交。实际把一份韩文97时代的公文模板发给Gemini，它连法律条款和机构名称都准确整理了出来。

> **Gemini·Claude使用小贴士**：这两个应用不会把请求文字自动填进输入框。SmartDocument会事先把文字复制好，长按输入框选择"粘贴"后发送即可。ChatGPT则会自动填好文字。

## 5. 设置

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/6_settings.jpg" alt="设置界面：语言、文档查找（添加文件夹·在整部手机中查找·隐藏文件·立即重新查找）、使用方法、点击文档时（询问·直接查看·直接编辑）" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

- **点击文档时**：在询问 / 直接查看 / 直接编辑中选择（默认是直接查看）。
- **使用方法**：重新查看首次运行时的4页说明。
- **保留旧版本**：每次保存时都会把之前的内容保存在手机里，可以在"信息·版本记录"中恢复（5~50个）。
- **正文内容搜索**：打开后，也能用文档里的文字来查找。

## 常见问题

**从KakaoTalk收到的文档在列表里看不到。** 较新的安卓系统禁止其他应用读取KakaoTalk专用文件夹。在KakaoTalk中打开文档后，选择"用其他应用打开 → SmartDocument"，就会保存一份副本，之后便会出现在列表里。

**文档会被传到外面吗？** 阅读、修改、搜索全部只在手机内处理。文档只有在你自己分享，或通过"交给AI分析"发送给AI应用时才会离开手机。

**带密码的文档也能打开吗？** 能。输入信用卡账单、工资单之类的PDF，韩文（HWP·HWPX·HWP 3.0），Word·Excel·PowerPoint，以及OpenOffice文档的密码，即可以只读方式打开。原文件的密码保持不变；如果需要不带密码的副本，使用"更多 → 另存为"即可。

<p style="text-align:center"><img src="/blog-assets/smartdocument-guide/password.jpg" alt="打开带密码的PDF时弹出的密码输入窗口：取消·打开按钮" loading="lazy" style="width:100%;max-width:340px;border-radius:14px;border:1px solid rgba(128,128,128,.35)"></p>

**有打不开的文档吗？** 作者设置了保护的分发用韩文文档只能查看，不能修改或发送给AI。旧版Word（.doc）和Apple文档上的密码目前还打不开。

## 安装

SmartDocument已在Google Play正式上架。在安卓手机上点下面的链接即可直接安装。

**[在Play商店安装SmartDocument（免费）](https://play.google.com/store/apps/details?id=com.menewsoft.smartdocument)**

也可以在Play商店搜索"SmartDocument"（韩国商店中搜"스마트도큐먼트"或"한글 뷰어"也行）。打开平时用的文档，尤其是韩文HWP文件试试看，如果有打不开或显示错乱的文档，通过[联系页面](/zh/contact/)告诉我，会帮上大忙。如果觉得好用，在Play商店留下评分和一句评价，能帮助其他人找到这个应用。

这个应用和本站其他工具、游戏一样，是和AI编程智能体一起做出来的。开发过程写在了[我让一个AI编程智能体做了五款浏览器游戏](/zh/blog/shipping-five-ai-built-games-2026/)里。
