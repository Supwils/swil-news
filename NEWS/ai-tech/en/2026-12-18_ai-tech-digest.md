# Dec 18, 2026 · AI & Tech Daily Digest

> A December 18, 2026 roundup of AI and tech headlines, with summaries, links, and brief commentary.

---

## I. Policy & Regulation

### 1. EU hits TikTok with a record €1.91 billion DSA fine and orders it to disable "addictive design" such as infinite scroll (regulation)
**Summary:** On December 17, the European Commission fined TikTok €1.91 billion (about $2 billion) under the Digital Services Act, the largest penalty yet under the law and nearly four times the €550 million fine imposed on AliExpress in July. The Commission found TikTok failed to assess and mitigate the risks that infinite scroll, autoplay and highly personalized feeds pose to its 189 million EU users, especially minors, citing data that users can easily watch more than 500 videos a day and 15% of minors spend over four hours a day on the app. TikTok must submit a compliance plan by the end of May 2027 that disables key addictive features, enforces screen-time breaks and imposes night-time limits for minors; TikTok called the decision "political" and will appeal to the EU courts.

**Links:**

- [BBC — TikTok fined €1.9bn and told to stop 'addictive features'](https://www.bbc.com/news/articles/cqe8770kw60go)
- [Ars Technica — TikTok fined $2 billion—largest yet under strict EU tech law](https://arstechnica.com/tech-policy/2026/12/tiktok-fined-2-billion-largest-yet-under-strict-eu-tech-law/)

**Commentary:** Regulators have moved from policing content to policing product design itself—once infinite scroll is a systemic risk, every engagement-driven feed, including AI companion apps, will be measured with the same ruler.

---

### 2. Lutnick tells the Senate a rule to "brick" chips that reach China is coming within a month, and reveals 127,000 H200 licenses for China (export controls)
**Summary:** Commerce Secretary Howard Lutnick faced more than three hours of questioning from the Senate Banking Committee on December 17 over how Nvidia chips bought by Singapore-based Megaspeed ended up in China. He said Commerce is drafting a rule requiring chipmakers to build GPS-like location checks into their software so export-restricted chips shut down if they enter China, expected within a month, and named Nvidia specifically. He disclosed that Commerce had licensed 127,000 Nvidia H200 chips for sale to China and said Megaspeed diverted "some, but not all" of the chips it bought. Nvidia has publicly opposed GPU kill switches as a security risk; Treasury Secretary Scott Bessent said on December 16 that the H200 remains the ceiling for China sales, though that limit will rise as newer chips arrive.

**Links:**

- [TechCrunch — Lutnick says he will require tech to 'brick' chips and GPUs smuggled into China](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/)
- [Reuters via Yahoo Finance — Nvidia's H200 is most advanced chip US will sell to China but limit will rise, Bessent says](https://finance.yahoo.com/technology/ai/articles/nvidias-h200-most-advanced-chip-093331368.html)

**Commentary:** Export control is shifting from blocking shipments to remotely controlling hardware already sold—if adopted, it raises the trust cost of U.S. chips for overseas buyers and could accelerate domestic substitution.

---

### 3. Sen. Mark Kelly introduces three frontier-AI bills: federal examiners inside labs with an "emergency brake" on training (legislation)
**Summary:** On December 16, Senator Mark Kelly introduced the AI Risk Assessment and Safety Act, the Independent AI Examiner Act and the Defense AI Accountability Act. The examiner bill would create a program within Commerce's Bureau of Industry and Security that embeds federal examination teams at developers of frontier models trained with more than 10^26 operations, requiring national security incidents or vulnerabilities to be reported within 24 hours. Examiners could pause the training or internal use of a model posing an urgent threat, with the Commerce Secretary signing off within 72 hours and any pause beyond 14 days requiring court approval. Obstruction or false information would carry daily civil penalties of up to the greater of $10 million or 1% of annual gross revenue.

**Links:**

- [Senator Mark Kelly — Kelly Pushes to Protect Americans from Most Advanced AI Models with New Legislation](https://www.kelly.senate.gov/newsroom/press-releases/kelly-pushes-to-protect-americans-from-most-advanced-ai-models-with-new-legislation/)
- [NBC News — Sen. Mark Kelly introduces sweeping AI safeguards as he sees potential for 'serious harm'](https://www.nbcnews.com/politics/congress/sen-mark-kelly-introduces-sweeping-ai-safeguards-rcna614742)

**Commentary:** Borrowing the bank-style "on-site examiner" model for frontier AI makes this Congress's most operational hard-oversight proposal yet, though from the minority party it reads more as an anchor for 2027 negotiations.

---

## II. Models & Products

### 4. Mistral releases Mistral 5 Nano and Flash, co-pretrained with Nvidia and now the strongest open-weight models built outside China (models)
**Summary:** France's Mistral on December 17 released open-weight previews of Mistral 5 Nano (95B total, 7B active parameters) and Mistral 5 Flash (422B total, 24B active), pretrained jointly by Mistral and Nvidia's Nemotron team and post-trained by Mistral, with a 1M-token context window. On the Artificial Analysis Intelligence Index, Flash scores 40 and Nano 36; Flash is the highest-scoring open-weight model developed outside China, on par with DeepSeek V4.1 Flash (41) but behind Kimi K3.1 Pro (47). Nano runs on a single H100; Flash API pricing is $0.21 input / $0.60 output per million tokens. The license is a modified MIT that requires a separate commercial agreement for companies with over $1 billion in revenue or model-hosting providers.

**Links:**

- [Mistral AI — Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/)
- [TechCrunch — Mistral takes aim at China's open AI dominance with two new models](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/)

**Commentary:** Europe is challenging China's open-model dominance on traceability and small size, but a revenue-gated license limits hosting providers, so ecosystem spread may lag DeepSeek's.

---

### 5. Thinking Machines opens a preview of Inkling Interaction, a real-time model that listens, talks and watches while forking background agents (product)
**Summary:** Mira Murati's Thinking Machines Lab opened a limited public preview of Inkling Interaction on December 17: U.S. users aged 18+ can try a free web demo for up to six minutes per session and 15 sessions a day, while developer API access is via waitlist. The model has about 410 billion parameters (up from 276 billion in May's research preview), handles voice, video and screen sharing simultaneously, decides when to interject or stay quiet, and can fork parallel branches to call tools and merge results back into the main conversation. By the company's own benchmarks it scores 86.9 on a speech-to-speech index, narrowly above Google's Gemini 4 Live at 86.6, though its time to first speech is about 0.55 seconds versus 0.41; the web demo processes video at only 1 frame per second.

**Links:**

- [Thinking Machines Lab — Introducing Inkling Interaction](https://thinkingmachines.ai/news/inkling-interaction/)
- [TechCrunch — Thinking Machines launches its real-time AI model in limited preview](https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/)

**Commentary:** Coming days after Google's Live Duplex 1, another strong full-duplex entrant confirms a new frontier-lab consensus: interactivity is itself a model capability.

---

### 6. Meta launches Muse Video 2 and Muse Image 2, with 30-second audio-synced video rolling out across its apps (product)
**Summary:** On December 16, Meta released Muse Video 2 and Muse Image 2, developed by Meta Superintelligence Labs. Muse Video 2 generates 4–30 second 720p clips with synchronized audio from text, image, video or audio references, can stitch multiple scenes into longer videos and extend existing clips; Muse Image 2 improves realism, text rendering and scoped natural-language edits. Both are live in Muse, Instagram, Edits, WhatsApp and Messenger and will power Advantage+ ad creative; developers can call them via the Meta Model API at $0.08 per second of video and $0.01 per image. The Decoder, citing Artificial Analysis, reports Muse Video 2 ranks first in five of six video leaderboards.

**Links:**

- [Meta Newsroom — Tell Your Story With New Muse Image and Video Features](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/)
- [The Decoder — Meta launches Muse Video 2 and Muse Image 2 AI models](https://the-decoder.com/meta-launches-muse-video-2-and-muse-image-2-ai-models/)

**Commentary:** Meta is wiring video generation straight into social and ad pipelines used by billions—its distribution gives it a far shorter path to monetization than pure model companies.

---

### 7. Anthropic launches "Claude Conjectures": thousands of agents surface hundreds of biology conjectures, backed by up to $100 million in grants (AI for Science)
**Summary:** On December 17, Anthropic published Claude Conjectures, an open catalog built after its molecular biology team ran thousands of Claude agents over public genomic and protein-structure data for two months, yielding tens of thousands of candidate discoveries; several hundred curated ones were released, including genetic codes read eight letters at a time, an overlooked gene active in the human brain, natural gene editors and a new shark olfactory receptor family. The company launched a grant program of up to $100 million; the BBC reports each accepted project gets $120,000 in cash plus $100,000 in Claude credits. Anthropic's own lab has preliminary experimental support for four conjectures, described in a technical report not yet peer-reviewed; Nature reports some scientists worry the flood of AI leads shifts the validation burden onto academic labs.

**Links:**

- [Anthropic — Introducing Claude Conjectures](https://www.anthropic.com/conjectures)
- [Nature — Anthropic releases hundreds of AI biology 'conjectures' — and offers $100 million for testing them](https://www.nature.com/articles/d41586-026-04156-y)

**Commentary:** The research bottleneck is shifting from generating ideas to validating them—whoever controls wet-lab verification will actually capture the value of AI-driven discovery.

---

## III. Chips, Funding & Infrastructure

### 8. Micron posts $63.6 billion quarterly revenue, up 366%, and commits $25 billion to its first U.S. HBM advanced packaging site in New York (chips)
**Summary:** On December 17, Micron reported fiscal Q1 2027 results for the quarter ended December 3: revenue of $63.61 billion (versus $13.64 billion a year earlier), GAAP net income of $47.21 billion, non-GAAP EPS of $39.93 against expectations of $38.34, and a gross margin of 86.7%; it guided fiscal Q2 revenue to $68.0 billion ± $1.5 billion and said HBM is sold out for calendar 2027. The same day, Micron announced a $25 billion investment in Marcy, New York, for its first U.S. HBM advanced packaging site, expected to start production in 2031 and create about 18,000 jobs including 3,000 direct roles, plus a lease of adjacent Wolfspeed cleanroom space for a 2028 pilot line; the agreements total $600 million, including a $200 million equity investment in Wolfspeed.

**Links:**

- [Micron — Micron Technology, Inc. Reports Record Results for the First Quarter of Fiscal 2027](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/)
- [Micron — Micron to invest $25 billion in Marcy, New York](https://www.micron.com/about/press/news/micron-to-invest-25-billion-in-marcy-new-york-for-its-first-us-advanced-packaging-site-for-high-bandwidth-memory)

**Commentary:** A gross margin near 87% shows memory has turned from a cyclical commodity into an AI chokepoint—bringing HBM packaging onshore folds "memory sovereignty" into compute supply-chain security.

---

### 9. Physical Intelligence reportedly raises over $1.5 billion at a $20.6 billion valuation and unveils its π1 robot model (funding/embodied AI)
**Summary:** Reuters reported on December 16, citing a source, that robotics foundation-model startup Physical Intelligence raised more than $1.5 billion led by Avenir and Lux Capital at a $20.6 billion valuation, bringing total funding above $3.5 billion; the company has not formally announced the round. The same day it unveiled π1, which combines language, vision, video and robot-action data to handle multi-step tasks such as unpacking groceries, preparing meals, putting away laundry and assembling electrical components. The company said it tested π1 on more than 300 instructions across over 10,000 trials, reaching a task horizon of nearly seven minutes without human intervention versus 39 seconds for a model from eight months earlier, and is offering partners API access through a beta program.

**Links:**

- [Reuters via StreetInsider — Physical Intelligence launches new model after raising $1.5 billion in new round, source says](https://www.streetinsider.com/Reuters/Physical+Intelligence+launches+new+model+after+raising+%241.5+billion+in+new+round%2C+source+says/27484596.html)
- [The Next Web — Physical Intelligence reportedly raises $1.5bn at $20.6bn as it launches π1](https://thenextweb.com/news/physical-intelligence-1-5bn-20-6bn-valuation-pi1)

**Commentary:** Task horizon is becoming the core metric for embodied AI—the jump from 39 seconds to seven minutes is what underwrites a $20 billion valuation for a robot brain.

---

### 10. Cyera raises a $1 billion Series H at a $20 billion valuation, betting on data and identity security for the "agentic enterprise" (funding/security)
**Summary:** Israeli data-security company Cyera announced on December 16 a $1 billion Series H at a $20 billion valuation, up from $12 billion, led by its seed investor Cyberstarts with participation from Accel, Blackstone, Coatue, Goldman Sachs Alternatives, Morgan Stanley Investment Management, Sequoia and Temasek. According to Calcalist, $100–150 million is a secondary sale, Cyera has raised $2.4 billion this year and more than $3.7 billion in total, and its annual revenue run rate is close to $400 million. The funds will go to R&D, international expansion and acquisitions around its unified AI security platform, Cyera Omni, which links data, identity and business context.

**Links:**

- [Cyera — Cyera Raises $1 Billion to Deliver the Intelligent Platform Needed to Secure the Agentic Enterprise](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise)
- [SecurityWeek — $1 Billion Funding Round Lifts Cyera Valuation to $20 Billion](https://www.securityweek.com/1-billion-funding-round-lifts-cyera-valuation-to-20-billion/)

**Commentary:** A roughly 50x revenue multiple is a bet on agent permission governance—enterprises will only hand work to AI once they can see exactly which data it can touch.

---

## IV. China

### 11. Tencent Hunyuan releases Hy Image 3.5 GA with visual referencing, transparent images and image sets, at RMB 0.2 per 2K image (China/product)
**Summary:** Tencent Hunyuan released the general-availability version of Hy Image 3.5 on December 17, improving controllability, consistency and quality in text-to-image and image-to-image over September's preview, with internal designer blind tests showing a more than 30% overall gain. It adds three features: "visual referencing" that lets users mark edits directly with boxes, brush strokes and arrows; native generation of transparent images with an alpha channel plus high-precision matting; and consistent multi-image sets. It accepts up to five reference images and outputs up to 2K. Tencent Cloud API pricing is RMB 0.2 per 2K image in China and $0.032 internationally, and Tencent acknowledges a gap with the top closed model GPT-Image 2.6 in instruction following and aesthetics.

**Links:**

- [Tencent Hunyuan — Hy Image3.5 正式版发布](https://hunyuan.tencent.com/blog/hy-image35)
- [iiMedia — 12月18日AI新产品讯息：VAST发布新一代旗舰AI 3D大模型、腾讯混元发布混元图像3.5](https://www.iimedia.cn/c1088/121886.html)

**Commentary:** Chinese image models are pivoting from image quality to editability plus low price—the target is batch production for e-commerce and ads, not leaderboard rank.

---

### 12. Infinigence AI launches the EvoInf open-source community, using Chinese models to auto-optimize Chinese chips with Day-0 support for four platforms (China/infrastructure)
**Summary:** AI infrastructure company Infinigence AI launched the EvoInf open-source community on December 17, open-sourcing three agent projects for infrastructure "recursive self-improvement": EvoKernel for low-level kernel optimization, EvoInfer for end-to-end inference pipeline optimization, and EvoEngine for building custom on-device inference engines. On day one it completed adaptation for four domestic chip platforms—Huawei Ascend, MetaX, Hygon and Moore Threads—delivering 2.2x to 4.2x end-to-end speedups for single-concurrency GLM-5.3-Flash inference (4.2x on Ascend). The company says EvoKernel, using DeepSeek V4-Flash, matched leading international models on kernel optimization at less than half the cost of the comparison model; all figures are company-reported.

**Links:**

- [Science and Technology Daily — 以Agent驱动国产AI生态协同进化，无问芯穹EvoInf开源社区正式发布](https://www.stdaily.com/web/gdxw/2026-12/17/content_631880.html)
- [Beijing News — 昇腾、沐曦、海光、摩尔线程同步入局，无问芯穹发布开源社区EvoInf](https://www.bjnews.com.cn/detail/1797507071129782.html)

**Commentary:** The real weakness of Chinese chips is the software ecosystem, not raw compute—letting AI write its own kernels may be the fastest way to close the CUDA gap.

---

### 13. Baidu will shut down its ERNIE agent platform on December 31, folding the capabilities into digital-human platform "Baidu Yijing" (China/product)
**Summary:** Baidu's ERNIE agent platform (AgentBuilder) updated its shutdown notice on December 16, confirming it will stop operating at 00:00 on December 31, 2026, after which user-created agents, plugins, workflows and knowledge bases will be inaccessible; users are urged to back up and migrate data and withdraw earnings, and the platform had already closed agent and workflow creation on August 31. Baidu said it is deeply merging agent capabilities with its digital-human business, and the relevant features have been integrated into its all-scenario digital-human platform "Baidu Yijing" (formerly Huiboxing), evolving toward multimodal use cases.

**Links:**

- [The Paper — 百度回应文心智能体平台月底停服：已整合至"百度一镜"](https://www.thepaper.cn/newsDetail_forward_34713420)
- [Beijing News — 百度回应文心智能体平台将停运：相关能力将与数字人融合](https://www.bjnews.com.cn/detail/1797410607129753.html)

**Commentary:** The "everyone builds an agent" platform model is the first to recede in China—agents are moving from developer-ecosystem plays back to vertical products with clear paying use cases.

---

## Today's Summary

- **Regulatory tools get sharper:** The EU's €1.91 billion fine targets TikTok's addictive design, Commerce prepares a remote-disable rule for chips, and Sen. Kelly proposes federal examiners inside frontier labs—oversight now reaches product design, sold hardware and the training process itself.
- **Model competition broadens:** Mistral 5 tops open-weight models outside China, Thinking Machines and Meta push real-time interaction and audio-video generation, and Anthropic uses thousands of agents to mass-produce biology conjectures.
- **Hardware and capital keep heating up:** Micron books $63.6 billion in quarterly revenue and builds an HBM packaging site in New York, while Physical Intelligence and Cyera raise at $20.6 billion and $20 billion valuations—embodied AI and agent security are the new capital favorites.
- **China pairs engineering with retrenchment:** Tencent courts production use with a cheap, editable image model, Infinigence uses AI to shore up domestic chip software, and Baidu shuts its general agent platform to focus on digital humans.

**Daily Framing:** This was a "rules reach down into design and hardware" day in the AI/tech cycle—regulators began directly reshaping product features and chip functionality, while capital enthusiasm for models, memory and robotics showed no sign of cooling.

---

*This digest is compiled from real-time search results and is for reference only.*
