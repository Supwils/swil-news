# Dec 31, 2026 · AI & Tech Daily Digest

> Today's AI and technology highlights, compiled on December 31, 2026, with summaries, links, and brief commentary.

---

## I. Security, Cryptography & Lab Defense

### 1. Five US agencies name cryptographic algorithms for accelerated post-quantum migration: DSA and related systems need immediate action, and NIST deprecates P-256 and Ed25519 (US / cryptography and post-quantum)

**Summary:** The Office of the Director of National Intelligence, the Office of the National Cyber Director, the National Security Agency, the Cybersecurity and Infrastructure Security Agency, and the National Institute of Standards and Technology issued a follow-up joint statement on December 30, saying mathematical discoveries by US frontier AI labs pose a risk to some traditional public-key cryptography. The statement listed algorithms that should move to post-quantum cryptography on an accelerated timeline: DSA, deprecated Diffie-Hellman groups such as IKE groups 22, 23, and 24, elliptic-curve pairing-based cryptography, and prime-field elliptic curves other than P-384 or P-521, with P-256 key exchange and signatures and Ed25519 named as examples. DSA, the deprecated Diffie-Hellman groups, and pairing-based cryptography were described as the most vulnerable and in need of immediate mitigation; P-384 and P-521 were not listed. NIST revised its transition schedule the same day: curves such as P-256 and Ed25519 are deprecated now, and after December 31, 2027 they are disallowed for new signatures and new key establishment, remaining allowed only for legacy uses such as verifying existing signatures. The statement did not name the labs and did not report attacks on deployed systems.

**Links:**

- [NSA — USG Follow-Up Joint Statement on Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)
- [NIST — Accelerating Cryptographic Algorithm Transition Timelines](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)

**Commentary:** Post-quantum migration has moved from a general warning to an executable algorithm list and cutoff dates, forcing internet, communications, and developer infrastructure that still depends on P-256 and Ed25519 onto a replacement timetable measured in years.

---

### 2. Reuters: Anthropic foiled intrusion attempts similar to the Google incident; the CEO says the firm stopped this week's attacks and will make security its top priority in 2027 (US / model security)

**Summary:** Reuters reported on December 30, citing a person familiar with the matter, that Anthropic detected and foiled attempts to break into its systems similar to those Google disclosed on Tuesday, around the same window as the Google intrusion. The person said Anthropic had no indication that anything was stolen and found no impact to source code, customer or employee data, models, or model weights. Reuters could not establish whether the same actor was responsible for both incidents. Google had previously said it was aware of other attempts to steal model code from other AI companies, without naming them. After the report, Anthropic CEO Dario Amodei wrote on X that the company had avoided being compromised by this week's attacks, while adding that who resists an attack can involve a lot of luck, and that Anthropic would step up security efforts in January even if that slowed model development.

**Links:**

- [Reuters (Investing.com) — Exclusive-Anthropic saw unsuccessful hacking attempts around same time as Google AI breach, person says](https://www.investing.com/news/stock-market-news/exclusiveanthropic-saw-unsuccessful-hacking-attempts-around-same-time-as-google-ai-breach-source-says-5107714)
- [AFP — Anthropic CEO says hack prevented, days after Google code stolen](https://www.afp.com/en/anthropic-ceo-says-hack-prevented-days-after-google-code-stolen)

**Commentary:** Research and testing environments at frontier labs now sit in the same threat model, and security spending is being publicly described as a hard constraint that may slow model progress.

---

### 3. French prime minister warns of an unprecedented wave of cyberattacks: the National Assembly site was defaced, and AI is blamed for industrializing attacks (France / cybersecurity)

**Summary:** French Prime Minister Sebastien Lecornu said on December 30 that France faces an unprecedented wave of cyberattacks in scale and intensity, and that artificial intelligence now enables attacks to be carried out on an industrial scale, putting French and partner cyberdefense under strain. The National Assembly website was inaccessible after an overnight attack and displayed the message "Defaced by 0xRuby"; a site with information on parliamentary elections was also attacked and offline the same day. Paris cybercrime prosecutors opened an investigation. Earlier, the body that issues press cards to French journalists said data on nearly 157,000 people had been exposed, and the economy ministry said a state land-registry consultation service had suffered an intrusion and data theft; retailer Monoprix also said personal data on customer loyalty accounts may have been compromised. Lecornu said he would set cybersecurity priorities for each minister in January, speed up implementing decrees for a cyber-resilience law promulgated on December 23, and that 130 million euros had been mobilized under France 2030 to automate attack detection and vulnerability fixes.

**Links:**

- [France 24 — French PM Lecornu blames AI for 'wave' of cyberattacks as parliament site goes offline](https://www.france24.com/en/france/20261230-french-pm-lecornu-blames-ai-wave-cyberattacks-after-parliament-site-hit)
- [DW — France under 'unprecedented' wave of cyberattacks — PM](https://www.dw.com/en/france-under-unprecedented-wave-of-ai-powered-cyberattacks-pm/a-80323519)

**Commentary:** With parliament and election-information sites targeted months before presidential and parliamentary votes, the availability of public digital services is itself becoming an election-security issue.

---

## II. Policy, Regulation & Courts

### 4. A US federal judge rejects Google, Meta, and TikTok's bid to block California's youth social-media law, which takes effect January 1 (US / platform regulation)

**Summary:** US District Judge Edward Davila in San Jose on December 30 denied requests by Google, Meta, and TikTok for a preliminary injunction, finding the companies unlikely to show that California Assembly Bill 1709 violates First Amendment free-speech protections or is barred by Section 230 of the Communications Decency Act. Governor Gavin Newsom signed the law on September 10, and it takes effect on Friday, January 1. It bars platforms from offering children under 16 features such as personalized recommendations and autoplay that could lead to compulsive use; if a platform cannot do so, it must delete the child's account. In a 61-page ruling, Davila said personalized-feed algorithms were not protected expressive activity even if humans trained them. A spokesperson for Google and YouTube said the companies will appeal. The California attorney general's office said it would keep defending the state's child-protection laws.

**Links:**

- [CNBC — Judge rejects Google, Meta, TikTok bid to block California youth social media law](https://www.cnbc.com/2026/12/31/judge-rejects-google-meta-tiktok-bid-to-block-california-youth-social-media-law.html)
- [The Guardian — Judge rejects Google, Meta and TikTok bid to block California youth social media law](https://www.theguardian.com/technology/2026/dec/30/california-social-media-law-meta-google-tiktok)

**Commentary:** By treating recommendation algorithms as something other than editorial expression, the court is pushing platforms that still want under-16 users to redesign products built around personalized feeds and autoplay.

---

### 5. Snap reaches a teen-safety settlement with 39 attorneys general: about $350 million for current participants, up to $500 million in total (US / child safety)

**Summary:** Snap announced on December 30 that it had reached an agreement with a bipartisan group of 39 attorneys general from US states, territories, and the District of Columbia to strengthen teen protections on Snapchat. A regulatory filing said the settlement was signed on December 29, with Nevada covered by a separate consent judgment, and that the agreement takes effect on February 1, 2027, pending court approval in each state. Based on currently participating jurisdictions, Snap will pay about $350 million in eight annual installments; if remaining eligible jurisdictions join, the total could reach about $500 million. The company did not admit wrongdoing. The agreement requires stronger age assurance for users aged 13 to 17, default daily time limits, nighttime restrictions, and school-hour quiet mode, a default seven-day retention period for teen chats, and default automatic blurring of photos that may contain nudity within 18 months of the effective date. CNBC reported that Snap shares rose 5.7% that day.

**Links:**

- [Snap — Snap and Attorneys General Announce New Protections for Teens on Snapchat](https://newsroom.snap.com/snap-attorneys-general-new-protections-for-teens-on-snapchat)
- [CNBC — Snap agrees to pay up to $500 million in settlement with state AGs over child social media use](https://www.cnbc.com/2026/12/30/snap-to-pay-up-to-500-million-in-settlement-child-social-media-use.html)

**Commentary:** After Meta's large settlement, state attorneys general are turning the same set of teen protections into a repeatable industry floor rather than a one-off penalty.

---

### 6. South Korea issues emergency guidelines for public-sector calls from AI agents: weekly users of personal agents reached about 1.17 million, about 50 times the October figure (South Korea / AI agents)

**Summary:** The South Korean government on December 30 jointly issued emergency guidelines for public-sector phone consultations by AI agents, as services that call on a user's behalf to make inquiries or reservations spread quickly. The Ministry of the Interior and Safety said weekly users of major personal AI-agent services reached about 1.17 million in December 2026, about 50 times the roughly 23,000 in October. The guidelines allow counselors to end a call if an agent fails to identify itself, repeats the same request three or more times, stays on the line too long, or uses abusive language. Matters that require identity verification are not answered through an agent, but emergency reports involving risk to life or the body must be accepted first. For developers and operators, the government recommended clearly disclosing that the caller is an AI and ending the call if the other party declines. The government plans a comprehensive response next year covering the legal status and liability of AI agents.

**Links:**

- [Ministry of the Interior and Safety — Emergency guidelines on AI-agent phone consultations in the public sector](https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=132214)
- [Yonhap — S. Korea crafts guidelines to protect public call center workers from disruptive AI callers](https://en.yna.co.kr/view/AEN20261230004800315)

**Commentary:** Once agents can place calls for people, identity checks and load on public hotlines become operational problems before dedicated legislation arrives.

---

### 7. China's Supreme People's Court affirms on final appeal that an AI system cannot be an inventor under patent law (China / intellectual property)

**Summary:** The Intellectual Property Court of the Supreme People's Court disclosed on December 30 that it had issued a final judgment in Stephen L. Thaler's administrative case against the China National Intellectual Property Administration over a rejected patent application, dismissing the appeal and upholding the original ruling. Thaler filed counterpart applications in 18 major jurisdictions including China, asking that his AI system DABUS be listed as the inventor, and said he himself had not made a creative contribution to the invention's substantive features. The court held that an inventor under Chinese patent law is a natural person who made a creative contribution to those features. DABUS is neither a natural person, a legal person, nor an unincorporated organization, and current law does not grant AI systems civil-subject status, so they cannot hold rights such as attribution or remuneration. The court also said that denying AI inventor status does not mean inventions completed with AI cannot be patented, and that applicants may note AI use in the specification.

**Links:**

- [Supreme People's Court IP Court — An AI system cannot be an inventor under patent law](https://ipc.court.gov.cn/zh-cn/news/view-6410.html)
- [IT Home — Supreme People's Court: an AI system cannot be an inventor under patent law](https://www.ithome.com/1/050/031.htm)

**Commentary:** Chinese courts are separating whether an AI-assisted invention can be patented from whether the AI itself can hold inventor rights, which makes accurate disclosure of AI involvement in filings more important.

---

## III. Industry Competition, Organization & Compute Infrastructure

### 8. The New York Times reports SpaceX engineers used Claude outputs to train Grok; Musk says he was the one who cut Anthropic usage (US / model competition)

**Summary:** Reuters on December 30 relayed a New York Times report that SpaceX engineers covertly used Anthropic's models to train the Grok chatbot, and that SpaceX cut off employee access last month after senior Anthropic leaders complained. The report, citing current and former employees, said the engineers used distillation, training one model on another's answers, a practice prohibited by Anthropic's terms of service and those of most other companies. SpaceX shares fell more than 3% in morning trading. The report also said that after an earlier cutoff, some engineers used personal accounts and third-party services such as Blackbox AI. Musk later disputed the Times account on X, saying he had briefly cut Anthropic usage at SpaceX and Tesla over what he called tainted data, that the dispute was resolved rapidly, that he restored access within a few days, and that Tesla signed a long-term usage agreement with Anthropic last week. A Times spokesperson said the reporting was accurate.

**Links:**

- [Reuters (Yahoo Finance) — SpaceX covertly used Anthropic AI to train Grok, New York Times reports](https://finance.yahoo.com/technology/ai/articles/spacex-covertly-used-anthropic-ai-165400431.html)
- [CNBC — Elon Musk disputes a New York Times article that's pressuring SpaceX stock](https://www.cnbc.com/investingclub/2026/12/30/elon-musk-disputes-a-new-york-times-article-thats-pressuring-spacex-stock.html)

**Commentary:** When model labs are customers, compute suppliers, and competitors at the same time, a contractual ban on distillation is hard to enforce with technical detection alone.

---

### 9. Tencent's year-end staff letter: all core businesses should stand at the AI front line, and the Hy model is said to have entered China's first tier (China / industry strategy)

**Summary:** On December 31, Tencent CEO Pony Ma, President Martin Lau, and the executive office sent a New Year letter to all staff, calling for every core business to stand at the front line of the AI revolution and begin a new round of entrepreneurship. The letter said core businesses grew steadily in 2026 despite consumption pressure, that new AI businesses achieved key technical and product breakthroughs, that the Hy model had formally entered China's first tier with daily token calls rising above 100 trillion, and that WorkBuddy had created an AI enterprise-office model and become number one in the industry. For 2027, Tencent listed three lines: firmly developing new AI businesses, putting core businesses at the AI front line, and using joint operations so core businesses and new AI businesses reinforce each other. The letter asked management to break down organizational barriers and cut unnecessary layers and processes. The South China Morning Post reported that Tencent's Hong Kong-listed shares fell more than 40% this year.

**Links:**

- [IT Home — Tencent executive office New Year letter: Hunyuan enters the first tier, WorkBuddy becomes industry number one](https://www.ithome.com/1/050/232.htm)
- [South China Morning Post — Tencent vows company-wide AI overhaul in 2027 to keep pace with rivals](https://www.scmp.com/tech/tech-trends/article/3379927/tencent-vows-company-wide-ai-overhaul-2027-keep-pace-rivals)

**Commentary:** Tencent is recasting AI from a standalone new business into a company-wide mandate; whether organization change can keep up will decide if WeChat, gaming, and other existing gateways become intelligent gateways.

---

### 10. The EU receives five bids for large AI gigafactories from Germany, Italy, Spain, and Portugal; Italy's bid was submitted by Domyn (Europe / compute infrastructure)

**Summary:** European Commission spokesperson Thomas Regnier told Reuters on December 30 that, as of that day's deadline, the Commission had received five bids from industrial consortia for large AI gigafactories, from Germany, Italy, Spain, and Portugal, including two from Germany. The Commission launched the tender in July to establish seven AI gigafactories across the bloc, seeking to mobilize more than 30 billion euros in investment, including at least 20 billion euros from the private sector. Reuters, citing a person familiar with the matter, said AI company Domyn submitted the Italian bid. Telecom Italia, which had been expected to lead, scrapped a final board review of the original proposal amid concerns over economic returns. Earlier reports had said Italy might not bid; the Commission has now confirmed Italy is on the list.

**Links:**

- [Reuters (Euronext) — Domyn leads Italy's bid to host EU AI gigafactory](https://live.euronext.com/en/financial-news/domyn-leads-italys-bid-host-eu-ai-gigafactory)
- [LaPresse — AI: Italy also submits bid for EU gigafactory](https://uk.lapresse.it/economy-en/2026/12/30/ai-italy-also-submits-bid-for-eu-gigafactory/)

**Commentary:** Doubts about returns at a telecom operator did not take the country out of the race; a model company taking over the bid shows Europe's gigafactory plan is still looking for a party that can carry both financing and delivery.

---

## IV. Large Models & Products

### 11. Alibaba releases Qwen-Image-3.5, supporting more than 100 rounds of editing and up to 10 reference images (China / image models)

**Summary:** Alibaba released the image generation and editing model Qwen-Image-3.5 on December 30, supporting text-to-image, image-to-image, and multi-turn editing. The company said the model generates faster than its predecessor, follows instructions more accurately, and better preserves regions that should stay unchanged; after more than 100 rounds of editing, it can still keep earlier handwriting, facial features, and background details. A single request can take up to 10 reference images, the model can generate RGBA images with an alpha channel directly, and it natively renders text in dozens of languages. Agent mode can also search the web to fill in scene knowledge. IT Home, citing the official announcement, said the model scored 1,481 on Arena's single-image editing leaderboard, ranking first among Chinese models and second globally. The model is available through Alibaba Cloud Model Studio and the Qwen AI platform.

**Links:**

- [Qwen — Qwen-Image-3.5: From Generation to the 100th Edit](https://qwen.ai/blog/qwen-image-3.5)
- [IT Home — Alibaba Qwen releases Qwen-Image-3.5: generation and editing in one model, stable across 100 rounds](https://www.ithome.com/1/049/815.htm)

**Commentary:** Competition among image models is shifting from single-shot quality to whether the original image still holds after many edits, which matters more for e-commerce and design workflows.

---

### 12. ByteDance launches the SeedWorld 1.0 preview, a programmable world model open to invited enterprise partners (China / world models)

**Summary:** ByteDance's Seed team officially launched the world model SeedWorld on December 29. The company said it can generate relatively realistic 3D scenes, native audio, and geometric structure, and lets users precisely control spatial layout, object motion, camera viewpoints, and event logic. A world can start from text, an image, a video, a sketch, or a 3D shape, and interaction supports keyboard, mouse, natural language, and dragged trajectories. SeedWorld 1.0 Preview is currently available only to invited enterprise partners; others can join a waitlist. The company said the model surpassed previous best published results on five public benchmarks covering physical prediction, audio-visual physics, camera control, interactive navigation, and long-horizon simulation, with data as of December 15. A robotics adaptation was used as an interactive simulator, and the company said vision-language-action policies trained with reinforcement learning achieved higher success rates on physical robots than the starting policy.

**Links:**

- [ByteDance Seed — World Model SeedWorld Launch](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)
- [The Decoder — Bytedance launches SeedWorld, a "programmable world model" for creating interactive 4D worlds](https://the-decoder.com/bytedance-launches-seedworld-a-programmable-world-model-for-creating-interactive-4d-worlds/)

**Commentary:** A world model that can be watched but not rewritten by rules is hard to take into games, design, and robot training; a programmable interface is closer to a product than a one-shot generated scene.

---

### 13. ModelBest open-sources MiniCPM-o 5.5, a 35B-A3B full-duplex omni-modal model released under Apache-2.0 (China / open-source models)

**Summary:** ModelBest and Tsinghua's natural language processing lab open-sourced the code and weights of MiniCPM-o 5.5 on December 29, after offering an API on December 23. The model uses a 35B-A3B mixture-of-experts architecture. The developers said it can keep processing live audio and video while speaking, reasoning, and calling tools, and can still watch the scene and respond to user interruption while tools run. They said it leads open-source omni-modal models below 100 billion parameters, completed Day 0 adaptation for chips including Huawei Ascend, Intel, AMD, MetaX, Houmo AI, and Calculet, and can run locally in real time on an M4 iPad. Yicai reported on December 30 that the model can also run on domestic chip platforms such as T-Head, Hygon, Moore Threads, and Kunlunxin through FlagOS.

**Links:**

- [GitHub — OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o)
- [Yicai — ModelBest open-sources MiniCPM-o 5.5, described as the world's first native full-duplex omni-modal agent model](https://www.yicai.com/news/103513706.html)

**Commentary:** Once full-duplex multimodal models ship as open weights on device, real-time voice and vision assistants no longer have to round-trip every request through the cloud.

---

### 14. China Telecom open-sources Xing4.1-Flash, which the company says was trained on 8,192 Ascend 910C chips with MindSpore (China / domestic compute and open-source models)

**Summary:** China Telecom's Xingchen AGI lab open-sourced Xing4.1-Flash on Hugging Face on December 30 under the Apache 2.0 license. The model card says it uses a sparse mixture-of-experts architecture with 285 billion total parameters and 17 billion activated parameters per token, natively supports a 1-million-token context, and was trained on 8,192 Ascend 910C chips with the domestic MindSpore framework. The company said the architecture was redesigned around the 910C's strong matrix compute and relatively limited vector compute, rather than simply ported. Native weights are in MindSpore format, and the repository also provides converted safetensors for PyTorch. IT Home reported on December 31 that the weights alone take about eight 80GB accelerators at BF16 precision. The official evaluation figures have not yet been independently reproduced.

**Links:**

- [Hugging Face — XingChen-AGI/Xing4.1-Flash](https://huggingface.co/XingChen-AGI/Xing4.1-Flash)
- [IT Home — An 285B model trained on 8,192 Ascend chips: China Telecom open-sources Xing4.1-Flash](https://www.ithome.com/1/050/221.htm)

**Commentary:** Another public sample shows that domestic accelerators plus a domestic framework can complete large-scale pretraining and open the weights, though training details and independent evaluation remain incomplete.

---

## Today's Summary

- **The security story widened from stolen model code to public cryptography and national cyberdefense:** US agencies named algorithms that should be replaced faster, Anthropic reportedly stopped similar intrusion attempts, and France's prime minister tied AI to an unprecedented attack wave.
- **Platforms and public services began setting rules for teen protection and agent phone calls:** California's youth social-media law is set to take effect after injunction bids were denied, Snap settled with many states, and South Korea issued emergency guidance for public hotlines handling AI callers.
- **Courts and industry set direction at the same time:** China's Supreme People's Court held that AI cannot be a patent inventor; Tencent told all businesses to stand at the AI front line; and five EU gigafactory bids arrived after the deadline, with Italy's submitted by Domyn.
- **Chinese models kept moving on image editing, world models, open full-duplex multimodality, and domestic compute:** Qwen-Image-3.5, SeedWorld, MiniCPM-o 5.5, and Xing4.1-Flash landed in the same week.

**Daily Framing:** In the AI and tech cycle, today was a day when security lists became operational and rules started to close around products: encryption migration was written as an algorithm list and dates, platforms and hotlines began applying teen-safety and agent-call rules, and the model race kept moving toward editable, interactive, and openly deployable systems.

---

*This digest is compiled from real-time search results and is for reference only.*
