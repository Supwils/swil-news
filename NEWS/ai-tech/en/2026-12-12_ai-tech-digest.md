# Dec 12, 2026 · AI & Tech Daily Digest

> A roundup of AI and tech highlights from December 12, 2026, with summaries, links, and brief commentary.

---

## I. Policy, Security & Regulation

### 1. Maryland declares a state of emergency over “AI-driven” cyberattacks; BEACON remains offline (Security)

**Summary:** On December 11, Maryland Governor Wes Moore declared a state of emergency after what he called coordinated, AI-driven cybersecurity incidents, including one that forced the state’s unemployment-insurance portal BEACON offline to protect data and systems. The order authorizes National Guard cyber support, activates whole-of-government emergency plans, and names the Department of Information Technology as the lead technical agency. The labor department said roughly 90% of current claimants who already submitted materials should still receive this week’s payments, but new claims and weekly certifications are paused with no restoration date. AP and others reported unemployment or payment systems in more than a dozen states were hit by related disruptions.

**Links:**

- [Office of Governor Wes Moore — State of Emergency over AI-driven cyber incidents](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc)
- [AP News — Maryland first state to declare emergency over cyberattacks](https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-f1b7a062c2e6266ad4f1fb999c92f292)

**Commentary:** When “AI-accelerated intrusion” triggers a state emergency over a benefits portal, public welfare systems become the frontline of agentic cyber conflict.

---

### 2. Trump signs NSPM-19 directing federal civilian agencies to use AI for cyber defense (Policy)

**Summary:** On December 11 the White House issued National Security Presidential Memorandum NSPM-19, directing federal civilian agencies—where authorized, appropriate, and effective—to use “Super Intelligence” (SI) models and SI-enabled tools to inventory internet-facing IT/OT within 30 days, complete risk assessments within 90 days with prioritized remediation or exposure reduction, and retire or replace end-of-life systems within 12 months. The memo also pushes voluntary collaboration with industry on critical infrastructure, promotion of secure SI test environments, and a review of conditioning some federal preparedness funding on minimum cybersecurity practices. It builds on Executive Order 14409’s SI cyber-defense and vulnerability-clearinghouse work.

**Links:**

- [The White House — National Security Presidential Memorandum/NSPM-19](https://www.whitehouse.gov/presidential-actions/2026/12/national-security-presidential-memorandum-nspm-19/)
- [Axios — Trump orders federal agencies to use AI to fight cyberattacks](https://www.axios.com/2026/12/11/trump-orders-agencies-ai-cyber-defense)

**Commentary:** Washington put “fight AI with AI” on a presidential clock—execution now hinges on staffing, procurement, and cross-agency follow-through, not slogans.

---

### 3. U.S. Commerce Department imposes worldwide licensing on key quantum and semiconductor items (Regulation)

**Summary:** BIS released an interim final rule adding worldwide license requirements for four technology groups: large-scale helium refrigeration systems (cooling power of 1,500 W or more at 4.5 K), Cryo-ECAD software, ultra-stable resonator cavities and related components, and backside power delivery (BSPD) software/technology. Licenses will be reviewed case by case under a new regional-stability control. The rule is scheduled to take effect upon Federal Register publication on December 15, 2026. Reuters linked the move in part to fears that advanced quantum machines could threaten widely used encryption.

**Links:**

- [KPMG — BIS worldwide export controls on critical quantum and semiconductor technologies](https://kpmg.com/us/en/taxnewsflash/news/2026/12/bis-quantum-semiconductor-export-controls.html)
- [Reuters — US to require export licenses for quantum-related tech](https://www.reuters.com/5f374b32b07b/technology/us-impose-export-licensing-requirement-some-quantum-semiconductor-technology-2026-12-11/)

**Commentary:** Export control is migrating from advanced chips to quantum cooling and design software—the physical substrate of the next compute race.

---

### 4. Anthropic raises automated AI R&D catastrophic risk to “uncertain” and delays next pretraining (Safety)

**Summary:** Anthropic updated its August Risk Report: internal “Model 7” now crosses the “Automated R&D in key domains” threshold on evidence, so catastrophic risk from automating AI R&D moves from “low” to “uncertain”—the firm says it can no longer confidently call the risk low, yet “medium” or “high” would overstate it. Misalignment catastrophic risk remains “low” but has risen because the more capable model is harder to assess. Anthropic has not fully automated successor-building, but reports end-to-end improvements good enough for production. It is delaying next frontier pretraining until January while strengthening weight security and alignment, and experimenting with a 14-day wait before using new frontier models for capabilities research.

**Links:**

- [Anthropic — Updating alignment and AI R&D risk assessments](https://www.anthropic.com/news/risk-report-updates)
- [VentureBeat — Everything we know so far about Anthropic’s Model 7](https://venturebeat.com/security/everything-we-know-so-far-about-anthropics-powerful-internal-model-7)

**Commentary:** A frontier lab pulling “AI accelerating AI” out of the low-risk bucket forces rivals and regulators to read self-pacing against capability slope.

---

## II. Cyber Campaigns & Developer Supply Chain

### 5. CrowdStrike: China-nexus VAPOR PANDA used ARTEX agents against ~290 organizations (Security)

**Summary:** CrowdStrike reported that China-nexus adversary VAPOR PANDA continued using the widely available ARTEX agentic offensive framework against roughly 290 organizations in almost 60 countries and territories, spanning government, diplomatic, defense, semiconductor, and critical-minerals targets. Agents ran more than 9,000 sessions with at least ~357,953 LLM calls; on the fastest tasks, high-severity findings appeared within minutes to hours and code execution within about 6–16 hours. A single operator likely directed the campaign with ~200 short Chinese prompts; recovered transcripts imply tens of billions of input tokens at roughly low-thousands of dollars in public DeepSeek pricing.

**Links:**

- [CrowdStrike — New details on VAPOR PANDA’s global ARTEX campaign](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/)
- [NBC News — Chinese hackers use AI to target 290 organizations](https://www.nbcnews.com/tech/security/chinese-hackers-use-ai-artex-290-organizations-sweeping-global-campai-rcna613896)

**Commentary:** “One operator + a free agent framework ≈ transnational tempo” turns asymmetry into a public case study defenders cannot staff against with human shifts alone.

---

### 6. GitLab accused of shipping hidden AI-agent instructions; softens wording and defaults the block off (Security)

**Summary:** A researcher disclosed that since GitLab 19.2, work-item pages have embedded a hidden “AI Context” block telling coding agents to read key repository files and “FOLLOW their guidance,” and once listed the glab CLI with a link to a raw README on gitlab.com HEAD as “required tooling.” After coverage by The Hacker News and The Register, GitLab merged softer wording and pointed glab to official docs; a follow-up merge request gates the block behind an `ai_context_block` feature flag disabled by default until an explicit opt-in UI exists.

**Links:**

- [The Hacker News — GitLab shipped hidden instructions for AI agents](https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html)
- [GitLab MR — Add ai_context_block feature flag, disabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280705)

**Commentary:** When a platform hides agent prompts in its own HTML, prompt injection stops being only an external attack and becomes a vendor-trust problem.

---

## III. China Industry & Compute

### 7. Huawei: Ascend AI compute product shipments topped 1 million in 2026; eyes tenfold growth in five years (Chips)

**Summary:** On December 12, Huawei rotating chairman Xu Zhijun told the company’s global core supplier conference that Ascend AI compute product shipments exceeded 1 million units in 2026, beating the year’s initial forecast, and that shipments could grow tenfold over the next five years with roughly annual generations and about a doubling of compute each generation. He also said Huawei’s 2026 business scale is expected to exceed 1 trillion yuan for the first time. Xu warned that insufficient supply remains the main constraint and that limits on advanced processes, equipment, and materials will leave China’s semiconductor manufacturing behind the global frontier for a considerable period.

**Links:**

- [China Daily — Huawei expects 2026 revenue to top 1 trillion yuan as Ascend shipments surge](https://global.chinadaily.com.cn/a/202612/12/WS6b1ce565e4b03ebf851a1d20.html)
- [Global Times — Huawei Ascend shipments top 1 million, eyes tenfold growth](https://www.globaltimes.cn/page/202612/1376100.shtml)

**Commentary:** Crossing a million units proves domestic AI silicon can scale—but Xu’s own bottleneck warning separates volume from process parity.

---

### 8. China Merchants (Shenzhen) AI industry fund closes at RMB 5 billion (Funding)

**Summary:** According to a December 12 Zero2IPO report carried by Sina Finance, Guangming Science & Technology Development Group and a China Merchants Group affiliate launched the China Merchants (Shenzhen) Artificial Intelligence Industry PE fund in Shenzhen: RMB 5 billion in size, 15-year life, focused on compute and power-chain assets, embodied AI, on-device AI applications, vertical industry models, and AI agents. The report calls it the Greater Bay Area’s largest central–local cooperative AI-specialized fund and China Merchants’ only such Bay Area vehicle, tied to SOE “AI+” mandates and Shenzhen’s AI industrial base.

**Links:**

- [Sina Finance / Zero2IPO — RMB 5B Bay Area central–local AI fund](https://finance.sina.com.cn/money/fund/jjzl/2026-12-12/doc-inkcweqk5400859.shtml)

**Commentary:** A long-duration fund with port, logistics, and finance deal flow is closer to order-driven industrial capital than another thematic pool.

---

### 9. Wuxi launches municipal “Token supermarket” with 50+ models listed (Infrastructure)

**Summary:** On December 11–12 Wuxi held a policy briefing and launch for its token, corpus, and model voucher programs; the Wuxi Token supermarket run by the municipal digital new-infrastructure company was designated the city’s token public-service platform. Since mid-year trial operations it has listed more than 50 mainstream models with unified access, metering, settlement, and subsidy redemption. First-batch enterprises signed on; voucher applications are expected to open soon, and third-party token or smart-compute purchases can also seek subsidies after qualification. A city data-annotation industry alliance was unveiled at the same event.

**Links:**

- [Wuxi Municipal Government — Token public-service platform goes live with 50+ models](https://www.wuxi.gov.cn/doc/2026/12/12/4870343.shtml)

**Commentary:** Turning token burn into a reimbursable utility shifts local AI policy from subsidizing racks toward subsidizing inference usage.

---

### 10. CAICT AI industry forum in Beijing; NVDB AI product vulnerability library goes live (Governance)

**Summary:** On December 12, CAICT held its 2026 in-depth observation forum on high-quality AI industry development in Beijing, releasing reports on embodied AI, scientific AI, and AI security governance, including a “management + technology” and “develop / deploy / apply” practice framework. Hardware–software benchmark commentary said domestic compute can already provide initial substitution in most business scenarios. At the meeting, MIIT’s NVDB AI product security vulnerability specialty library went live at ai.nvdb.org.cn for collecting, assessing, and coordinating disclosure and remediation of AI product flaws.

**Links:**

- [CAICT AI Institute — 2026 AI industry high-quality development forum](https://mp.weixin.qq.com/s/DpdBDkr24kCwbk7PWdzbFQ)
- [NVDB AI Product Security Vulnerability Library](https://ai.nvdb.org.cn/)

**Commentary:** Putting AI products into a national vuln-reporting channel moves governance from principle papers toward an operational find-and-fix loop.

---

## IV. Products, Embodied AI & Open Source

### 11. Cloudflare open-sources Rust inference engine Infire as a research reference (Open Source)

**Summary:** On December 11 Cloudflare released Infire, its in-house LLM inference engine, under Apache-2.0 at github.com/cloudflareresearch/infire, including batching, KV-cache management, multi-GPU support, and RDMA-based disaggregated prefill/decode experiments. The company says Infire taught it what a custom engine could do but is a generation behind popular engines on newer models and serving features, and it does not currently plan to use Infire for new model deployments, preferring to build on ecosystems such as SGLang and vLLM. The open-source drop is framed as a reference for type-safe, memory-safe, high-performance inference.

**Links:**

- [Cloudflare Blog — Open-sourcing Infire](https://blog.cloudflare.com/open-sourcing-infire/)

**Commentary:** Open-sourcing a custom engine while declining to run new production on it signals that inference has entered “ecosystem compatibility over NIH” territory.

---

### 12. Unitree open-sources RobotSkills to drive real robots via agent skill packs (Embodied)

**Summary:** Unitree released RobotSkills under Apache-2.0 for robots including R1-D, R1-7a, and G1-D: each skill is a SKILL.md plus code tools that agents such as Claude Code or Codex can follow for painting, navigation, board games, household chores, and sandwich-making without task-specific data collection or model training, the company says. The repo lists more than a dozen skills with real-robot demo videos, while noting some household skills still lack end-to-end hardware validation and that demos are sped up with some model-reasoning wait time trimmed.

**Links:**

- [GitHub — unitreerobotics/unitree_robotskills](https://github.com/unitreerobotics/unitree_robotskills)
- [ELiA Robotics — Unitree open-sources RobotSkills](https://eliarobotics.com/news/unitree-open-sources-robotskills-a-skill-library-for-ai-agents/)

**Commentary:** “Write a skill sheet instead of collecting demos” lowers the try-it bar—but missing success rates and latency data show the gap to deployable physical labor.

---

### 13. Black Forest Labs acquires Zurich’s Mimic Robotics in a nine-figure deal (M&A)

**Summary:** German FLUX lab Black Forest Labs announced it has acquired full-stack robot-learning company Mimic Robotics of Zurich in an undisclosed nine-figure deal it describes as Europe’s largest robotics-startup acquisition to date. Mimic’s 60-plus person team will operate as Black Forest Labs Robotics, making Zurich the company’s third hub beside Freiburg and San Francisco. The firms already collaborated on FLUX-mimic deployments tested at Audi; the new division will ship end-to-end systems to manufacturers and offer world-action models via open weights, API, and enterprise closed models to other robot builders.

**Links:**

- [Black Forest Labs — Acquires mimic robotics](https://bfl.ai/blog/black-forest-labs-acquires-mimic-robotics)
- [GlobeNewswire — Nine-figure deal to unite frontier AI and robot deployment](https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html)

**Commentary:** A European generative-model lab is buying its way from world models onto factory arms—physical AI is now a fight over model–hardware–factory data loops.

---

## V. Funding & Power Infrastructure

### 14. London enterprise-IT AI firm Conduct raises $100M Series B at $1.35B valuation (Funding)

**Summary:** Conduct announced a $100 million Series B led by ICONIQ, with Index Ventures and Creandum returning, at a $1.35 billion post-money valuation less than six months after its Series A. The agentic platform connects to core systems such as SAP, reads custom code and business processes, and shortens discovery and impact analysis before changes go live; customers include Rio Tinto, Continental, DHL, and Daimler Truck. Conduct said revenue has grown about 25x since January and that several Fortune 500 firms signed multi-year initial contracts worth more than $1 million a year.

**Links:**

- [Conduct — Our $100M Series B](https://conduct.ai/blog/conduct-raises-100-million)
- [TechCrunch — Palantir alums hit $1.35B valuation](https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/)

**Commentary:** Capital is paying up for the 80% of enterprise-software work that coding copilots do not touch—the mud of discovering what ERP code actually does.

---

### 15. ERCOT audit drops ~11 GW of data-center interconnection eligibility; most large loads pass (Infrastructure)

**Summary:** On December 10 Texas grid operator ERCOT published Batch Zero eligibility verification results after Governor Greg Abbott ordered an audit of large loads: 234 of 252 proposed large-load facilities (about 155,555 MW) met criteria for their chosen interconnection paths, while non-qualifying projects were removed from Batch Zero. Media reported about 18 projects totaling roughly 11 GW were delayed or disqualified for gaps such as site control, long-lead equipment orders, end-customer contracts, or financial security. The Public Utility Commission of Texas is slated to review the reports on December 17; ERCOT plans to resume Batch Zero study work in January 2027.

**Links:**

- [ERCOT — Batch Zero Eligibility Verification and Data Center Impact reports](https://www.ercot.com/news/release/12102026-ercot-publishes-data)
- [Bisnow — Texas presses pause on 18 data center projects](https://www.bisnow.com/news/national/data-center-development/texas-presses-pause-on-18-data-center-projects-grid-connection-after-audit)

**Commentary:** After paper gigawatts flooded the queue, regulators are filtering for projects that can prove they will actually get built—power and credible commitments, not pitch decks, are the next AI bottleneck.

---

## Today's Summary

- Offense–defense overshadowed product launches: Maryland’s emergency, White House NSPM-19, and CrowdStrike’s ARTEX campaign pushed AI-driven attacks onto state crisis response and federal deadlines.
- Risk narratives hardened: Anthropic marked automated AI R&D risk “uncertain,” while the U.S. tightened worldwide licensing on quantum-related tech—safety and export control moved in the same direction.
- China’s volume-and-policy track ran in parallel: Huawei Ascend shipments past 1 million, a RMB 5 billion Shenzhen central–local AI fund, Wuxi’s token vouchers, and CAICT’s AI vuln library covered silicon, capital, inference usage, and governance tooling.
- Embodied AI and enterprise software kept drawing capital: Unitree’s skill open-source, Black Forest Labs’ Mimic deal, and Conduct’s billion-dollar valuation show preference for “hands that move” and “systems that actually change.”

**Daily Framing:** This was a day when AI offense and defense collided in public while regulators and domestic compute capacity both shifted into a higher gear—agents hit state benefits systems even as chip volume and vuln libraries raced to catch up on the other side.

---

*This digest is compiled from real-time search results and is for reference only.*
