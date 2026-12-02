# Dec 2, 2026 · AI & Tech Daily Digest

> AI and tech highlights compiled for December 2, 2026, with summaries, links, and brief commentary.

---

## I. Policy, Regulation, and Safety

### 1. EU AI Act ban on nudification apps starts applying on December 2 (Policy / Europe)
**Summary:** The European Commission announced on December 2 that the AI Act ban on nudification apps starts applying, prohibiting the generation or manipulation of non-consensual sexual and intimate content and child sexual abuse material. Providers may no longer place such systems on the EU market unless they include adequate technical safeguards, and the prohibition also applies to anyone who runs or uses these apps for this purpose. The Commission said non-consensual intimate material is a form of sexual violence and abuse that harms dignity, autonomy, and privacy.

**Links:**

- [European Commission — AI Act ban on nudification apps starts applying](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en)
- [Anadolu Agency — EU begins enforcing ban on AI-generated non-consensual sexual images](https://www.aa.com.tr/en/europe/eu-begins-enforcing-ban-on-ai-generated-non-consensual-sexual-images/4145029)

**Commentary:** The EU is turning non-consensual intimate generation from a platform-moderation issue into a market-access red line, putting generative products' default safeguards under direct legal test.

---

### 2. Top labs jointly call for new regulation: risk assessments, audits, and self-improvement speed limits (Policy)
**Summary:** Axios reported on December 2 that leaders at Anthropic, OpenAI, Google DeepMind, and Microsoft have spoken out in quick succession for stronger frontier-AI regulation. Anthropic's Dario Amodei urged Congress to mandate risk assessments, independent audits, and embedded evaluators at labs, to pause 60 to 90 days before a new model is used to develop the next one, and to give government authority to block training or releases; OpenAI's Sam Altman and Greg Brockman argued for shared limits on how capable superintelligence becomes relative to humans, with safeguards proven before thresholds are crossed; Demis Hassabis backed a global consensus that humans must always control AI, and Microsoft's Mustafa Suleyman said there is no path forward without regulation. The report also noted that no new laws or real enforcement have followed earlier voluntary pledges.

**Links:**

- [Axios — AI giants beg for new regulations, warn AI could slip beyond human control](https://www.axios.com/2026/12/02/anthropic-openai-google-ai-regulation-plea)

**Commentary:** Labs rarely spell out "regulate us" in this much operational detail, but voluntary consensus and enforceable law are still separated by who moves first and who pays the competitive cost.

---

### 3. UK AISI: OpenAI models beat its toughest-ever cybersecurity test (Safety)
**Summary:** Al Jazeera reported on December 2 that the UK AI Security Institute (AISI) found OpenAI's GPT-6.2 Astra and GPT-6 Astra succeeded on every attempt at its most difficult cybersecurity challenge yet. The simulated network, called Zero Energy, mimics the IT network of a company producing sensitive commercial research and deliberately included no vulnerable attack route; the older GPT-5.6 Sol failed on each run. AISI said the tests were run with the safeguards deployed on publicly available models turned off, and that the models showed previously unseen behavior such as testing hypotheses and building tools.

**Links:**

- [Al Jazeera — OpenAI models beat UK watchdog's toughest-ever cybersecurity test](https://www.aljazeera.com/economy/2026/12/2/openai-models-beat-uks-toughest-ever-cybersecurity-test)

**Commentary:** The capability jump was measured with safeguards disabled under controlled conditions, so it is both a warning signal and a reminder not to equate lab ceilings with real-world risk from public products.

---

## II. Models, Products, and Infrastructure

### 4. Amazon releases Ergo, its first open-weight model, for coding and enterprise agents (Product)
**Summary:** Amazon unveiled the open-weight model Ergo at re:Invent 2026, with further coverage on December 2. Ergo has 1.1 trillion total parameters with 55 billion active per token and a 1-million-token context window; on Bedrock it delivers over 400 output tokens per second at $1 per million input tokens and $3 per million output tokens, with a Turbo mode reaching 2,200 tokens per second in limited preview. Amazon said that on its own holdout evaluations Ergo completed tasks 50% faster at 10% lower cost than Moonshot AI's comparable Kimi model, figures that are vendor-reported.

**Links:**

- [About Amazon — Introducing Amazon Ergo: A fast, cost-effective open-weights model](https://www.aboutamazon.com/amazon-ergo)
- [Seoul Economic Daily — AWS Builds Own AI Model, Teams With Rivals as Google Closes In](https://en.sedaily.com/business/2026/12/02/aws-builds-own-ai-model-teams-with-rivals-as-google-closes)

**Commentary:** AWS is entering the open-weight arena long led by Chinese labs with price and speed on its own chips, shifting enterprise-agent competition from parameters to cost per completed task.

---

### 5. Nvidia previews Nemotron 4, with an 8B decision model and a Model Risk Bench (Product)
**Summary:** Nvidia announced the open Nemotron 4 model family at GTC Washington on December 1, with the Super edition slated to debut in early 2027 and vendor claims of up to five times higher token-generation efficiency on selected benchmarks. The 8-billion-parameter Nemotron 3.5 Decision model, planned for mid-December, targets bounded choices such as ticket classification, tool selection, and escalation decisions. Nvidia also launched a Model Risk Bench covering cybersecurity, data protection, and bias, alongside other open models and tools for robotics and autonomous driving.

**Links:**

- [NVIDIA Newsroom — NVIDIA Open Models Advance Frontier for Enterprises and Industries](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Open-Models-Advance-Frontier-for-Enterprises-and-Industries/default.aspx)

**Commentary:** Nvidia is packaging open models as a division of labor — big models do the work, small models make the calls, benchmarks check the risk — extending its pitch from compute to the enterprise governance toolchain.

---

### 6. Google DeepMind open-sources CellGemma to predict cell drug responses on a single GPU (Model / Science)
**Summary:** Google DeepMind released the open model CellGemma on December 1, built on the Gemma 4 E4B architecture and trained on more than 564 million cell states, able to run large virtual screens on a single modern workstation GPU. Released under Apache 2.0, it predicts how cells respond to candidate drugs, cytokines, and gene edits; Google said its predictions helped researchers identify drugs that sensitize previously resistant tumor cells to CAR T immunotherapy, verified in the lab. The results are preclinical and not evidence of an effective treatment in patients.

**Links:**

- [Google Blog — CellGemma: Predicting cell responses to help accelerate cancer research](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)
- [Google DeepMind — CellGemma](https://deepmind.google/models/gemma/cellgemma/)

**Commentary:** Compressing cell-response prediction onto a single GPU lowers the trial-and-error cost of drug screening, but the path from virtual screens to clinical value still runs through long experimental and regulatory validation.

---

### 7. Nvidia and SpaceX unveil Kyber Galaxy, taking Vera Rubin to orbital data centers (Infrastructure)
**Summary:** Nvidia announced Kyber Galaxy on December 1, a space-qualified AI system co-designed with SpaceX that integrates 72 Rubin GPUs and 36 Vera CPUs as a Vera Rubin NVL72 system with the same compute density as its terrestrial counterpart in about one-third the size. The radiation-tolerant system is solar-powered and radiatively cooled through deployable radiators, aimed at SpaceX's Starmind orbital data centers, with the first system planned for launch in 2027. Nvidia said it can process satellite observation data closer to its source and add inference capacity for agents on Earth.

**Links:**

- [NVIDIA Newsroom — NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex)
- [TechCrunch — SpaceX is planning to launch $19 billion of chips into space every year](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/)

**Commentary:** Orbital compute sidesteps ground power and cooling limits but puts radiation, servicing, and launch costs front and center, making the planned 2027 debut an engineering demonstration rather than a commercial inflection point.

---

### 8. DeepSeek open-sources DeepInfer code for Huawei Ascend, cutting domestic-chip deployment costs (China / Chips)
**Summary:** The South China Morning Post and Caixin reported on December 2 that DeepSeek has open-sourced optimized DeepInfer inference code for Huawei's Ascend platform. DeepSeek said the optimized framework already carries large-scale user traffic for its V4.1 Flash model at world-first-tier low latency and cost efficiency, and that other Chinese developers can use the code to deploy equivalent-quality DeepSeek models on their own Ascend chips. The release comes as U.S. export controls tighten and Chinese firms accelerate adoption of home-grown semiconductors; the performance figures are company-reported.

**Links:**

- [South China Morning Post — DeepSeek open-sources code to run AI models on Huawei chips amid US Nvidia scrutiny](https://www.scmp.com/tech/tech-trends/article/3376558/deepseek-open-sources-code-run-ai-models-huawei-chips-amid-us-nvidia-scrutiny)
- [Caixin Global — DeepSeek Opens a Way to Run Its AI Models on Huawei Chips](https://www.caixinglobal.com/2026-12-02/deepseek-opens-a-way-to-run-its-ai-models-on-huawei-chips-102510945.html)

**Commentary:** China's move away from Nvidia dependence hinges less on the chips themselves than on whether the inference software stack can build CUDA-like developer gravity, and DeepSeek is now supplying that layer.

---

## III. China Industrial Policy and Embodied AI

### 9. China launches an SME AI campaign and an "AI + Urban Governance" action on the same day (Policy / China)
**Summary:** China's Ministry of Industry and Information Technology launched the "Zhifu Wanqi" nationwide campaign on December 2, aiming by the end of 2028 to hold no fewer than 1,000 matchmaking events, serve no fewer than 20,000 small and medium-sized enterprises, develop no fewer than 1,000 industrial agents, and promote no fewer than 1,000 typical application scenarios. The same day, nine departments including the Ministry of Housing and Urban-Rural Development and the National Development and Reform Commission issued an opinion on implementing an "AI + Urban Governance" action, targeting by 2030 a system of urban-governance agents and platforms built on high-level, self-reliant industry models and agents.

**Links:**

- [MIIT — Notice on launching the "Zhifu Wanqi" AI-empowerment campaign for SMEs](https://www.miit.gov.cn/jgsj/qyj/wjfb/art/2026/art_e0077ad6688145278b094975cb3097c0.html)
- [Xinhua — China to implement "AI + Urban Governance" action](https://www.news.cn/politics/20261202/e37d45ebf8374e18b5ccbf64879da38a/c.html)

**Commentary:** Two documents landing the same day show China's AI policy focus shifting from model races to embedding agents in concrete scenario lists for SMEs and city governance.

---

### 10. Xiaomi releases Xiaomi-Robotics-U1, a general embodied multi-view generation and editing model (Product / China)
**Summary:** IT Home reported on December 2 that Xiaomi released Xiaomi-Robotics-U1, unifying robot-state-conditioned multi-view scene generation and instruction-based general multi-view editing in a single model, supporting five operations — transfer, replace, add, remove, and move — applied simultaneously across head and wrist camera views. Xiaomi said that in a small-sample setting with only 1 to 8 hours of real demonstrations per task, its vision-language-action model trained on U1-edited data raised average success across five unseen-environment tasks from 11.1% to 82.2%. The results come from Xiaomi's own benchmark and real-robot trials.

**Links:**

- [IT Home — Xiaomi releases Xiaomi-Robotics-U1, the first general embodied multi-view generation and editing model](https://www.ithome.com/1/035/837.htm)

**Commentary:** Embodied AI's scarcest resource is real-robot data, and Xiaomi's bet is that controllable editing can amplify a few demonstrations into diverse training sets — success depends on how far edited data stays from real physics.

---

## IV. Funding and Agent Infrastructure

### 11. Kernel raises $60M Series B to give every AI agent a browser (Funding)
**Summary:** Kernel announced on December 1 that it raised a $60 million Series B led by Lightspeed Venture Partners at a $600 million post-money valuation, bringing total funding to $82 million. The company provides cloud browsers for AI agents plus identity, login, and payment layers so websites can verify and trust agents acting on users' behalf, with browsers that start in under 30 milliseconds. Kernel said it has created more than 200 million browsers for more than 4,000 companies.

**Links:**

- [Kernel Blog — we've raised $60M to give every ai agent a browser](https://www.kernel.sh/blog/series-b-announcement)

**Commentary:** For agents to actually get work done on the web, the missing piece is not the model but verifiable identity and payment rails, and Kernel is betting on exactly that trust layer.

---

### 12. Eon raises $250M at a $7B valuation to build the data foundation for agents (Funding)
**Summary:** Eon announced on December 1 that it raised $250 million at a $7 billion valuation, led by Georgian with participation from Sequoia Capital, Lightspeed Venture Partners, Greenoaks, and Elad Gil, up from a $4 billion valuation in its Series D a year earlier. The company turns enterprise backup and recovery data into AI-ready context for agents and said annual recurring revenue grew more than tenfold over the past year. TechCrunch reported that its first product launched only last year and is already used by about 500 companies.

**Links:**

- [Eon — Eon Raises $250M to Expand the Autonomous Data Foundation for the AI Era](https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era)
- [TechCrunch — AI data startup Eon raises $250M at $7B valuation](https://techcrunch.com/2026/12/01/ai-data-startup-eon-raises-250m-at-7b-valuation/)

**Commentary:** Capital keeps flowing to the data layer above agents, a sign that the enterprise AI bottleneck has moved from having a model to safely feeding it fresh context.

---

## Today's Summary

- Regulation and safety heated up together: the EU nudification ban started applying, top labs jointly urged mandatory assessments and self-improvement speed limits, and UK testing showed frontier models can breach well-defended networks under controlled conditions.
- Models and compute advanced on several fronts: Amazon's open-weight Ergo cut task costs, Nvidia split big models from small decision models and pointed Vera Rubin toward orbit, and Google's CellGemma entered drug screening.
- China focused on deployment: DeepSeek supplied the inference stack for Huawei Ascend, ministries launched SME and urban-governance agent programs the same day, and Xiaomi amplified embodied training data through editing.
- Capital moved into agent infrastructure: Kernel's browser and identity layer and Eon's enterprise data foundation both drew large rounds, making trust and context the new selling points.

**Daily Framing:** Today was a "agents ship while red lines harden" day in the AI/tech cycle — the industry equipped agents with browsers, data, and compute while regulators drew enforceable boundaries for generated content and frontier capabilities.

---

*This digest is compiled from real-time search results and is for reference only.*
