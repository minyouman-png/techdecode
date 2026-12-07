---
title: "用Mac mini跑本地大模型（LLM）意味着什么——M6与M5 Pro改变了这笔账"
description: "2026年8月，Mac mini换上M6与M5 Pro，苹果整场发布会都把端侧AI摆在最前面。本文梳理Mac mini本地部署LLM在结构上的优势，以及参数表上看不到的坑。先说结论：首先要看的不是GPU核心数，而是内存。"
date: 2026-08-28T10:00:00
lang: zh
key: mac-mini-local-llm-2026
author: menew
category: ai
---

如今个人或小团队想在本地跑LLM时，选择大致收窄到三种：插着游戏显卡的Windows PC、租用云GPU，以及Mac。其中Mac mini被提到的次数格外多，这不只是因为"它是苹果产品"，而是有结构上的原因。

2026年8月25日，[新款Mac mini换上了M6和M5 Pro](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)，苹果整场发布会都把端侧AI摆在最前面。借这个时间点，来梳理一下Mac mini作为本地LLM机器，好在哪里、又有哪些不足。

## 统一内存：近乎"作弊"的结构

跑本地LLM时最先撞上的墙不是速度，而是模型能不能装进内存。装不进去，就不是慢的问题，而是根本跑不了。

在普通PC上，这堵墙就是显卡的显存（VRAM）。显存很贵，更重要的是不好扩充。消费级顶级显卡也就32GB左右，再往上就得换成数据中心级的卡，价格直接多一位数。

Mac的CPU和GPU共享同一块统一内存。所以只要把系统内存配大，那就是能装模型的空间。

| 产品 | 芯片 | 最大统一内存 |
|---|---|---|
| Mac mini | M6 | 32GB |
| Mac mini | M5 Pro | 64GB |
| Mac Studio | M5 Max | 128GB |
| Mac Studio | M5 Ultra | **512GB** |

个人把一块512GB的"GPU"摆上桌面，走其他路线基本不现实。当然这套配置[在韩国949万韩元起售](https://www.apple.com/kr/shop/buy-mac/mac-studio)，但和用独立GPU凑出同等容量的成本相比，就是另一回事了。

有一点要注意。**统一内存并不能全部给模型用。** macOS对GPU可占用的内存设有上限，默认值大约在75%左右。可以通过`iogpu.wired_limit_mb`调整，但操作系统和其他应用也要运行，所以规划时把实际可用量按标称容量的70~80%来算比较稳妥。

## 可以24小时开着

这一点参数表上看不出来，实际使用中却感受很深。

插着高性能GPU的台式机一上负载就要吃掉几百瓦，风扇也很吵，放在桌边整天开着让人有负担。Mac mini待机功耗非常低，满载时也几乎没有噪音。只有巴掌大小，也不占地方。

于是就有了"常驻Agent机器"这种用法：让Mac mini一直开着，跑一个本地API服务器，需要时从笔记本或手机连上去用。把代码审查自动化、文档摘要流水线、公司内部搜索后端之类的东西放上去，不花云端费用也能一直运转。

苹果这次发布会也直接用了"在桌边常驻运行的Agent计算（always-on, deskside agentic computing）"这种说法。这是营销文案，但也反映了人们确实在这样用。

## 决定速度的不是核心数，而是带宽

LLM推理分为两个阶段，各自的瓶颈不同。

**提示词处理（prefill）。** 一次性读入输入内容的阶段。瓶颈在算力，GPU性能和专用加速器有影响。体感上就是"第一个字出来之前的等待时间"。

**token生成（decode）。** 一个字一个字吐出回答的阶段。每生成一个token都要从内存读取整个模型权重，所以内存带宽实际上决定了速度上限。体感上就是"文字流出来的速度"。

所以从本地LLM的角度看Mac的参数，比起GPU核心数，应该先看带宽数字。

| 芯片 | 内存带宽 | 最大内存 |
|---|---|---|
| M4（旧款Mac mini） | 120GB/s | 32GB |
| M6（16GB配置） | **153GB/s** | 16GB |
| M6（24·32GB配置） | 170GB/s | 32GB |
| M5 Pro | 307GB/s | 64GB |
| M5 Max | 614GB/s | 128GB |
| M5 Ultra | 1.2TB/s | 512GB |

跑同一个模型时，大致可以认为生成速度的差距就和这些数字的比例相当。

这里有一项苹果没在发布资料里加粗强调的内容。**基础款16GB的M6是153GB/s，要升到24GB或32GB才是170GB/s。** 这是9to5Mac[点出的发布会上没有强调的内容](https://9to5mac.com/2026/08/27/m6-mac-mini-three-things-apple-didnt-highlight-in-the-announcement/)之一。也就是说，买基础款会**在容量和带宽上同时吃亏**。后面"把内存加上去"的建议，在这里又多了一分分量。

prefill这一侧在这一代有了大幅改善。每个GPU核心都加入了神经网络加速器（Neural Accelerator），苹果称以LM Studio为基准，**M6的LLM提示词处理性能最高可达M4的4.8倍**。对于把长文档或整个代码库一次性塞进去的用法，这是有意义的差距。

## 不同内存容量能跑什么

以下是以4比特量化（Q4）为基准的大致感觉。实际上KV缓存会随上下文长度额外占用内存，所以要留出余量。

| 统一内存 | 现实中能跑的模型 | 定位 |
|---|---|---|
| 16GB | 7~8B，勉强能跑14B | 摘要、分类、简单的代码辅助 |
| 24~32GB | 14B很从容，27~32B可行 | 实用的下限 |
| 64GB | 进入70B级 | 可以正经干活 |
| 128GB以上 | 100B以上，长上下文也有余量 | 专业工作负载 |

这里有一个常见的误区。**比起把小模型跑得很快，把大模型跑得慢一点通常更有用。** 与其用14B每秒出40个token，不如用32B每秒出15个token，产出质量更好。速度可以等，但模型的智力不会因为你等着就提高。

所以如果在旧款M4 32GB和新款M6 16GB之间纠结，就本地LLM用途而言，M4 32GB更有利。32B模型在一台上能跑、在另一台上根本装不进去，这种差距不是带宽能弥补的。

## 软件已经成熟

几年前在Mac上跑LLM还近乎瞎折腾，现在不一样了。

**Ollama。** 一行命令下载并运行模型。会自动开启本地API服务器，方便接入其他应用。入门最省事。

**LM Studio。** 基于图形界面。浏览和下载模型、选择量化、聊天，都能在一个应用里完成。也是苹果引用性能数据时使用的应用。

**llama.cpp。** 需要底层控制时使用。可以精细地调整量化选项和内存分配。

**MLX。** 苹果亲自打造的Apple芯片专用机器学习框架。以统一内存架构为前提设计，在同样的硬件上往往能跑出更好的性能。也可以做微调实验。

和CUDA生态相比还比较单薄，但对于"下载模型来跑"这个目的，已经绰绰有余。

## 隐私与成本

这不是性能话题，却是选择本地LLM的实际理由。

**数据不出门。** 需要处理公司源代码、客户信息、未公开文件时，很多组织干脆禁止调用外部API。如果是内网隔离环境，选择就只有本地。

**token费用为零。** 在反复处理大量文档、或试验性地把提示词跑几百遍的工作中，API费用会迅速累积。本地只花电费。用量大的话，有时几个月就能收回硬件成本。

**随时可用。** 不受服务故障、套餐变更、模型下架、用量限制的影响。下载好的模型会一直留在那里。

## 坦白说的缺点

为了平衡，这些也必须指出。

**提示词处理速度仍然不及NVIDIA。** 凭借带宽，token生成还撑得住，但在大量灌入输入的场景下，独立GPU明显更快。如果工作流里经常要整份塞入长文档，这个差距会不断累积。

**训练和微调依然吃亏。** 推理没问题，但训练是另一回事。生态和工具都是CUDA那边占压倒性优势。把Mac当作推理机器来看才对。

**内存以后没法加。** 统一内存是焊在芯片上的，买了之后无法升级。这引出了最重要的实务建议：SSD可以用外接的凑合，内存却凑合不了。**预算紧张的话，就少要点存储，把内存加上去。**

**大模型终究慢。** 512GB能装下200B的模型，和它能流畅运行是两码事。能装进去，但速度可能只有每秒几个token。

**内存在涨价。** 有分析认为，这一代涨价的相当一部分来自RAM成本。实际上M6 Mac mini[起售价为899美元，比上一代涨了100美元](https://zdnet.co.kr/view/?no=20260826075145)（韩国售价149.9万韩元，M5 Pro为299万韩元）。这正是"内存配足"的建议与预算正面相撞的地方。

## 那么该买哪种配置

按用途整理如下。

**如果是第一次接触LLM**，M6 Mac mini基础款也能起步。但买之前要知道，16GB会停在7~8B模型。如果打算多用一些，**M6 32GB配置是实际的最低推荐线**。前面说过，带宽也会在这里升到170GB/s。

**如果要认真用作开发辅助**，选M5 Pro配64GB。能装下70B级模型，带宽也有307GB/s，体感速度明显不同。Thunderbolt 5也是从这一档开始有（M6是Thunderbolt 4）。

**如果打算把多台机器串起来用**，选有Thunderbolt 5的M5 Pro及以上。

**如果要驾驭最大的模型**，就得跳出Mac mini，选Mac Studio。韩国售价M5 Max 429万韩元起、M5 Ultra 949万韩元起。苹果称M5 Ultra的AI算力最高可达M3 Ultra的4.3倍，能"把庞大的LLM完全放在端侧运行"。**512GB配置于10月底上市**。

新款Mac mini和Mac Studio都**从9月22日起开售**。

## 结语

把Mac mini适合当本地LLM机器的理由压缩成一句话，就是：**能以相对合理的价格，把大容量内存装进一个安静、省电的小盒子里。**

这不是说它在绝对性能上能赢过顶级GPU。而是跨过"能不能跑"这道第一关的成本比其他路线低，而且保持这种状态24小时开着的负担也小。作为个人工作环境或小团队的常驻推理服务器，这个组合相当有说服力。

如果正在考虑购买，顺序很明确：**先决定要跑多大的模型，再算出需要多少内存，最后再选芯片。** 顺序反过来的话，多半会后悔。

### 来源

- [Apple Newsroom — Apple unveils a more powerful Mac mini featuring the all-new M6 and M5 Pro](https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/)
- [Apple Newsroom — Apple introduces new Mac Studio with M5 Max and M5 Ultra](https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/)
- [MacRumors — Apple Announces New Mac Mini With M6 and M5 Pro Chips](https://www.macrumors.com/2026/08/25/apple-announces-2026-mac-mini/)
- [MacRumors — Mac Studio With M5 Ultra Chip and 512GB of RAM Launching in October](https://www.macrumors.com/2026/08/25/mac-studio-m5-ultra-512gb-ram-october/)
- [9to5Mac — M6 Mac mini: Three things Apple didn't highlight in the announcement](https://9to5mac.com/2026/08/27/m6-mac-mini-three-things-apple-didnt-highlight-in-the-announcement/)
- [ZDNet Korea — 苹果发布2纳米M6 Mac mini…涨价100美元](https://zdnet.co.kr/view/?no=20260826075145)
- [Apple Store (KR) — Mac Studio](https://www.apple.com/kr/shop/buy-mac/mac-studio)
