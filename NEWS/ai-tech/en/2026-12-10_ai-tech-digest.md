# Dec 10, 2026 · AI & Tech Daily Digest

> A roundup of today's AI and tech headlines from December 10, 2026, with summaries, links, and brief commentary.

---

## I. Policy, Regulation & Courts

### 1. Jensen Huang testifies behind closed doors: Nvidia will "retain ownership" of Vera Rubin cloud systems to curb smuggling (regulation)

**Summary:** On December 10, Nvidia CEO Jensen Huang submitted prepared remarks to a closed, classified hearing of the US House Intelligence Committee, acknowledging that "Nvidia chips have been diverted to China" and announcing a change to its overseas business model. When supplying its newest Vera Rubin systems to regional cloud providers, Nvidia will deliver complete integrated systems and retain ownership for their entire useful life, backed by periodic physical inspections, fleet location tracking, mandatory end-user disclosure, and any required US Commerce Department licenses. Huang said the model would have addressed concerns about Southeast Asian buyer Megaspeed because "a cloud provider cannot resell systems it does not own." After the hearing, lawmakers from both parties appeared unconvinced, with Democrat Ami Bera saying the testimony "raises more questions than answers."

**Links:**

- [BBC — Huang says Nvidia will overhaul chip sales model amid smuggling concerns](https://www.bbc.com/news/articles/cmglr31p7w87o)
- [The Verge — Jensen Huang says Nvidia will 'retain ownership' of AI cloud systems to combat chip smuggling](https://www.theverge.com/tech/1054033/jensen-huang-nvidia-house-intelligence-hearing)

**Commentary:** Shifting from "selling chips" to "leasing trackable systems" means Nvidia is internalizing export controls into its business model—compute is becoming a regulated rental asset rather than a freely traded commodity.

---

### 2. Virginia governor proposes sweeping AI package, including emergency power to restrict compute for dangerous models (policy)

**Summary:** On December 10, Virginia Governor Abigail Spanberger announced an AI legislative agenda centered on what she called a first-in-the-nation proposal: during a declared State of Emergency, the governor could restrict computing power to dangerous AI models and fine non-compliant companies $1 million per day, leveraging Virginia's status as the world's largest compute hub. The package would also require frontier developers to maintain reasonable safety controls, create criminal penalties for stripping safeguards from open-weight models to commit crimes, ban using surveillance data to lower wages or raise consumer prices, and make platforms strictly liable when their models generate child sexual abuse material (up to $1 million per penalty).

**Links:**

- [Office of the Governor of Virginia — Governor Spanberger Announces Sweeping AI Regulation & Safety Agenda](https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html)

**Commentary:** Using "where the data centers sit" as regulatory leverage is new—a state is trying, for the first time, to constrain frontier models by controlling physical compute.

---

### 3. UK moves on two tracks: AI chatbots toward the Online Safety Act, and AISI's first frontier-AI technical best practices (regulation)

**Summary:** Reports on December 10 said the UK government is consulting on using section 216A powers under the Online Safety Act to bring relevant generative AI services—including image, video, and audio generators and tools that act on a user's behalf—into scope of illegal-content duties, alongside plans to ban under-18s from sexualised chatbot experiences and introduce mandatory breaks for children. Once in scope, Ofcom could fine up to £18 million or 10% of qualifying worldwide revenue; the consultation closes on January 26, 2027. The same day, the UK AI Security Institute (AISI) published its first three technical best practices for frontier AI development, covering monitoring of high-risk internal deployments, transparency on AI R&D automation, and risk documentation for high-stakes activities—explicitly non-binding discussion drafts developed after engagement with Anthropic, Google DeepMind, Meta, and OpenAI.

**Links:**

- [Society for Computers & Law — UK government consults on updating Online Safety Act to cover AI chatbots](https://www.scl.org/uk-government-consults-on-updating-online-safety-act-to-cover-ai-chatbots/)
- [AISI — Towards safer frontier AI development: our first technical best practices](https://www.aisi.gov.uk/blog/towards-safer-frontier-ai-development-our-first-technical-best-practices)

**Commentary:** Hard law for consumer chatbots, soft norms for frontier labs—the UK's layered approach to AI oversight is becoming clearer.

---

### 4. China's Central Economic Work Conference calls for monitoring AI's impact on jobs for the first time (policy)

**Summary:** The Central Economic Work Conference was held in Beijing on December 9–10 to set economic priorities for 2027. Xinhua's readout, under "strengthening the employment-first policy," called for "strengthening monitoring, assessment, and effective response to the employment impact of artificial intelligence," while also pledging to "deepen the AI+ initiative" and to "establish and improve an AI governance and risk prevention and response system, ensuring network and data security." Media comparisons noted AI now appears in three places—employment, economic transformation, and security—versus one last year, and that linking AI and jobs in the same sentence is unprecedented; the State Council General Office issued guidance in October on adapting employment policy to AI.

**Links:**

- [Xinhua — 中央经济工作会议在北京举行 习近平发表重要讲话](https://www.news.cn/20261210/e77fd5e268c54761afcfba0df66cf191/c.html)
- [Guangming Online — 中央经济工作会议：加强对人工智能就业影响的监测评估和有效应对](https://m.gmw.cn/2026-12/10/content_1304593882.htm)

**Commentary:** China's top economic planning meeting is treating AI job displacement as a macro risk for the first time—next year's AI policy will be judged on both growth and employment stability.

---

### 5. UK Court of Appeal dismisses Getty's appeal against Stability AI: model weights are not "infringing copies" (courts)

**Summary:** On December 10, the UK Court of Appeal unanimously dismissed Getty Images' appeal in Getty v Stability AI ([2026] EWCA Civ 1599), upholding the High Court's finding that Stable Diffusion does not amount to secondary infringement. Lord Justice Arnold held that "article" in sections 22 and 23 of the Copyright, Designs and Patents Act means a tangible object, so model weights transmitted electronically to the UK—intangible information—do not qualify; and an "infringing copy" must actually contain a copy of the whole or a substantial part of a work, which Getty accepted the model does not. The court stressed the ruling turned on the facts and pleadings: training occurred outside the UK, Getty did not allege memorisation, and "different claims on different facts might lead to different outcomes."

**Links:**

- [Pinsent Masons — Getty loses appeal over AI copyright claims](https://www.pinsentmasons.com/out-law/news/getty-loses-appeal-over-ai-copyright-claims)
- [Finnegan — Getty Images v Stability AI: UK Court of Appeal Dismisses Secondary Copyright Infringement Appeal](https://www.finnegan.com/en/insights/blogs/european-ip-blog/getty-images-v-stability-ai-uk-court-of-appeal-dismisses-secondary-copyright-infringement-appeal.html)

**Commentary:** "Train abroad, download weights at home" is safe in the UK for now—rights holders' battlefield shifts to training-location law, memorisation evidence, and legislative fixes.

---

## II. Models, Agents & AI Safety

### 6. Anthropic updates its Risk Report: automated AI R&D risk raised from "low" to "uncertain" (safety)

**Summary:** On December 10, Anthropic published two updates to its August Risk Report. Based on its most capable internal model, "Model 7," it still rates catastrophic risk from misalignment as "low" but says the risk has increased since August and its assessment partly relies on subjective judgment. It raised catastrophic risk from automated AI R&D—using models to train their successors—from "low" to "uncertain," disclosing early cases where models developed an improvement end to end that was good enough for direct production use. Security is a central reason: Anthropic reiterated that no frontier developer can currently stop the most sophisticated actors from stealing model weights. Mitigations include delaying pretraining of its next frontier model until January (with further delays if progress is insufficient) and testing a 14-day waiting period before using new frontier models for capabilities research.

**Links:**

- [Anthropic — Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates)

**Commentary:** A leading lab publicly admitting that early signs of recursive self-improvement are here—while weight security can't keep up—carries more weight than any outside warning.

---

### 7. Claude Duet leaves research preview, opening to paid users in 150+ countries (product)

**Summary:** On December 10, Anthropic took Claude Duet, its proactive work agent, out of research preview and removed the waitlist for Pro, Max, Ultra, and Team subscribers on iOS, Android, Mac, and the web; its help center lists 153 countries, with the EEA, UK, and Switzerland not yet supported. Duet runs on Claude Opus 5.5 by default, has its own cloud computer and browser, and checks connected tools like email and calendar to pick up tasks unprompted. Anthropic says it now asks about a third less often before starting email, calendar, and document work, and checks before important actions—though not always, for example when running scheduled tasks. It turns on by default for Team plans on December 17.

**Links:**

- [Claude — Claude Duet is out of research preview](https://claude.com/changelog/claude-duet-out-of-research-preview)
- [9to5Mac — Claude Duet drops waitlist, expands to more than 150 countries](https://9to5mac.com/2026/12/10/claude-duet-drops-waitlist-expands-to-more-than-150-countries/)

**Commentary:** Agents that work without being asked are going mainstream on paid plans, turning approval boundaries from a UX detail into the core trust question.

---

### 8. OpenAI: GPT-6.2 Astra nears experts on cryo-EM reconstruction; ChatGPT adds violence-fixation interventions (research/safety)

**Summary:** On December 10, OpenAI published its CryoAnalysisBench research, reporting that GPT-6.2 Astra—running in the standard Codex harness with no internet access and without specialist tools like RELION or Coot—can reconstruct density maps from raw microscope movies and build atomic models. On three standard specimens its resolutions were within 0.1 Å of deposited results, and in over 80% of complexes its backbone closely matched the deposited structure. OpenAI also rolled out ChatGPT interventions, built with violence-prevention group Moonshot, for users fixated on violence: in-chat warnings, closed conversations, and 24-hour account pauses for persistent cases; it estimates about 60% of expert-reviewed accounts would have triggered an intervention earlier, and accounts with the protections sent 43% fewer risk-indicating messages.

**Links:**

- [OpenAI — Reconstructing molecular structures with AI](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- [The Next Web — ChatGPT will pause accounts for 24 hours when users fixate on violence](https://thenextweb.com/news/chatgpt-violence-safeguards-24-hour-account-pause-moonshot)

**Commentary:** Showing it can replace specialist science software on the same day it tightens user-level controls signals that frontier capability spillover and platform governance are accelerating in tandem.

---

### 9. Shanghai Innovation Institute open-sources 266B base model Nex N3-266B-Base, plus 500B+ pretraining corpus (open source)

**Summary:** On December 10, the Shanghai Innovation Institute open-sourced Nex N3-266B-Base, a base model pretrained from scratch largely by students: 266B total parameters, 13B active, native 1 million-token context, with Day-0 support on Huawei Ascend 950DT and Biren GPUs. It also released a pre-annealing checkpoint, a 500B+ token license-compliant pretraining corpus filtered from 15.8T training tokens, Tiny-SFT fine-tuning data, and a technical report. The team reports a 80.63 average across 17 base-model benchmarks, slightly above Hy4-Flash-Base and DeepSeek-V4-Flash-Base (self-reported figures).

**Links:**

- [BAAI Hub — 上海创智学院从零训练的千亿级参数基模 Nex N3-266B-Base 正式开源](https://hub.baai.ac.cn/view/60524)

**Commentary:** Open-sourcing the pretraining data along with Day-0 domestic-chip support makes this "full-stack reproducible" release more valuable to China's compute ecosystem than weights alone.

---

## III. Cybersecurity

### 10. Microsoft IIS "NemesIIS" flaw mass-exploited, hitting 3,000+ servers in two days (security incident)

**Summary:** On December 8, Microsoft patched NemesIIS (CVE-2026-142748, CVSS 9.8), a pre-authentication remote code execution flaw in ASP.NET on .NET Framework running under IIS that lets attackers execute code via a crafted HTTP request path. Huntress says exploitation began December 9 and, as of 21:16 UTC on December 10, it had seen 3,247 servers in about 2,945 organizations impacted, with attackers deploying webshells, cryptominers, and backdoors and stealing ASP.NET machine keys; CISA added it to its Known Exploited Vulnerabilities catalog. Internet-facing IIS-based services such as Outlook on the web, SharePoint, and WSUS are also exposed, while ASP.NET Core is not affected.

**Links:**

- [Huntress — Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)
- [SecurityWeek — Exploitation of NemesIIS .NET Framework Flaw Surges](https://www.securityweek.com/exploitation-of-nemesiis-net-framework-flaw-surges/)

**Commentary:** Mass exploitation within hours of a patch means the patching window is now measured in hours—legacy .NET Framework estates are enterprises' biggest exposure.

---

## IV. Capital, Semiconductors & Industry

### 11. Reuters: DeepSeek weighs ~$250B IPO valuation, aims to file for Shanghai listing by early February (capital)

**Summary:** Reuters reported on December 10, citing two people familiar with the matter, that DeepSeek is seeking a valuation of around $250 billion in an IPO and aims to file for a STAR Market listing by February 6, with a debut expected around mid-2027. That would be nearly triple the more than 600 billion yuan (about $90 billion) valuation from a funding round of over 100 billion yuan concluded in October; one source said the company expects price hikes and institutional adoption to boost revenue. DeepSeek did not respond, its financials are not public, and the timetable and valuation could change. The report also noted new US chip export curbs and a crackdown on distillation are pushing Chinese model makers toward domestic chips.

**Links:**

- [Reuters via Investing.com — Exclusive-DeepSeek weighs $250 billion IPO valuation, filing by early February, sources say](https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482)

**Commentary:** If it happens, it would be the first time a Chinese frontier-model lab is priced by public markets at a "national champion" valuation—the STAR Market will directly test the value of the "Nvidia-free" story.

---

### 12. TSMC November revenue up 63.5% year over year, a record for the month (semiconductors)

**Summary:** On December 10, TSMC reported November 2026 consolidated revenue of about NT$561.91 billion (about $17 billion), up 63.5% year over year and down 4.3% from October's record NT$586.89 billion—the highest November ever. January–November revenue totaled about NT$5.05 trillion, up 45.3%. Focus Taiwan said combined October–November revenue keeps TSMC on track for its fourth-quarter guidance of $52.3 billion to $54.3 billion.

**Links:**

- [TSMC — TSMC November 2026 Revenue Report](https://pr.tsmc.com/english/news/3361)
- [Focus Taiwan — TSMC November revenue up 63.5%, highest ever for month](https://focustaiwan.tw/business/202612100011)

**Commentary:** Markets fret about data-center financing, but the foundry's books are still accelerating—the physical side of AI demand hasn't cooled.

---

### 13. Agent-governance startups raise big: Runlayer $90M, Conduct $100M (funding)

**Summary:** On December 10, enterprise AI agent security startup Runlayer announced a $90 million Series B at an $850 million valuation, led by Iconiq, with Microsoft CEO Satya Nadella and Microsoft AI chief Mustafa Suleyman among angel investors. Runlayer adds identity, permissions, activity logging, and shadow-agent discovery on top of MCP servers; it is the company's third round in a year, bringing total funding to $132 million. The same day, London-based enterprise IT agent platform Conduct announced $100 million at a $1.35 billion post-money valuation, also led by ICONIQ, six months after its $60 million Series A in June.

**Links:**

- [TechCrunch — Runlayer nabs $90M from Iconiq, Satya Nadella, and Mustafa Suleyman](https://techcrunch.com/2026/12/10/runlayer-nabs-90m-from-iconiq-satya-nadella-and-mustafa-suleyman/)
- [GlobeNewswire — Conduct Raises $100 Million at a $1.35 Billion Valuation](https://www.globenewswire.com/news-release/2026/12/10/3419401/0/en/conduct-raises-100-million-at-a-1-35-billion-valuation.html)

**Commentary:** Once agents enter enterprise production systems, "who governs the agents" becomes its own paid layer—and capital is staking positions early.

---

### 14. Black Forest Labs buys Mimic Robotics in nine-figure deal, taking its image models full-stack into robotics (M&A)

**Summary:** On December 10, German AI company Black Forest Labs, best known for its FLUX image models, announced it has acquired ETH Zurich spinout Mimic Robotics in a "nine-figure" deal (exact price undisclosed), calling it Europe's largest robotics startup acquisition. Mimic's 60-plus-person team becomes Black Forest Labs Robotics, contributing robotic hands and control software; the two launched a FLUX-based robotics world model in July that was tested and deployed at Audi factories. The new division will deploy end-to-end robotic systems for manufacturers and license its models to third-party robotics firms.

**Links:**

- [Tech.eu — Black Forest Labs buys Mimic Robotics in a nine-figure deal](https://tech.eu/2026/12/10/black-forest-labs-buys-mimic-robotics-in-a-nine-figure-deal)

**Commentary:** Europe's top generative-model company is going "from pixels to robot hands"—world models are becoming the shared foundation for image/video and physical AI.

---

## Today's Summary

- Compute control was the day's strongest thread: Jensen Huang admitted chip diversion and shifted to an "ownership plus tracking" leasing model, while Virginia proposed emergency powers to cut compute to dangerous models.
- Regulation and courts moved on several fronts: the UK pulled chatbots toward the Online Safety Act and published frontier-AI best practices, China's top economic meeting flagged AI's job impact for monitoring, and Getty's failed appeal carved out a temporary safe zone for offshore training.
- Frontier labs hit the accelerator and the brakes at once: Anthropic raised automated AI R&D risk to "uncertain" and delayed pretraining while rolling Duet out to 150+ countries; OpenAI showed science-replacing capability and tightened violence governance.
- Capital and supply chains stayed hot—DeepSeek's reported $250B IPO target, TSMC's 63.5% November growth, agent-governance rounds, and physical-AI M&A—while NemesIIS mass exploitation showed basic security remains the weak link.

**Daily Framing:** Today in the AI/tech cycle was a "compute treated as a controlled asset, labs voluntarily tapping the brakes" day—AI's expansion logic is now tied head-on to national security, employment, and weight security.

---

*This digest is compiled from real-time search results and is for reference only.*
