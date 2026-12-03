# Dec 3, 2026 · AI & Tech Daily Digest

> AI and tech highlights compiled for December 3, 2026, with summaries, links, and brief commentary.

---

## I. Policy, Regulation, and Safety

### 1. US tech giants make a rare joint call: migrate to post-quantum encryption as soon as possible (Security)
**Summary:** Reuters reported on December 3 that OpenAI, Anthropic, Cloudflare, and Alphabet's Google were among the US tech companies issuing near-identical messages urging organizations to adopt post-quantum cryptography "as soon as possible" and accelerate the migration, with one executive warning, "Do not ignore this. Do not underestimate it." Cryptographic systems underpin everything from website authentication to encrypting data in transit, so a serious weakness in one or more of them could have grave consequences; post-quantum standards are designed to resist future attempts by advanced quantum computers to break current encryption.

**Links:**

- [Reuters — Big Tech sounds encryption alarm as AI fuels cryptosecurity fears](https://www.reuters.com/5f374b32b07b/business/retail-consumer/us-tech-companies-tell-organizations-migrate-advanced-encryption-as-soon-2026-12-03/)

**Commentary:** When rivals use nearly identical language to urge an entire industry to change its locks, the risk judgment has moved from cryptography circles onto board agendas, and migration costs will arrive before any attack does.

---

### 2. DeepSeek sets three-tier risk limits on advanced open-source models, and may withhold public downloads (China / Safety)
**Summary:** Reuters reported on December 3 that DeepSeek set out a policy with three levels of risk and increasingly stringent safety requirements as its models become more powerful, covering cyberattacks, chemical and biological threats, harmful manipulation of people, and AI escaping human control. For models that match or surpass the world's leading systems in any of the four areas, public downloads may not proceed unless an assessment of "red-line" risks concludes with an internally documented margin of safety, and models intended for public download will be tested without the additional safety filters used in its online services. Domestic rivals including Alibaba, Tencent, and Moonshot AI have also recently disclosed measures to curb their models' potential for misuse.

**Links:**

- [Reuters via Investing.com — China's DeepSeek sets limits on open-source models as global AI safety fears mount](https://www.investing.com/news/economy-news/chinas-deepseek-sets-limits-on-opensource-models-as-global-ai-safety-fears-mount-5064966)

**Commentary:** The lab famous for openness is now attaching preconditions to it, and Chinese and US labs are converging on the same risk checklist.

---

### 3. Perplexity discloses a two-week autonomous AI agent attack peaking at about 48,000 requests in 13 minutes (Security)
**Summary:** Perplexity published a postmortem on December 2, covered by security outlets the next day: from late October into early November, an autonomous LLM-driven agent built on the open-source Cairn harness rotated through disposable accounts and proxies to attempt SSRF, object-storage enumeration, API discovery, and privilege escalation against its infrastructure, peaking on November 2 at roughly 48,000 requests in 13 minutes, aiming to steal cloud credentials that could call frontier models on Amazon Bedrock. Perplexity said its outbound validation and authorization checks blocked every probe and that no internal services, customer data, or platform secrets were accessed; the attacker's exposed server also showed active intrusions against two other unnamed companies, which Perplexity notified on November 4, while cautioning that an agent's own records can misread or overstate the extent of a breach.

**Links:**

- [Perplexity — How Perplexity defended against an autonomous AI attacker](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- [Help Net Security — AI agent that failed to breach Perplexity compromised two other companies](https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/)

**Commentary:** With agents on both sides of the attack and model credentials as the prize, the cost structure of offense and defense has changed, and credentials plus outbound validation are the new first wall.

---

### 4. Nvidia's export compliance faces congressional grilling as chip-tracking and remote-access bills advance (Policy / Chips)
**Summary:** Reuters reported on December 3 that Nvidia CEO Jensen Huang and general counsel Tim Teter gave conflicting accounts to Congress about who is in charge of the company's export-control compliance, prompting House Foreign Affairs Committee ranking member Gregory Meeks to question whether anyone oversees the function; Teter also said he was unaware of Nvidia conducting post-shipment verification on any H200 chips shipped to China. Nvidia said on Monday it would require certain non-US cloud providers to use its anti-smuggling location technology, while lawmakers are advancing the Chip Security Act on chip location tracking, the AI Overwatch Act on congressional review, and the Remote Access Security Act targeting Chinese firms renting overseas computing power.

**Links:**

- [Reuters via Investing.com — Explainer: Nvidia faces new congressional push to curb China's access to AI chips](https://www.investing.com/news/stock-market-news/explainernvidia-faces-new-congressional-push-to-curb-chinas-access-to-ai-chips-5064726)
- [House Foreign Affairs Committee — Top Five Takeaways From NVIDIA General Counsel Tim Teter's Transcribed Interview](https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-nvidia-general-counsel-tim-teter-s-transcribed-interview-with-the-house-foreign-affairs-committee)

**Commentary:** Conflicting testimony moves the debate from whether violations occurred to whether a compliance system exists at all, making chip tracking and post-shipment verification likely hard costs rather than voluntary measures.

---

## II. Models, Products, and Enterprise Deployment

### 5. Google launches Gemini 4 Live and Live Translate: first-audio latency down to 0.39 seconds (Product)
**Summary:** Google released two real-time audio models on December 2. Gemini 4 Live cuts time to first audio to 0.39 seconds, more than three times faster than its predecessor, lets developers adjust thinking levels, and reaches 79.6% on Tau Voice v2 at high thinking, up from 65.1% (vendor figures); Gemini 4 Live Translate covers more than 70 languages and cuts initial translation wait time nearly in half, to under two seconds. Both are available in Google AI Studio and the Gemini Live API, Live is live in the Gemini app and Antigravity and rolling out in Search, Translate is rolling out in Google Translate and Google Meet, and developers get more than 2,000 preset voices.

**Links:**

- [Google Blog — Gemini 4 Live & Gemini 4 Live Translate: Real-time AI](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)

**Commentary:** Voice competition is shifting from whether a model can converse to whether latency and reasoning can coexist, and 0.39 seconds pushes live speech into territory where interrupting no longer feels awkward.

---

### 6. OpenAI expands its always-on Dots agents to ChatGPT Plus users worldwide (Product)
**Summary:** OpenAI announced on December 2 that it is bringing Dots, its proactive personal agents, to ChatGPT Plus worldwide and expanding availability across plans to the European Economic Area, the UK, and Switzerland; Dots are now available globally on Plus, Pro, Business Standard, and Business Premium plans and are enabled by default on ChatGPT Enterprise. OpenAI said Dots can take on ongoing responsibilities, learn how users like to work, and check in before taking important actions, and that since their September launch they have improved at following instructions and at knowing when to follow through versus when to ask.

**Links:**

- [OpenAI — Bringing dots to more people in ChatGPT](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)

**Commentary:** As agents move from working when summoned to working continuously in the background, subscriptions will be judged less on answer quality and more on the scope of what users are willing to delegate.

---

### 7. OpenAI reaches a new deal with SpaceX, keeping its models in Grok Build and expanding Astra access (Product / Ecosystem)
**Summary:** OpenAI updated its announcement on December 2 to say it has reached a new agreement with SpaceX that keeps OpenAI models available in Grok Build (formerly Cursor) and will expand access to Astra models to more developers and businesses, with stronger protections governing how the models and their outputs can be used. The deal reverses OpenAI's August notice that it intended to wind down the contract with a proposed November 12 cutoff, a decision rooted in its lack of confidence that SpaceX would use its technology within its terms of service after acquiring Cursor. Grok Build said the GPT-6 family, including Astra and Sol 6.2, will be available in the platform; neither company disclosed financial terms.

**Links:**

- [OpenAI — Our decision on Cursor following its acquisition by SpaceX](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)
- [The Economic Times — OpenAI reverses plan to cut SpaceX-owned Grok Build access to its models](https://economictimes.indiatimes.com/tech/artificial-intelligence/openai-reverses-plan-to-cut-spacex-owned-grok-build-access-to-its-models/articleshow/136397914.cms)

**Commentary:** Coding tools have become must-win distribution channels for models, and OpenAI would rather return to a rival-owned platform under stricter terms than surrender the developer entrance.

---

### 8. Claude can now run inside customers' own data centers, and Managed Agents arrive on Bedrock (Enterprise Deployment)
**Summary:** Anthropic and AWS announced at re:Invent that Claude is available through AWS AI Factories inside a customer's own data center, with AWS deploying and operating the infrastructure, the customer providing space, power, and cooling, and inference running entirely on premises so prompts and outputs stay on site by default; Claude Opus, Sonnet, and Haiku are included, while Fable availability varies by geography. The companies also launched Claude Managed Agents for Amazon Bedrock, letting teams build long-running agents on an AWS-operated service under their existing Bedrock controls and permissions.

**Links:**

- [Anthropic — New ways to build with Claude on AWS](https://claude.com/resources/articles/new-ways-to-build-with-claude-on-aws)
- [About Amazon — AWS and Anthropic bring Claude on-premises via AI Factories](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)

**Commentary:** Frontier models are now walking into customer data centers voluntarily, making sovereignty and compliance a model vendor's ticket into regulated industries rather than just a cloud provider's pitch.

---

## III. China, Asia-Pacific, and Europe

### 9. Reuters: Tencent, Alibaba, and ByteDance weigh shifting part of their 2027 Nvidia budgets to domestic chips (China / Chips)
**Summary:** Reuters, citing four people familiar with the matter, reported that after the US last month tightened rules on Chinese companies remotely accessing cutting-edge Nvidia computing at overseas data centers, Tencent, Alibaba, and ByteDance are redirecting part of their 2027 budgets for Nvidia chips and computing services to domestic alternatives. Tencent, which had planned to spend at least 30 billion yuan (about $4.2 billion) on Nvidia chips next year, is considering moving as much as half to domestic suppliers, with Huawei expected to remain its largest domestic supplier and Enflame possibly receiving more orders; Alibaba plans to increase spending on its in-house chip unit T-Head, and ByteDance plans to spend more on its own AI chips while continuing to buy from Huawei and Cambricon. The three companies have yet to decide how much to reallocate and did not respond to requests for comment, Nvidia declined to comment, and sources cautioned that limited domestic production capacity could slow the shift.

**Links:**

- [South China Morning Post — Tencent, Alibaba, ByteDance shift Nvidia budgets to domestic chips after US curbs: sources](https://www.scmp.com/tech/big-tech/article/3376564/tencent-alibaba-bytedance-shift-nvidia-budgets-domestic-chips-after-us-curbs-sources?module=china_future_tech&pgtype=section)
- [Reuters via Investing.com — Exclusive: Tencent, Alibaba, and ByteDance shift Nvidia budgets to domestic chips after US curbs, sources say](https://www.investing.com/news/stock-market-news/exclusivetencent-alibaba-and-bytedance-shift-nvidia-budgets-to-domestic-chips-after-us-curbs-5060309)

**Commentary:** Export controls are turning "cannot buy" into "rewrite the budget," putting domestic chips into annual procurement plans rather than emergency substitution, though production capacity remains the hard constraint.

---

### 10. South Korea's "AI for All" launches December 15, with conversational KTX booking on domestic models (Asia-Pacific / Public Services)
**Summary:** South Korea's Ministry of Science and ICT announced that public AI services built by three consortia led by SK Telecom, Kakao, and KT on domestic Korean models will launch on December 15 under the joint brand "AI for All," with the individual services named A.dot All, Toktokbaksa, and Eum Cube, each now in final review. Korea Railroad Corporation has signed a memorandum of understanding with the three consortia and opened its booking API, so users are expected to complete train search, reservation, payment, and ticketing conversationally, with the best features to be folded into the official KORAIL app. The government said it will keep linking everyday public services to the brand.

**Links:**

- [The Chosun Daily — AI for All Service Launches on 15th With KORAIL Booking](https://www.chosun.com/english/industry-en/2026/12/03/7C2ZCZILCJF3JHJLKFZDUQMROQ/)

**Commentary:** South Korea is testing its domestic models on high-frequency public services rather than benchmarks, where success means ordinary people opening the service a second time.

---

### 11. Macron urges Europe to accelerate AI investment: do not just consume US or Chinese solutions (Europe / Policy)
**Summary:** Speaking at Paris's Adopt AI summit on December 3, French President Emmanuel Macron said Europe lags the US and China in the global AI race and must decide to be part of that future rather than merely consume American or Chinese solutions, calling for more public money on top of private investment and for energy to power data centers to come first; he also urged companies not to replace junior employees with large language models. A day earlier, European leaders and eight major tech companies including Mistral AI, Airbus, and BMW pledged to speed up AI development across the bloc; Macron's office said the projects could generate up to €150 billion in additional European GDP annually by 2030-2035, while a European AI industrial strategy report counted 59 frontier models from the US and 35 from China, against just two from Europe including the UK.

**Links:**

- [Euronews — Macron urges Europe to accelerate AI investment to keep up with US and China](https://www.euronews.com/2026/12/03/macron-urges-europe-to-accelerate-ai-investment-to-keep-up-with-us-and-china)

**Commentary:** Europe's anxiety has shifted from rule-maker to capacity absentee, and whether the €150 billion expectation materializes depends on energy and capital mobilization keeping up with the rhetoric.

---

## IV. Funding and Infrastructure

### 12. Baseten raises $3 billion in Series G funding at a $30 billion valuation (Funding)
**Summary:** AI inference platform Baseten announced on December 3 that it has raised $3 billion in Series G financing led by Sands Capital and Altimeter Capital, with participation from Nvidia, CapitalG, Greylock, Spark Capital, and dozens of other firms, raised across two tranches at $26 billion and $30 billion valuations. The company said its annualized revenue run rate has grown threefold since its last fundraise, net dollar retention exceeded 400% over the past 12 months, its enterprise business grew sixfold quarter over quarter, and customers include Canva, Cognition, Coinbase, Datadog, and HubSpot (all company-reported figures). The new capital will expand its inference platform and compute footprint, enterprise go-to-market, and forward-deployed engineering teams.

**Links:**

- [GlobeNewswire — Baseten Raises $3 Billion to Help Companies Build Durable Intelligence](https://www.globenewswire.com/news-release/2026/12/03/3415029/0/en/baseten-raises-3-billion-to-help-companies-build-durable-intelligence.html)

**Commentary:** The $3 billion is not buying a single model but the inference layer that runs any model reliably in production, and capital now prices neutral infrastructure like a model company.

---

### 13. Jeff Dean's Discovery Loop closes a $1.2 billion seed round to automate scientific research (Funding)
**Summary:** Discovery Loop, co-founded by former Google chief scientist Jeff Dean with Sanjay Ghemawat, Quoc Le, and Oriol Vinyals, announced on December 2 that it has closed a $1.2 billion seed round led by Radical Ventures and Khosla Ventures, joined by Lightspeed, Kleiner Perkins, Doerr Capital, and Alphabet, along with more than 200 individual investors. The public benefit corporation aims to use AI to automate experimental loops in machine learning, science, and engineering: its 43-person team has built its own version control, distributed file system, and cluster scheduling infrastructure, says it has run more than 5,000 automated improvement loops driven by agents, and has started sharing early results with a small group of companies (company-reported).

**Links:**

- [Discovery Loop — Our Seed Round](https://www.discoveryloop.com/blog/our-seed-round/)
- [TechCrunch — Jeff Dean's new startup Discovery Loop raises whopping $1.2B seed](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)

**Commentary:** A $1.2 billion seed round is buying the meta-capability of letting AI run its own experiments, shifting the research bottleneck from people to compute and problem selection if those improvement loops truly compound.

---

## Today's Summary

- Security and governance escalated on several fronts at once: tech giants jointly urged a post-quantum encryption migration, DeepSeek put risk gates on open-source downloads, Perplexity documented a live agent attack, and Nvidia's export compliance was grilled in Congress down to whether anyone owns it.
- The product thread was agents entering daily work and data centers: Gemini 4 Live cut voice latency to 0.39 seconds, OpenAI's Dots reached Plus users worldwide and returned to Grok Build, and Claude became deployable inside customers' own data centers for the first time.
- Regional races kept diverging: Chinese giants were reported to be shifting Nvidia budgets to domestic chips, South Korea put domestic models at the entrance to public services, and Macron pressed Europe to catch up on investment and energy.
- Capital bet on layers beyond models: Baseten's inference platform and Discovery Loop's automated research both drew giant rounds, sending money to the infrastructure that runs models and turns experiments.

**Daily Framing:** Today was an "acceleration paired with overdue defenses" day in the AI/tech cycle — models got faster, moved into data centers, and seized new entrances, while governments and companies simultaneously patched belated defenses around encryption, openness, and chip flows.

---

*This digest is compiled from real-time search results and is for reference only.*
