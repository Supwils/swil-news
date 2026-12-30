# Dec 30, 2026 · AI & Tech Daily Digest

> Today's AI and technology highlights, compiled on December 30, 2026, with summaries, links, and brief commentary.

---

## I. Security & Privacy

### 1. Google discloses theft of code from two Gemini 4 models after an attacker breached a cloud testing environment over Christmas (US / model security)

**Summary:** Google disclosed on December 29 that on December 24 and 25 an attacker exploited a vulnerability involving an employee credential to enter a standalone cloud testing environment hosting Gemini models and obtain copies of code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon. Google said it had blocked the access and found no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data, and no indication that other models, including unreleased ones, were accessed. Parent company Alphabet reported the breach to the US Securities and Exchange Commission as a material cybersecurity incident, and Google is working with law enforcement on the investigation. Google did not describe the scope of the theft or say whether model weights were taken.

**Links:**

- [Google — Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [The Next Web — Google says an attacker stole code from two Gemini AI models](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)

**Commentary:** The severity of the incident depends on whether weights leaked, since whoever holds them may be able to get around Google's safeguards.

---

### 2. Anthropic is deleting data from its Claude device-check test: the desktop test covered fewer than 10% of personal accounts, and mobile apps had similar code (US / privacy)

**Summary:** Anthropic said on a help page that an anti-fraud test in Claude Desktop called Umber Finch ran from December 15 to 27 on fewer than 10% of Free, Pro, Max, and Ultra accounts, excluding Team, Enterprise, and API accounts. The information collected included device identifiers, hardware serial numbers, disk encryption and antivirus status, and VPN or proxy use; the company said it did not read chats or documents and is deleting the data except where the law requires retention. The iOS and Android apps also contained code for a similar test, which is now off and will be removed in future updates. Addy Osmani of Anthropic's Claude Code team publicly apologized, acknowledging that the code was broader than needed and that the company should have been more transparent.

**Links:**

- [The Next Web — Anthropic’s Osmani apologises for hidden check on Claude users’ devices](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)
- [The Decoder — Anthropic apologizes for secretly collecting Claude users' device data and says it's deleting it](https://the-decoder.com/anthropic-apologizes-for-secretly-collecting-claude-users-device-data-and-says-its-deleting-it/)

**Commentary:** Desktop AI assistants can reach a great deal of local information, so anti-abuse measures introduced without notice are easily seen by users as overreaching surveillance.

---

### 3. The Information: Claude Opus 5.6 retains API usage data for 30 days by default, drawing discontent from business customers (US / data policy)

**Summary:** The Information reported on December 29 that usage data from customers accessing Claude Opus 5.6 through the API will be retained for 30 days by default, whereas Anthropic previously offered a "zero data retention" guarantee for the Opus family to a broad set of business customers. The CEO of AI startup day.ai said that because his company promises customers zero data retention, it cannot offer a product based on the new model to everyone, and customers must individually apply to Anthropic for an exception. Anthropic said retaining data helps it identify and interrupt sophisticated cyberattacks spread across multiple sessions, and reiterated that it does not train models on commercial customers' data without explicit permission. The company also offers an Enterprise Frontier Safeguards program that lets customers encrypt and store their data on their own servers.

**Links:**

- [The Information（Benzinga） — Anthropic’s New Data Policy for Opus Model Sparks Backlash](https://www.benzinga.com/content/64495544/anthropic-s-new-data-policy-opus-model-sparks-backlash)
- [Dealroom News — Anthropic ends zero data retention for Opus 5.6, drawing customer backlash](https://dealroom.co/news/185664-anthropic-ends-zero-data-retention-for-opus-5-6-drawing-customer-backlas/)

**Commentary:** The more capable models become, the more providers lean toward keeping logs for safety monitoring, which will push privacy-sensitive companies to spread their use across several providers.

---

### 4. Reuters: Major Chinese banks resume manual checks on corporate payments and tighten scrutiny of third-party systems (China / financial security)

**Summary:** Reuters reported on December 30, citing four people familiar with the matter, that China's biggest banks are resuming manual checks on corporate payments and tightening scrutiny of third-party systems after hackers stole millions of yuan from some businesses. The four largest state-owned banks and several joint-stock banks have urged corporate clients to check their payment systems for weaknesses and disconnect third-party interfaces that could let hackers reach their accounts. Over the weekend, a leading joint-stock bank ordered third-party payment partners and ERP software vendors to suspend affected settlement arrangements and complete security reviews within 24 hours. The sources said the attacks were assisted by AI, but Reuters could not independently establish how AI was used or how significant its role was; the four big banks did not immediately respond to requests for comment.

**Links:**

- [Reuters（CNA） — Chinese banks tighten payment controls after AI-powered cyberattacks, sources say](https://www.channelnewsasia.com/east-asia/china-banks-payment-controls-ai-cyberattacks-6742801)
- [联合早报 — 路透：中国多家银行应对AI辅助网络攻击 收紧支付管控](https://www.zaobao.com.sg/news/china/story20261230-10225819)

**Commentary:** Direct bank-enterprise connections trust any instruction carrying valid credentials, and as banks close that gap with manual review, automated corporate payments may become less efficient.

---

### 5. Reuters: India's central bank asks banks to simulate more than two dozen cyberattack and fraud scenarios (India / financial security)

**Summary:** Reuters reported, citing three people familiar with the matter, that the Reserve Bank of India issued a written advisory last week asking banks to simulate more than two dozen cyberattack and fraud scenarios to assess their ability to withstand and respond to attacks. The scenarios include breaches of customer banking credentials and one-time password systems, as well as attacks on the IMPS instant payment system and the RTGS high-value settlement system; one source said banks must submit results within 10 days of completing the tests. India's government told parliament on December 29 that entities regulated by the central bank had reported 384 cyber incidents this year, more than double last year's total, with losses of 4.19 billion rupees. The central bank did not immediately respond to a request for comment.

**Links:**

- [Reuters（Business Standard） — RBI asks banks to simulate cyberattacks as AI-powered threats mount](https://www.business-standard.com/industry/banking/rbi-asks-banks-to-simulate-cyberattacks-as-ai-powered-threats-mount-126123000438_1.html)
- [Reuters（Devdiscourse） — India asks banks to simulate cyberattacks as AI-powered threats mount, sources say](https://www.devdiscourse.com/article/international/4026936-exclusive-india-asks-banks-to-simulate-cyberattacks-as-ai-powered-threats-mount-sources-say)

**Commentary:** With simulated attacks moving from voluntary exercises to mandatory tests with reported results, smaller banks with weaker compliance will face the greatest pressure to fix gaps.

---

## II. Policy, Regulation & Controversy

### 6. US House committee sets February 9 AI hearing with the CEOs of five leading companies (US / regulation)

**Summary:** Frank Pallone, the Democrat set to chair the House Energy and Commerce Committee, announced on December 29 that the committee will hold a hearing on February 9, 2027. The witnesses are Anthropic CEO Dario Amodei, Google and Alphabet CEO Sundar Pichai, Meta CEO Mark Zuckerberg, OpenAI CEO Sam Altman, and SpaceX CEO Elon Musk. Pallone said Congress is ready to deliver strong, enforceable guardrails for AI. The same day, Bernie Sanders, who is set to lead the Senate Health, Education, Labor and Pensions Committee, wrote to the same five executives and Microsoft CEO Satya Nadella calling on them to testify publicly, without setting a date.

**Links:**

- [美国众议院能源和商务委员会民主党 — Pallone Announces February 9 Hearing with AI CEOs](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)
- [CNBC — House calls Musk, Amodei, Altman and Zuckerberg to AI hearing](https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html)

**Commentary:** Democrats set the agenda before taking control of Congress, and the recent model code theft and privacy disputes are likely to be a focus of questioning at the hearing.

---

### 7. Meta chief AI officer Alexandr Wang apologizes for language used in private remarks; recording shows him saying AI will be better than humans at building businesses (US / industry controversy)

**Summary:** The New York Times published excerpts on December 29 from a 45-minute recording of Meta chief AI officer Alexandr Wang speaking this summer at an off-the-record event hosted by investment firm Greenoaks. Wang said humans are "so stupid," used an ableist slur, and said AI would definitely be better than humans at building businesses and would replace human workers, with governments able to redistribute the wealth. Wang later apologized on X, calling his language "totally dumb and wrong," while saying the excerpts were taken out of context and that he had been asked to explore provocative scenarios. Greenoaks founder Neil Mehta, who interviewed him, said he had deliberately challenged Wang to be provocative.

**Links:**

- [The Verge — Meta’s AI chief called humans ‘stupid’ and predicted a post-AI society where humans don’t work](https://www.theverge.com/ai-artificial-intelligence/1063402/meta-ai-alexandr-wang-recording)
- [Fox Business — Meta AI chief Alexandr Wang apologizes for leaked remarks on humans](https://www.foxbusiness.com/technology/meta-ai-chief-apologizes-dumb-wrong-language-after-leaked-audio-surfaces)

**Commentary:** The apology addressed the wording while the view that AI will replace jobs was not explicitly retracted, which will deepen doubts about whether tech companies' public statements match their private views.

---

### 8. South Korea approves frontier AI project: government to invest 4.645 trillion won, aiming to launch a public-private company in July 2027 (South Korea / sovereign AI)

**Summary:** At a meeting of science and technology-related ministers on December 30, South Korea approved a frontier AI project plan under which the government will invest 4.645 trillion won in 2027 alongside private investors in a company developing frontier models. The public stake will be below 30% and the private stake above 70%, with private-led management; consortia led by general companies must invest about 6.97 trillion won or more by 2030, while the threshold falls to 4.645 trillion won for those led by small and medium-sized firms or startups. Applications run from December 31 to March 30, 2027, with the company targeted for launch in July, and applicants must show they can begin developing models with more than 2 trillion parameters in 2027. The government will also provide the company with 2,000 Nvidia Vera Rubin GPUs; the models will go first to areas such as defense and security, and moving the headquarters or core technology abroad will in principle be barred.

**Links:**

- [Korea JoongAng Daily — South Korea to invest $3.5 billion in public-private frontier AI company](https://www.koreajoongangdaily.com/business/korea-to-invest-35-billion-in-publicprivate-frontier-ai-company/13047653)
- [韩联社 — 민관 9조원 이상 투입 세계 최상위AI 개발…내년 합작기업 출범](https://www.yna.co.kr/view/AKR20261230120400017)

**Commentary:** South Korea is concentrating its resources on a single company, and whether it can attract enough private capital and top talent will decide if the plan starts on schedule.

---

### 9. China unveils its 2027 consumer trade-in policy: phones, refrigerators, and TVs dropped, while robot vacuums and window cleaners get up to 500 yuan (China / consumer policy)

**Summary:** The National Development and Reform Commission and the Ministry of Finance published a notice on December 29 on the 2027 program for large-scale equipment upgrades and consumer goods trade-ins, focusing trade-in support on three categories: replacing passenger cars with new energy vehicles, home safety, energy-saving, and age-friendly upgrades plus household cleaning robots, and replacing wall-hung boilers in northern homes that switched from coal to gas. According to CCTV's evening news, refrigerators, televisions, mobile phones, and similar products will no longer be eligible next year. Individuals buying robot vacuums or window-cleaning robots can receive 15% of the price, up to 500 yuan per item and limited to one item per category per person. New purchases of new energy passenger cars are also covered, at 6% of the price up to 13,000 yuan per vehicle.

**Links:**

- [中国政府网 — 关于2027年实施大规模设备更新和消费品以旧换新政策的通知](https://www.gov.cn/zhengce/zhengceku/202612/content_7089956.htm)
- [光明网 — 2027年「国补」政策：手机等品类不再进入补贴范围，扫地、擦窗机器人最高补500元](https://m.gmw.cn/2026-12/30/content_1304599438.htm)

**Commentary:** After two years of national subsidies, phones lose that price support, putting more pressure on manufacturers' pricing and promotion strategies next year.

---

## III. Chips, Compute & Capital

### 10. The Information: Oracle lines up to $15.7 billion in borrowing from Broadcom to buy OpenAI's custom chips (US / compute financing)

**Summary:** The Information reported on December 29, citing two people familiar with the matter, that Oracle has arranged to borrow up to $15.7 billion from Broadcom to buy OpenAI's custom Jalapeño chips, and could own the chips and lease them to OpenAI. Total purchases could exceed the loan, which is the first financing arrangement of its kind for OpenAI. The two companies had separately disclosed loans with matching terms in regulatory filings without naming the counterparty or the chips; Oracle can draw funds through March 29, 2029, at a fixed annual rate of 5.5% and repay each draw in quarterly installments over five years. Reuters could not immediately verify the report, and the three companies did not immediately respond.

**Links:**

- [CNBC — Oracle lines up to $15.7 billion to buy OpenAI chips, report says](https://www.cnbc.com/2026/12/30/oracle-broadcom-financing-openai-chips.html)
- [The Hindu BusinessLine — Oracle borrowing up to $16 billion to buy OpenAI's Jalapeño chips](https://www.thehindubusinessline.com/info-tech/oracle-borrowing-up-to-16-billion-to-buy-openais-jalapeno-chips/article71871244.ece)

**Commentary:** A chip supplier lending to a cloud provider to buy chips it helped design speeds up deployment and ties the credit risk of all three companies more closely together.

---

### 11. Reuters: Google expects its chip output to roughly match Nvidia's next year, and Meta agrees to lease most of Crux AI's 2027 TPU capacity (US / AI chips)

**Summary:** Reuters reported on December 29, citing two people familiar with the plans, that Google expects its chip production volumes at contract manufacturers such as TSMC to roughly match Nvidia's next year. Another person said Meta recently agreed to lease most of the 2027 TPU capacity held by Crux AI, a joint venture backed by Google and Blackstone. The report said customers are more willing than a year ago to consider alternatives from AMD and Google, though Nvidia still expects revenue to grow 75% in its next fiscal year. Google and Crux AI declined to comment, and Nvidia and Meta did not respond to requests for comment.

**Links:**

- [Reuters（Investing.com） — Nvidia’s grip on AI market loosens as Huang’s troubles persist](https://www.investing.com/news/stock-market-news/nvidias-grip-on-ai-market-loosens-as-huangs-troubles-persist-5106307)
- [Reuters（Yahoo Finance） — Nvidia's grip on AI market loosens as Huang's troubles persist](https://finance.yahoo.com/technology/ai/articles/nvidias-grip-ai-market-loosens-170325560.html)

**Commentary:** Chip counts do not translate directly into compute or revenue, but a credible alternative supply will first strengthen large customers' bargaining power with Nvidia.

---

### 12. Huawei expects 2026 sales revenue above 1 trillion yuan and will concentrate resources on AI computing infrastructure in 2027 (China / compute)

**Summary:** Huawei rotating chairman Eric Xu said in a New Year message on December 30 that the company's 2026 sales revenue is expected to exceed 1 trillion yuan, a record high; the Ascend 950 series has begun serving internet companies and model developers at scale, and HarmonyOS phones, tablets, and PCs now number more than 100 million. Calling computing infrastructure a "certain major opportunity," he asked that limited resources go to building competitive AI factories, resolving supply bottlenecks, and building out computing infrastructure. Xu also said geopolitical uncertainty will keep advanced process nodes, underlying equipment, and materials in short supply for a long time. Huawei will stick to its hardware strategy, with its Pangu models positioned to support intelligence in its own products and computing platforms and to remain open source.

**Links:**

- [华为 — 2027年新年致辞：战略聚焦，激发活力，全力以赴抓住时代机遇](https://www.huawei.com/cn/special-release/new-year-message-2027)
- [经济观察网 — 华为2026年销售收入预计超万亿元，徐直军定调2027年七项重点工作](https://www.eeo.com.cn/2026/1230/1145613.shtml)

**Commentary:** Huawei has made selling hardware its core and put its models in service of the Ascend ecosystem, so the ceiling on its growth depends largely on access to advanced process nodes.

---

### 13. Bloomberg: Italy drops bid for an EU AI gigafactory as participants doubt demand can justify the investment (Europe / infrastructure)

**Summary:** Bloomberg reported on December 29, citing people familiar with the matter, that Italy will not bid for an EU AI gigafactory before the December 30 deadline, as the consortium including the Italian government, Telecom Italia, and defense group Leonardo doubts that demand for computing power can justify the cost. Italy had eyed one of three large sites, each requiring at least 100,000 AI chips and eligible for up to €1 billion in EU support. The EU plans up to seven gigafactories, and most of the public funding still needs approval in the bloc's next budget. The Italian government, Telecom Italia, Leonardo, and Poste Italiane declined to comment to Bloomberg, and none has officially announced the decision.

**Links:**

- [The Next Web — Italy won’t bid for one of the EU’s AI gigafactories, Bloomberg reports](https://thenextweb.com/news/tim-italy-ai-gigafactory-bid-dropped)
- [Reuters（CNA） — TIM drops board review of Italy's bid for EU-backed AI gigafactory, sources say](https://www.channelnewsasia.com/business/tim-drops-board-review-italys-bid-eu-backed-ai-gigafactory-sources-say-6740121)

**Commentary:** Public money covers only part of the cost, and European operators without long-term anchor customers are unwilling to bear the risk of chip depreciation alone.

---

## IV. Models & Products

### 14. Alibaba releases three Qwen-Audio-4 speech models, with part of post-training done on its in-house Zhenwu chips (China / speech models)

**Summary:** Alibaba released the Qwen-Audio-4 series on December 30, comprising models for real-time interaction, speech synthesis, and speech recognition, all available by API on the Qwen AI platform, with real-time voice interaction starting at 0.18 yuan per minute. The full-duplex Qwen-Audio-4-Live can listen and speak at once, letting users modify or cancel instructions by voice mid-task; the synthesis model supports 138 languages and 24 dialects and ranks first in Artificial Analysis evaluations for both speech synthesis and voice cloning. The recognition model supports 153 languages and can separate multiple speakers in real time. Part of the post-training ran on the Zhenwu 810 chip designed by T-Head, with each card processing 4.65 million tokens and 60 hours of speech per hour.

**Links:**

- [上海证券报 — 阿里发布新一代语音模型Qwen-Audio-4系列](https://www.cnstock.com/commonDetail/849657)
- [TechNode — Alibaba launches Qwen-Audio-4 models trained partly on its own AI chips](https://technode.com/2026/12/30/alibaba-launches-qwen-audio-4-models-trained-partly-on-its-own-ai-chips/)

**Commentary:** The in-house chips handle only part of post-training for now, but this is a concrete step in Alibaba's move to shift model training onto domestic computing hardware.

---

### 15. Xiaomi releases robot foundation model Xiaomi-Robotics-2, which worked 20 hours straight in its car factory and is slated for open sourcing (China / embodied AI)

**Summary:** Xiaomi released the generalist robot foundation model Xiaomi-Robotics-2 on December 30, saying a single set of weights can complete more than 200 open-ended tasks from natural-language instructions in environments unseen during training, without extra fine-tuning. In a quantitative evaluation of 48 open-ended tasks over 96 trials, the model averaged a 54.2% success rate, with tool use at 27.8%. Xiaomi said the model drove two robots that worked autonomously for 20 consecutive hours at its car factory, folding 3,294 bins, and completed a laundry and tidying task lasting more than 25 minutes in a home. The company plans to open-source the model and offer API access soon.

**Links:**

- [Xiaomi Robotics — Xiaomi-Robotics-2](https://robotics.xiaomi.com/zh/xiaomi-robotics-2.html)
- [IT之家 — 小米发布 Xiaomi-Robotics-2，汽车产线连续打工 20 小时](https://www.ithome.com/1/049/685.htm)

**Commentary:** A single factory task can now run for long stretches, but with open-ended success just above half, general-purpose home robots remain clearly short of reliable delivery.

---

## Today's Summary

- **Security and privacy at frontier labs came under pressure at once:** Code from two of Google's Gemini 4 models was stolen, and Anthropic faced successive challenges over its device-check test and its Opus 5.6 data retention policy.
- **Financial systems strengthened their defenses:** Major Chinese banks resumed manual checks on corporate payments, and India's central bank reportedly ordered banks to run mandatory simulated-attack tests.
- **Oversight and public funding stepped up:** Five tech CEOs will appear before the US Congress in February, South Korea approved 4.645 trillion won for frontier AI, and China shifted subsidies away from phones and similar goods toward areas such as cleaning robots.
- **Compute investment diverged:** Oracle is reportedly using Broadcom financing to buy OpenAI chips and Google's TPUs and Huawei keep expanding, while Italy reportedly withdrew from the EU gigafactory contest over doubts about demand.

**Daily Framing:** In the AI and tech cycle, today was a day when trust came under strain alongside big bets on compute—security incidents and regulatory scrutiny piled up while companies and governments kept pouring money into the 2027 race for computing power.

---

*This digest is compiled from real-time search results and is for reference only.*
