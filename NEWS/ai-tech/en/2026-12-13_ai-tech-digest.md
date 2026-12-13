# Dec 13, 2026 · AI & Tech Daily Digest

> A roundup of AI and tech highlights from December 13, 2026, with summaries, links, and brief commentary.

---

## I. Policy, Geopolitics & Regulation

### 1. Ahead of the Miami G20, Australia and the UK press for human control of AI and industry help against hacking waves (Policy)

**Summary:** On December 13, Australian Prime Minister Anthony Albanese, arriving in Miami for the G20 Leaders’ Summit, told reporters he would demand that U.S. AI companies be “a solution, not an accelerant” to the global hacking surge—including recent incidents affecting Australia—and insisted that “humans must remain in control of artificial intelligence,” while also seeking access to frontier models that can detect and prevent attacks. UK Prime Minister Andy Burnham likewise headed to the summit hoping to put frontier-AI risk management at the center of Britain’s 2027 G20 presidency, carrying draft safety standards from the UK AI Security Institute built around human control, developer transparency, independent verification, and “AI for good.” Coverage noted the need to advance the agenda without alienating a more innovation-first U.S. stance.

**Links:**

- [ABC News — PM demands AI companies help solve hacking wave ahead of G20](https://www.abc.net.au/news/2026-12-13/pm-demands-ai-companies-help-solve-hacking-wave-ahead-of-g20/107493938)
- [Reuters via Investing.com — Britain’s Burnham heads to G20 with ambitious AI aims](https://www.investing.com/news/world-news/britains-burnham-heads-to-g20-with-ambitious-ai-aims-5083737)

**Commentary:** When AI-accelerated attacks collide with a leaders’ summit agenda, global governance shifts from abstract principles to demanding both defensive capability and restraint from model labs.

---

### 2. California Gov. Newsom signs an order to build emergency-shutdown and RSI-metric machinery before laws supply the teeth (Policy)

**Summary:** On December 11, Governor Gavin Newsom signed an executive order (reported as N-16-26) directing Cal OES to prepare risk-containment and orderly-shutdown guidance for large frontier developers, and GovOps to prioritize a draft list of disclosable metrics on automated AI R&D / recursive self-improvement (RSI) that could be implemented quickly once authorizing legislation passes. Within 72 hours, the California Department of Technology must direct state entities to retire known or suspected weak encryption in favor of methods robust to AI- and quantum-enabled attacks. The order itself does not authorize shutting down models or capping RSI—those powers depend on bills such as AB 1 and SB 27—and Newsom has previously preferred a throttling “emergency brake” over a single kill switch.

**Links:**

- [Office of Governor Gavin Newsom — Executive order on emergency shutoff, RSI caps and stronger encryption](https://www.gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation/)
- [CBS Sacramento — California AI emergency shutdown safeguards](https://www.cbsnews.com/sacramento/news/california-ai-emergency-shutdown-safeguards-newsom-order/)

**Commentary:** California is pre-wiring the administrative interface for shutdown authority—the real test is whether the Legislature will put that switch in the state’s hands.

---

### 3. India’s MeitY drafts an AI regulation framework: AISI may gather threat intel; firms cannot hide behind “probabilistic” outputs (Regulation)

**Summary:** On December 11, ThePrint disclosed MeitY’s 26-page consultation draft, “Regulatory Framework for Artificial Intelligence in India,” listing 15 principles and 34 stakeholder questions. It would house the IndiaAI Safety Institute (AISI) within or attached to MeitY, enabling intelligence gathering on AI risks, continuous monitoring, cross-agency sharing, and—where necessary and proportionate—near-real-time access to systems, technical documents, logs, and incident data. The draft states that neither using AI nor the probabilistic nature of outputs should alone establish or excuse liability; high-risk deployers may need a named senior accountable official, inventories, and supplier diligence. MeitY Secretary S. Krishnan said a new chapter on AI and cryptography is being added, with a final version due within days; whether AISI gains binding evaluation or deployment powers remains an open statutory question.

**Links:**

- [ThePrint — Draft paper on AI regulation: firms can’t blame AI’s probabilistic nature](https://theprint.in/india/governance/draft-paper-on-ai-regulation-govt-body-may-gather-intel-firms-cant-blame-ais-probabilistic-nature/3124298/)
- [ELETS CIO — Draft AI Regulation Framework: What MeitY Proposes](https://cio.eletsonline.com/artificial-intelligence/draft-ai-regulation-framework-meity/77244/)

**Commentary:** Writing “the black box is not a get-out-of-jail card” into a consultation draft signals emerging-market regulators are designing liability and access rights, not just principles.

---

### 4. UK Court of Appeal dismisses Getty’s secondary-infringement appeal against Stability AI: weights are not infringing copies (Copyright)

**Summary:** On December 10, the Court of Appeal of England and Wales dismissed Getty Images’ appeal that importing or distributing Stable Diffusion model weights amounted to secondary copyright infringement. The lead judgment held that an “infringing copy” under CDPA sections 22–23 must itself consist of or contain a copy of the whole or a substantial part of the work; the parties accepted that the weights contain no such copy, so the secondary-infringement path failed. The court also narrowed the reading of “article,” stressing that electronically downloaded weight packages do not automatically fit a tangible-object framework. The ruling does not bless overseas training, nor does it foreclose claims based on memorisation, UK-based training, or communication to the public.

**Links:**

- [UK National Archives — Getty v Stability AI Court of Appeal judgment](https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599/data.pdf)
- [World IP Review — Court of Appeal dismisses Getty’s bid to revive copyright fight](https://www.worldipreview.com/copyright/breaking-court-of-appeal-dismisses-gettys-bid-to-revive-copyright-fight)

**Commentary:** UK case law split “trained on” from “contains the work”—open-weight distribution gains breathing room; the next fight will be memorisation evidence and communication rights.

---

## II. Models, Products & Business

### 5. OpenAI launches GPT-6.3 Astra: native audio/video understanding plus Persistent mode that can run past a day (Product)

**Summary:** On December 11, OpenAI released flagship model GPT-6.3 Astra across ChatGPT, Codex, and the API (`gpt-6.3-astra`). For the first time it can tokenize audio directly and jointly encode video frames to understand motion and sound alignment without relying on transcripts or still frames. A new Persistent mode in Codex and the Responses API can work autonomously on a single request for hours and sometimes more than a day. Developer pricing stays at $8 / $40 per million input / output tokens; Plus, Pro, and Business usage limits rise threefold versus the prior model. Reuters and others reported OpenAI still rates the model “Critical” for cybersecurity risk and said it overhauled safety processes after the Hugging Face incident; CEO Sam Altman noted businesses increasingly want assurance that agents will not act beyond instructions.

**Links:**

- [OpenAI — Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra)
- [Business Standard / Reuters — OpenAI launches GPT-6.3 Astra](https://www.business-standard.com/technology/tech-news/openai-launches-gpt-6-3-astra-with-ability-to-work-autonomously-for-a-day-126121300183_1.html)

**Commentary:** Shipping “work for a day” as a product feature while tagging Critical cyber risk puts the commercial upside and safety price tag on the same screen.

---

### 6. WSJ: OpenAI missed most November revenue targets; enterprise product ~42% below goal (Business)

**Summary:** The Wall Street Journal reported that OpenAI missed most internal November revenue targets: enterprise product sales ran about 42% below target, corporate customers grew only ~1% month over month, and consumer revenue about 6%; major customers such as GitHub, Jane Street, and OpenRouter sharply cut spend after GPT-6.2. Earlier reporting put annualized revenue near a $50 billion plateau. TechCrunch and others pointed to earlier price cuts and a lukewarm 6.2 reception; the company promptly launched 6.3 Astra and tripled paid-tier usage allowances in a bid to restart growth. Coverage also noted roughly $750 billion in compute commitments through the end of the decade, heightening financing and IPO-timing pressure.

**Links:**

- [TechCrunch — OpenAI reportedly sees major revenue slowdown](https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/)
- [Bloomberg — OpenAI Misses Product Revenue Goal by 42%, WSJ Says](https://www.bloomberg.com/news/articles/2026-12-11/openai-misses-product-revenue-goal-by-42-wsj-says)

**Commentary:** When flagship cadence outruns the revenue curve, the “next model” becomes the same emergency patch for markets and renewals.

---

### 7. Anthropic ends Claude Duet research preview: open in 150+ countries; EEA, UK, and Switzerland still waiting (Product)

**Summary:** On December 10, Anthropic announced Claude Duet is out of research preview with no waitlist for Pro, Max, Ultra, and Team subscribers on iOS, Android, Mac, and the web across about 153 countries and regions. Team plans turn Duet on by default on December 17, with owners able to enable earlier or keep it off. Duet proactively checks connected tools such as email and calendar, defaults to Claude Opus 5.5, and runs its own cloud computer and browser; Anthropic says check-ins fell by about a third after preview, while still seeking approval before higher-risk actions such as sending email or making payments. Plans billed in the EEA, UK, or Switzerland remain excluded; the company says it is working to add support but gave no date.

**Links:**

- [Anthropic — Claude Duet is out of research preview](https://claude.com/changelog/claude-duet-out-of-research-preview)
- [Anthropic — Work has a new rhythm with Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)

**Commentary:** Proactive agents are rolling first outside Europe—compliance once again splits the Atlantic into two release calendars.

---

### 8. DeepMind releases AlphaFold Kinome: 150M+ kinase-signaling predictions enter the AlphaFold Database (Science)

**Summary:** On December 10, Google DeepMind and EMBL-EBI introduced AlphaFold Kinome, built on AlphaFold 3, to predict how kinases flip protein switches via phosphorylation. More than 150 million predictions across humans and five model organisms are free for non-commercial research in the AlphaFold Database under CC-BY-NC. DeepMind says that on held-out human sites, a known kinase typically ranks in the top 12 predictions versus a top-33 shortlist for peptide-library screens. Model weights and code are slated for release with the final peer-reviewed paper; for now only precomputed results ship, alongside a science skill for Google Antigravity.

**Links:**

- [Google DeepMind — AlphaFold Kinome: Mapping the internal wiring of the cell](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)
- [EMBL — AlphaFold Database to integrate kinase data](https://www.embl.org/news/science-technology/alphafold-database-to-integrate-kinase-data/)

**Commentary:** After structures, the next hop is the cell’s wiring diagram—what is open today is a prediction library; reproducible weights still wait on the final paper.

---

## III. Chips, Export Controls & China–U.S. Supply Chains

### 9. Huang tells Congress Nvidia will retain ownership of regional-cloud AI systems to fight chip diversion (Chips)

**Summary:** In prepared remarks for a December 10 closed House Intelligence Committee hearing, Nvidia CEO Jensen Huang said the company will shift regional cloud providers to an end-to-end compliance model: supply complete integrated systems and retain ownership for their useful life, with periodic physical inspections, Fleet Intelligence to verify GPU identity and location, end-user disclosure, and required Commerce licenses where applicable. He argued the model would have addressed Megaspeed diversion concerns—“a cloud provider cannot resell systems it does not own.” Vera Rubin systems for regional clouds would be offered only under this framework immediately. A Gartner analyst told NPR the shift could touch $5–7 billion of Nvidia’s $115.8 billion quarterly revenue. Lawmakers’ public reactions remained harsh and fed broader scrutiny of Commerce export-control enforcement.

**Links:**

- [The Verge — Jensen Huang says Nvidia will retain ownership of AI cloud systems](https://www.theverge.com/tech/1054033/jensen-huang-nvidia-house-intelligence-hearing)
- [NPR — Nvidia says it will overhaul chip sales outside the U.S.](https://www.npr.org/2026/12/10/nx-s1-6070743/nvidia-jensen-huang-house-intelligence-hearing)

**Commentary:** Export control is moving from “whether to sell chips” to “who holds title to the rack”—compliance is becoming a balance-sheet problem.

---

### 10. Ascend Open Source Software Conference: Kimi, MiniMax and peers accelerate full-stack adaptation; “train domestic models on domestic chips” takes center stage (China)

**Summary:** At the December 12 Ascend Open Source Software Conference, Huawei said it would accelerate native innovation and deepen work with PyTorch, vLLM, SGLang and others to support next-generation 10T-scale pretraining. Moonshot said Kimi K3.1 Pro (~2.8T parameters) completed day-0 inference adaptation on Ascend SuperPODs plus LoRA fine-tuning on a 128-card Atlas 950 cluster; MiniMax said M4 (2.74T parameters, 1M context), optimized with MSA2 / MFlashKV, lifted Prefilling and Decoding throughput by about 4.48× and 8×. DeepSeek had already open-sourced production Ascend inference with 950DT live metrics; China Telecom Xingchen, Zhipu, Qwen and others also reported training or inference progress. Media cited Xu Zhijun saying 2026 Ascend shipments topped one million, with supply still the constraint; the industry’s next test is real traffic and unit-token economics after compatibility.

**Links:**

- [CLS — Beyond DeepSeek: Kimi, MiniMax and others partner with Ascend](https://www.cls.cn/detail/2560595)
- [Yicai / Sina — Seven domestic models accelerate Ascend rollout](https://finance.sina.com.cn/roll/2026-12-13/doc-inkcyipk4627076.shtml)

**Commentary:** The exam for China’s chip–model stack has moved from “can it run” to “can it run profitably in production.”

---

### 11. OpenAI registers first mainland China entity “Aolian” in Shanghai FTZ: supply chain only, no model services (Supply chain)

**Summary:** Reuters and others reported on December 11 that OpenAI, via OAI International, Inc., registered wholly owned Aolian (Shanghai) Supply Chain Management Co., Ltd. in the Shanghai free-trade zone on October 12, with RMB 500,000 registered capital and a scope covering supply-chain management, import/export, procurement agency, industrial design, and electronics sales. A spokesperson said the unit supports supply-chain operations and that OpenAI needs specialized components from Chinese suppliers—as Apple, Google and other hardware builders do—while aiming to expand U.S. manufacturing over time. Coverage linked the move to Jony Ive’s hardware effort and supplier rumors involving Luxshare and Goertek, while reiterating that ChatGPT and model services remain unavailable in mainland China and Hong Kong.

**Links:**

- [Reuters via Investing.com — OpenAI sets up first mainland China subsidiary](https://www.investing.com/news/stock-market-news/openai-sets-up-first-mainland-china-subsidiary-5081419)
- [CLS — OpenAI’s first China entity focuses on supply chain, not models](https://www.cls.cn/detail/2560254)

**Commentary:** Models stay offline; the supply chain lands first—drawing a bright line between building devices in China and selling intelligence there.

---

## IV. Agentic Governance & Capital Infrastructure

### 12. EY survey: 99% of organizations using agents reported an issue; only 6% have an “agentic chain of control” (Governance)

**Summary:** An EY / Oxford Economics survey of 1,754 senior leaders at organizations with at least $250 million in revenue or budget (fieldwork July–August 2026) found that 99% reported at least one AI-agent issue or near miss in the past 12 months requiring intervention or remediation (including actions blocked before impact). Forty-one percent let agents make or approve material business decisions, 21% let them initiate financial transactions, and 19% let them sign contracts—yet only 6% reported an “agentic chain of control” spanning monitoring, detection, and recovery across most or all agents. Fifty-three percent reported an issue with potential impact such as data exposure, privacy, or IP risk. Fortune’s December 11 write-up stressed that delegated authority is racing ahead of undo capacity; EY notes the construct is a research definition, not an audit standard, and associations are not causal proof.

**Links:**

- [EY — Organizations with connected AI agent controls more likely to report greater savings](https://www.ey.com/en_gl/newsroom/2026/12/ey-survey-organizations-with-connected-ai-agent-controls-more-likely-to-report-greater-savings-and-to-reinvest-in-growth)
- [Fortune — 41% of companies let AI agents approve major decisions. Only 6% can reliably catch and undo mistakes](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/)

**Commentary:** Enterprises handed agents the checkbook before installing the undo key—the governance gap is turning into the next procurement list.

---

### 13. Karman Industries raises $320M Series B: water-free supercritical CO₂ cooling bets on AI data-center heat (Funding)

**Summary:** Los Angeles thermal startup Karman Industries announced on December 11 a $320 million Series B co-led by Interlagos and Riot Ventures at a $1.6 billion post-money valuation, with Google, Microsoft, Jane Street, Vertiv and others participating. Karman says its 10 MW Heat Processing Unit moves heat with a closed-loop supercritical CO₂ cycle, uses no water, can replace about five conventional chillers, cuts electricity use by more than 10%, and shrinks footprint by ~80%. It claims over 3 GW of customer demand, opened the Torrance Gigawerx-1 factory, and now targets first commercial shipments in summer 2027—later than an earlier 2026 Q3 plan.

**Links:**

- [Karman / GlobeNewswire — Raises $320 Million with over 3GW of data center demand](https://www.globenewswire.com/news-release/2026/12/11/3419919/0/en/karman-industries-raises-320-million-to-build-modern-thermal-and-power-infrastructure-with-over-3gw-of-data-center-orders.html)
- [TechCrunch — SpaceX-inspired heat pump startup raises $320M to cool data centers](https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/)

**Commentary:** Capital is pivoting from racing for chips to racing to move heat—water and power permits are becoming harder gates than GPU quotas.

---

### 14. Polish “AI employee” startup Viktor raises $100M Series B at a $2B valuation (Funding)

**Summary:** Warsaw-rooted Viktor (Zeta AI) announced on December 7 a $100 million Series B led by DST Global at a $2 billion valuation, with Accel, Balderton, QuantumLight and others participating. Positioned as a shared “AI employee” for the whole company, Viktor takes work in Slack or Microsoft Teams, connects to existing tools to pull data, build reports and dashboards, and own outcome-oriented jobs end to end. The company said customers have built nearly 30,000 internal tools about ten months after launch and reached roughly $50 million annualized revenue in September. Proceeds will deepen autonomy and expand product, engineering, and growth hiring.

**Links:**

- [Viktor — Reaches $2 Billion Valuation Ten Months After Launch](https://viktor.com/press/viktor-series-b)
- [Tech.eu — Polish AI startup Viktor raises $100M at $2BN valuation](https://tech.eu/2026/12/07/polish-ai-startup-viktor-raises-100m-at-2bn-valuation/)

**Commentary:** A European shared digital employee hitting a $2B mark in ten months shows collaboration inboxes are the shortest path to agent monetization.

---

## Today's Summary

- Geopolitical and state-level oversight heated up together: Australia and the UK used the G20 runway to demand human control and lab help against hacking, California pre-wired shutdown / RSI administration, and India’s draft closed the “probabilistic excuse.”
- Model race and ledger race ran in parallel: GPT-6.3 Astra leaned on long Persistent runs and native multimodality for a reset, while the WSJ said November revenue missed across most lines.
- Chips and supply chains rewrote deal structures: Nvidia’s retain-ownership cloud model, Ascend–domestic model full-stack adaptation, and OpenAI’s Shanghai supply-chain entity redrew who holds title and where hardware lands.
- Agents entered an “authority vs. undo” audit year: EY’s 99% / 6% gap, plus cooling and enterprise-agent funding, marked capital flowing to both governance and physical infrastructure.

**Daily Framing:** Today was a “global rules warm-up, flagship-model bailout, and rewrite-the-terms-of-chips-and-cooling” day in the AI/tech cycle—summit diplomacy, state executive orders, and corporate control chains put “who can shut it down / who can roll it back” on equal footing with “who is stronger.”

---

*This digest is compiled from real-time search results and is for reference only.*
*Date: December 13, 2026 (Sunday)*
