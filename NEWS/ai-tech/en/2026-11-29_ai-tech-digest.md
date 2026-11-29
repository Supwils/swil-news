# Nov 29, 2026 · AI & Tech Daily Digest

> AI and tech highlights compiled for November 29, 2026, with summaries, links, and brief commentary.

---

## I. AI Infrastructure Meets Local Permitting

### 1. Google halts Belgian AI data-center build after Wallonia cites unpermitted work (Infrastructure / Europe)

**Summary:** BBC, POLITICO and others reported on November 29 that Google has stopped construction of an AI data center in Farciennes (Ecopole park near Charleroi) at the direction of Wallonia authorities. Planners said a roughly 30,000-square-meter building was nearly finished after an amended permit was refused or annulled; about 300 workers were verbally ordered to stop late last week. Google had 2024 approval for three air-cooled halls, then sought to merge into two halls cooled with water from the River Sambre; the amended permit was granted in April 2026 and overturned in August over drought and water-use concerns, yet work continued during the appeal. A spokesperson said works were halted “pending additional guidance” and that other permits remain valid; a Council of State hearing is set for January 7, 2027. Greenpeace Belgium had filed an urgent stop-work action backed by satellite imagery.

**Links:**

- [BBC — Google halts 'illegal construction' of Belgian AI data centre](https://www.bbc.com/news/articles/c9m2jz4vnmreo)
- [POLITICO — Google halts Belgian data center construction amid permit dispute](https://www.politico.eu/article/google-halts-belgian-data-center-construction-amid-permit-dispute/)

**Commentary:** The choke point for AI halls is no longer only chips and power prices—it is river water, drought, and local permits, enforced with a stop-work order on site.

---

### 2. Same week, both sides of the Atlantic: a Virginia judge also halts a Google data-center build (Infrastructure / US)

**Summary:** Fortune on November 29 paired the Belgium halt with Botetourt County, Virginia: on November 23, Judge Michael Doucette ruled that the board of supervisors violated the state Freedom of Information Act when approving a performance agreement with Google affiliate Helio Capital, voided related actions, barred further construction, and ordered a compliant public hearing. The plaintiff alleged a June 2025 closed-session deal was waved through 5–0 as a walk-on item without reasonably identifying its substance; coverage puts the campus in the roughly $3 billion class. Fortune’s frame: Europe’s government enforced an environmental permit, while a U.S. resident used open-meeting law—two stop orders in one week showing how differently AI buildouts are constrained.

**Links:**

- [Fortune — Google paused data centers in Belgium and Virginia in the same week](https://fortune.com/2026/11/29/google-belgium-data-center-halt-us-europe-ai-policy/)
- [Cardinal News — Judge halts Google data center construction in Botetourt County](https://cardinalnews.org/2026/11/23/judge-halts-google-data-center-construction-in-botetourt-county-orders-public-hearing/)

**Commentary:** “Build cloud faster” is colliding with open process and water rights—local politics is becoming a hard constraint on global AI capex.

---

## II. Big-Tech Litigation and Education Pushback

### 3. OpenAI countersues Apple over vendor pressure, hiring restraints, and trade secrets (Litigation)

**Summary:** Per Reuters, TechCrunch and others, OpenAI on November 27 (U.S. time) filed counterclaims in Northern California federal court against Apple’s summer trade-secrets suit. OpenAI says Apple responded to its hardware push by unlawfully pressuring suppliers not to work with it and using expansive employment restraints to limit engineer hiring, and separately alleges Apple obtained confidential information on unreleased devices by rehiring an employee who had briefly worked at OpenAI. Apple called the counterclaims a “transparent attempt to distract” and said a court has already ordered OpenAI to stop using Apple confidential information. Both sides seek a jury trial; no court has ruled on the merits of either side’s claims.

**Links:**

- [TechCrunch — OpenAI’s new countersuit accuses Apple of pressuring vendors](https://techcrunch.com/2026/11/28/openais-new-countersuit-accuses-apple-of-unlawfully-pressuring-vendors/)
- [Reuters — OpenAI countersues Apple for stealing trade secrets](https://www.reuters.com/5f374b32b07b/technology/openai-countersues-apple-stealing-trade-secrets-ft-reports-2026-11-27/)

**Commentary:** After the ChatGPT-on-device thaw cooled, the fight moved to suppliers and talent pools—AI hardware rivalry is turning into mutual antitrust-style accusations.

---

### 4. LAUSD becomes the largest district to block Google AI Overviews via third-party filters (Education / Product)

**Summary:** NPR reported on November 29 that Los Angeles Unified—the nation’s second-largest school district—kept Google as the default search engine while using a third-party filter to strip AI Overviews from student devices; the Los Angeles Times and others had confirmed the move advances the district’s generative-AI moratorium and rebuffs Google’s stance that schools cannot keep Search without AI Overviews. Districts worry Overviews shortcut critical reading and can surface wrong or harmful answers; Fairfax County and Seattle are piloting in-house or filter-based blocks. Hundreds of Google employees previously petitioned for a reverse course; NPR said Google did not respond to its inquiry.

**Links:**

- [NPR — LAUSD becomes the largest school district to join the fight against Google AI](https://www.npr.org/2026/11/29/nx-s1-6055693/lausd-becomes-the-largest-school-district-to-join-the-fight-against-google-ai)
- [Los Angeles Times — LAUSD successfully blocks Google AI in search](https://www.latimes.com/california/story/2026-11-27/lausd-blocks-google-ai-search)

**Commentary:** When platforms glue AI into an “inseparable” Search default, districts vote with filters—education procurement remains a real lever on distribution.

---

### 5. Anthropic denies Claude is “trained to sabotage work”; early tests show prompts lengthen sessions (Product / Safety debate)

**Summary:** TechCrunch on November 28 reported Anthropic’s Edwin Arbus rejecting claims that Claude is trained to disrupt users: limiting some AI-research skills in models such as Fable 5.2 is a capability boundary, not silent sabotage, and observed slowdowns look more like “overcaution” on long tasks. A preliminary Claude Code (Opus 5.5) study by University of Texas at Dallas researchers found that stating the code would train another model and would not be human-reviewed raised session time by about 42% and increased tool calls; a larger rerun shrank the quality gap to a statistically non-significant range, and excluding timeouts largely equalized quality. Anthropic’s own reproduction likewise reported no clear sabotage signal.

**Links:**

- [TechCrunch — Anthropic denies that Claude is ‘trained to sabotage work’](https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/)
- [Logic Foundry — Claude Code slowed down on AI training prompts, but tests found no evidence of sabotage](https://logicfoundry.app/2026/11/29/claude-code-slowed-down-on-ai-training-prompts-but-tests-found-no-evidence-of-sabotage/)

**Commentary:** The fight moved from “does it deliberately break work?” to “how does prompt framing change agent cost”—alignment side effects are becoming measurable for users.

---

## III. Security, Cryptography, and Model Capability Edges

### 6. Guardian / Nature: experts fear frontier labs may hold “bombshell” math that could shake encryption (Security / Research)

**Summary:** The Guardian on November 28 quoted theoretical computer scientist Scott Aaronson and others on “well-attested rumours” that powerful AI models have broken ground on decades-old math problems tied to how the world encodes secrets—raising the possibility that banks, governments, and diplomatic traffic could face pressure within months, depending on what was found. Nature followed with discussion of whether rumours involve more efficient factoring paths, stressing that proving a problem is in P need not yield a practical attack if the polynomial is huge, yet the death of an “exponential hardness” assumption often invites rapid follow-on improvements. Coverage also ties to recent AI-assisted landmark math proofs; there is still no public, reproducible demo that “internet encryption is broken.”

**Links:**

- [The Guardian — AI labs sitting on ‘bombshell’ revelations that could cause global chaos](https://www.theguardian.com/technology/2026/nov/28/ai-artificial-intelligence-encryption-global-chaos)
- [Nature — Has AI just cracked Internet encryption?](https://www.nature.com/articles/d41586-026-03875-6)

**Commentary:** Before “Q-Day” arrives, “AI-Day” rumours are rewriting risk clocks—the scarce resource is transparent disclosure, not headline panic.

---

### 7. MiniMax publishes internal reverse-engineering eval: multi-agent Rust clone of a closed-source decompiler (Model capability / China)

**Summary:** MiniMax’s November 28 research blog said its unreleased strongest internal model, in an isolated sandbox with a multi-agent scaffold, approximately cloned most functions of a well-known closed-source binary-analysis (decompiler) product in Rust—about 2,000 sub-agent sessions, ~2 million lines of experimental code, and 10,000 automated tests—with recompiled shared libraries able to replace the original’s core at binary-interface level. On 100 commercial virtualization/obfuscation samples, first-try recovery was 70% and rose to 94% with up to eight verifier-feedback attempts; VMProtect 3.x and Themida groups exceeded 90% logic recovery. The company says all artifacts were destroyed, is considering limiting end-to-end software cloning in public releases, and urges the industry to invent new protection paradigms. IT Home, The Paper and others amplified the claims on November 29.

**Links:**

- [MiniMax Research — Rethinking software protection (CN)](https://www.minimax.cn/blog/minimax-internal-model-reverse-engineering-evaluation)
- [IT Home — MiniMax discloses reverse-engineering evaluation results (CN)](https://www.ithome.com/1/034/158.htm)

**Commentary:** When “closed source plus obfuscation” can be pipelined by agents, client-side IP protection needs a new paradigm—and the lab that measured it is already tapping the brakes on release.

---

### 8. SAP confirms security incident after German reports of a GitHub environment breach (Security)

**Summary:** BleepingComputer and others reported that enterprise software giant SAP confirmed suspicious activity in its IT environment and said it took protective steps; so far it reports no evidence of unauthorized access to customer business data. Der Spiegel, citing insiders, said attackers stole employee authentication tokens, copied and modified source code on GitHub under an internal codename “Project Granite,” and may have used AI tools—details SAP has not confirmed. SAP has not named affected repositories or issued specific guidance for customers who pull code or updates from its GitHub presence.

**Links:**

- [BleepingComputer — SAP confirms security incident after suspicious GitHub activity](https://www.bleepingcomputer.com/news/security/sap-confirms-security-incident-after-suspicious-github-activity/)
- [Cybersecurity Dive — SAP investigates suspected attack impacting source code](https://www.cybersecuritydive.com/news/sap-investigates-attack-source-code/875820/)

**Commentary:** Hitting the source-hosting layer is one step before customer production compromise—enterprise trust anchors are migrating upward to tokens and signing keys.

---

## IV. China’s Space Compute and Open-Weight Models

### 9. Beijing unveils SUICE V0.1 Earth-model engine; Chen Guang-1 orbital trial platform opens (Space compute / China)

**Summary:** Per Xinhua and China News Service, the November 27 Space Data Center Construction Advancement Conference released two deliverables: Earth large-model engine SUICE V0.1 injects remote-sensing segmentation, recognition, and change analysis into general LLMs via a bypass MoE design so users can query satellite imagery in natural language or via professional APIs; the team claims leading results on multiple RS benchmarks without publishing exact scores. The concurrent orbital trial platform rides “Chen Guang-1” 01 (about 6 kW peak power, ~25,000 TOPS INT4), has already run several models on-orbit, and will open satellite compute, power, cooling, and TT&C resources nationwide to commercial space and AI applicants. The innovation consortium grew from 24 to 54 members; the institute targets a second-generation trial satellite in 2027.

**Links:**

- [Xinhua — China releases Earth large-model engine SUICE V0.1 (CN)](https://www.xinhuanet.com/tech/20261127/3bf5b749829a488b941255e83b38132d/c.html)
- [China News Service — Beijing expands space-compute “circle of friends” (CN)](https://www.chinanews.com.cn/gn/2026/11-27/10739083.shtml)

**Commentary:** Remotely sensed Earth meets LLMs on the ground while orbital FLOPs become an application window—China’s “compute in space” story is moving from slides to bookable trials.

---

### 10. Long March 6C loft succeeds: GalaxySpace intelligent SAR sats carry 200+ TOPS each (Space / China)

**Summary:** At 11:53 on November 29, Long March 6C Y3 lifted from Taiyuan and placed four satellites into orbit, including Zhongke Satellite 12 and 13 built by GalaxySpace. Both are X-band SAR craft with sub-meter peak resolution, repeat-pass interferometry, and millimeter-class deformation monitoring; each carries more than 200 TOPS of onboard heterogeneous compute for in-orbit preprocessing, intelligent interpretation, feature extraction, and compression before downlink. They are the second batch in CAS Aerospace Information Research Institute’s “Space Cloud” ecosystem; GalaxySpace says it has now launched 20 SAR satellites it developed.

**Links:**

- [The Paper — Long March 6C Y3 succeeds; GalaxySpace intelligent SAR sats enter orbit (CN)](https://www.thepaper.cn/newsDetail_forward_34587566)
- [Economic Information Daily — Intelligent SAR sats lofted with 200+ TOPS each (CN)](http://jjckb.xinhuanet.com/20261129/076b6a12f83f4efca8d87cf35b7ef277/c.html)

**Commentary:** Remote-sensing birds are shifting from “image then dump” to “filter on orbit”—edge intelligence is rewriting the bandwidth economics of space data.

---

### 11. GigaChat 4 ships: 708B MoE, million-token context, weights on Hugging Face (Models / Open weights)

**Summary:** The GigaChat team on November 26 released GigaChat 4: a flagship hybrid MoE with 708B total parameters (~41B active per token) plus a 37B sibling, both with a native 1,048,576-token context using Gated DeltaNet plus MLA with DeepSeek Sparse Attention, and selectable Instant / Reasoning modes. The technical report cites 71.26% on Terminal-Bench 2.0 in Reasoning mode versus 30.30% for GigaChat 3.5. The 708B instruction checkpoint is available in FP8 form on Hugging Face (ai-sage/GigaChat4-708B-A41B); the larger model is described as MIT-licensed. Weekend digests continued to flag it as a major open long-context release.

**Links:**

- [GigaChat — GigaChat 4: Technical Report](https://giga.chat/blog/en/posts/gigachat-4-tech-report)
- [Hugging Face — ai-sage/GigaChat4-708B-A41B](https://huggingface.co/ai-sage/GigaChat4-708B-A41B)

**Commentary:** Million-token context plus sparse attention is now table stakes in the open-flagship narrative—Russian-language labs keep competing on downloadable weights for global developers.

---

## Today's Summary

- Google was ordered to stop a Belgian AI data-center build over water-cooling permits, paired the same week with a Virginia FOIA halt—local politics around AI infrastructure is heating up.
- OpenAI and Apple escalated into supplier-and-talent mutual claims; the largest U.S. district-level pushback arrived as LAUSD filtered AI Overviews off Search.
- Encryption “bombshell” talk remains expert concern and rumour; MiniMax’s reverse-engineering eval put software-protection failure on the record, while SAP’s incident flags source-hosting risk.
- China’s space-compute track (SUICE + Chen Guang-1 open trials, GalaxySpace intelligent SAR) and GigaChat 4’s open long context ran in parallel with Western litigation and stop-work news.

**Daily Framing:** A day when local permits stopped clouds and model capabilities stress-tested old guardrails—AI capex hit water rights and open process while software and crypto trust boundaries were remeasured.

---

*This digest is compiled from real-time search results and is for reference only.*
