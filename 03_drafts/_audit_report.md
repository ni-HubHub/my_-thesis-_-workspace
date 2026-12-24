# 事實稽核報告（Fact Audit Report）：戰略敘事三層次分析架構

- **稽核角色**：角色 D：事實稽核員（Fact Auditor & Method Critic）
- **稽核對象**：`03_drafts/_evidence_list.md`（`[EV-01]` 至 `[EV-05]`）
- **查核方法**：於完全隔離之獨立上下文中，以英文學術關鍵詞重新呼叫 `literature-workflow::search_paper_chunks` 進行向量檢索，並直接讀取 `01_papers/extracted_text/` 對應原始 Markdown 檔案，逐字比對書目資訊、原文存在性、頁碼／章節／行號錨點、繁體中文摘要忠實度、一二手引述區辨、證據屬性分類及推論邊界。

---

## 一、稽核判定總覽表

| 證據編號 | 文獻來源 | 原標註屬性 | 稽核判定標籤 | 核心查核結果摘要 |
| :--- | :--- | :--- | :---: | :--- |
| `[EV-01]` | Roselle, Miskimmon, & O’Loughlin (2014) | 理論定義（第一手原創作者群理論文本） | **`[通過]`** | 書目、原文、p. 76 頁碼與第 113–117 行錨點全數正確；建議摘要註明原文第二層用語為 `National Narratives`。 |
| `[EV-02]` | Krivokhizh & Soboleva (2023) | 二手引述（轉引 Miskimmon et al., 2013） | **`[通過]`** | 書目、原文、章節與第 55–57 行錨點全數正確，二手引述標示明確且忠於原文。 |
| `[EV-03]` | Barrinha & Turner (2024) | 二手引述（轉引 2017 年編輯專書） | **`[通過]`** | 書目、原文、p. 73 與第 43 行錨點全數正確；建議摘要註明原文第三層用語為 `policy narratives`。 |
| `[EV-04]` | Retzmann (2025) | 實證研究發現（含概念應用） | **`[推論過度]`** | **嚴重屬性誤判與脈絡截斷**：第 61 行屬於「理論架構／文獻回顧」節的概念舉例，非實證研究發現；且原文尾句（遭截斷）明確聲明本文不採三層次框架而改採 master/sub-narratives。 |
| `[EV-05]` | Barrinha & Turner (2024) | 實證研究發現 | **`[通過]`** | 書目、原文、p. 91 `Conclusion` 章節與第 243 行錨點全數正確，原文充分支持三層次敘事跨國實證連動之論述。 |

---

## 二、逐筆詳細稽核結果

### 1. `[EV-01]` Roselle, Miskimmon, & O’Loughlin (2014)

- **四態判定標籤**：**`[通過]`**
- **獨立檢索與原文核對片段**（來源：`01_papers/extracted_text/Strategic_narrative_A_new_means_to_under.md`，第 113–117 行）：
  > "It may be worthwhile to highlight or understand narratives at three different levels (Miskimmon et al., 2013) and to give some examples. These levels and narratives at them are inextricably linked. First are International System Narratives that describe how the world is structured, who the players are, and how it works. Examples would include narratives such as the Cold War, the War on Terror, and the rise of China. The War on Terror narrative, for example, sets out states as protecting individuals from non-state actors known as terrorists in a battle for security. A War on Terror narrative may constrain policymaking if, for example, a political actor is defined as a terrorist by others in the world."
  >
  > "At a second level are National Narratives that set out what the story of the state or nation is, what values and goals it has (Holsti, 1970; Thies, 2012a, 2012b; Walker, 1987). Examples of national narratives include the US as peace-loving and historically committed to freedom and democracy (in the US), and the US as world bully (in other parts of the world). Berenskoetter (2013: 3) identifies a biographical narrative of the state that delineates ‘an experienced space (giving meaning to the past) intertwined with an envisioned space (giving meaning to the future) and delineated through horizons of experience and of possibility, respectively’."
  >
  > "Finally, there are Issue Narratives that set out why a policy is needed and (normatively) desirable, and how it will be successfully implemented or accomplished. Issue Narratives set governmental actions in a context, with an explanation of who the important actors are, what the conflict or issue is, and how a particular course of action will resolve the underlying issue. This is related to Alexander George’s work on policy legitimacy in which he argues that policies must be explained to political elites and the public, at home and abroad, and that this explanation should communicate that the policy is right or good, and can be achieved (George, 1989)."
- **實際來源錨點**：
  - 檔案：`01_papers/extracted_text/Strategic_narrative_A_new_means_to_under.md`
  - 頁碼：p. 76（位於第 105 行頁碼 `76` 與第 123 行頁碼 `77` 之間）
  - 章節：`## **Strategic narratives as power resources**`（第 81 行起始）
  - 行號：第 113–117 行
- **7 項查核細目**：
  1. 書目資訊：Laura Roselle, Alister Miskimmon, & Ben O’Loughlin (2014), *Media, War & Conflict*, 7(1), 70–84, DOI: 10.1177/1750635213516696，核對第 5–15 行完全正確。
  2. 英文原文真實性：逐字完全吻合。
  3. 頁碼、章節及行號錨點：完全正確。
  4. 繁體中文摘要忠實度：忠於原文。惟原文第二層名稱為 `National Narratives`（國家敘事），摘要譯為「國家（身分）敘事」，雖與該作者群 2013 年專書之 Identity Narratives 相通，仍建議明確區分術語。
  5. 一二手引述區辨：屬原創作者群親自發表之理論論文，雖句首括號提及 `(Miskimmon et al., 2013)`，但可視為第一手理論定義來源，且 `_evidence_list.md` 已誠實註明 2013 原著未入庫。
  6. 證據屬性分類：「理論定義（第一手原創作者群理論文本）」正確。
  7. 過度推論檢查：無過度推論，充分支持三層次敘事之概念界定。
- **具體修正建議**：無須退回；建議於繁體中文摘要微調註記「原文第二層稱為『國家敘事（National Narratives）』」，以保持術語精確性。

---

### 2. `[EV-02]` Krivokhizh & Soboleva (2023)

- **四態判定標籤**：**`[通過]`**
- **獨立檢索與原文核對片段**（來源：`01_papers/extracted_text/2023_Krivokhizh_Strategic_Narratives_in_China’s_Bid.md`，第 55–57 行）：
  > "According to the classification suggested by Miskimmon, O’Loughlin, and Roselle, there are three types of strategic narrative. First, there are system narratives, which are about the nature, structure, and transformations of the international system that define relations between the actors in this system. A classic example of a system narrative is the Cold War narrative. Second, there are identity narratives, which are about particular actors, their interests, reputation, reliability, role, and place in the system. Finally, there are issue narratives, which focus on particular policies and norms in international relations, such as human rights or nonproliferation of nuclear weapons [Ibid., pp. 10–1]."
- **實際來源錨點**：
  - 檔案：`01_papers/extracted_text/2023_Krivokhizh_Strategic_Narratives_in_China’s_Bid.md`
  - 頁碼：Online First 版型內文無個別頁碼標註（首頁標示總頁碼 `pp. 178–192`；引文內 `[Ibid., pp. 10–1]` 係指被引用之 Miskimmon et al., 2013 原書頁碼）
  - 章節：`## **Strategic Narratives: A Conceptual Framework**`（第 51 行起始）
  - 行號：第 55–57 行
- **7 項查核細目**：
  1. 書目資訊：S. Krivokhizh & E. Soboleva (2023), *International Organisations Research Journal*, 18(2), 178–192, doi:10.17323/1996-7845-2023-02-09，核對第 3–15 行與第 29 行完全正確。
  2. 英文原文真實性：逐字完全吻合。
  3. 頁碼、章節及行號錨點：完全正確。
  4. 繁體中文摘要忠實度：忠於原文，無曲解或腦補（摘要精簡了「界定體系中行為者間關係」，不影響核心定義）。
  5. 一二手引述區辨：已明確標示為「二手引述（綜述性回顧文獻轉引 Miskimmon, O’Loughlin, & Roselle, 2013）」，無冒充第一手之問題。
  6. 證據屬性分類：「二手引述」正確。
  7. 過度推論檢查：無過度推論。
- **具體修正建議**：無須修改，可直接採用作為二手概念綜述佐證（正式行文時應依規範標註為轉引）。

---

### 3. `[EV-03]` Barrinha & Turner (2024) — 概念定義轉引

- **四態判定標籤**：**`[通過]`**
- **獨立檢索與原文核對片段**（來源：`01_papers/extracted_text/Strategic narratives and the multilateral governance of cyberspace  The cases of European Union  Russia  and India.md`，第 43 行）：
  > "According to these authors, strategic narratives can be of three different types: system, identity, and policy. System narratives tell stories of how the international system works, including who its main actors are, and which of those “pose a challenge to the system” (Roselle, 2017, p. 57), whereas identity narratives “shape perceptions of what is appropriate for a state to do in any given context” (Miskimmon & O’Loughlin, 2017, p. 112). Finally, policy narratives “outline how an actor views the appropriate response to address a political challenge or crisis and articulates a position based on material interest, and/or, what is/might be a normatively desirable outcome” (Miskimmon & O’Loughlin, 2017, p. 112)."
- **實際來源錨點**：
  - 檔案：`01_papers/extracted_text/Strategic narratives and the multilateral governance of cyberspace  The cases of European Union  Russia  and India.md`
  - 頁碼：p. 73（位於第 37 行頁碼 `73` 與第 47 行頁碼 `74` 之間）
  - 章節：導論正文（位於 `##### ABSTRACT` 之後、`#### Narratives matter` 小節之前）
  - 行號：第 43 行
- **7 項查核細目**：
  1. 書目資訊：André Barrinha & Rebecca Turner (2024), *Contemporary Security Policy*, 45(1), 72–109, DOI: 10.1080/13523260.2023.2266906，核對第 5–21 行完全正確。
  2. 英文原文真實性：逐字完全吻合。
  3. 頁碼、章節及行號錨點：完全正確（且已正確註明括號內頁碼屬被引用之 2017 年編輯專書章節）。
  4. 繁體中文摘要忠實度：忠於原文，唯原文第三層稱為 `policy narratives`，摘要寫為「政策（即議題）敘事」。
  5. 一二手引述區辨：已明確標示為「二手引述」，無冒充第一手之問題。
  6. 證據屬性分類：「二手引述」正確。
  7. 過度推論檢查：無過度推論。
- **具體修正建議**：建議在繁體中文摘要說明「作者以 `policy narratives`（政策敘事）對應原架構之第三層次」，避免讀者誤以為原文直接出現 `issue narratives` 字樣。

---

### 4. `[EV-04]` Retzmann (2025)

- **四態判定標籤**：**`[推論過度]`**（兼涉**證據屬性分類錯誤**與**原文關鍵轉折句遺漏**）
- **獨立檢索與原文核對片段**（來源：`01_papers/extracted_text/2025_Retzmann_Narratives_of_Competition,_Competit.md`，第 61 行完整段落）：
  > "The distinction of master and lower-level narratives is not the only way to identify different layers of narratives that have been proposed in the literature. Miskimmon et al. (2013), for instance, differentiate between system, identity, and issue narratives. Identities are crucial for the unfolding of competition and will be discussed in more detail below. In addition, narratives on the technology competition are connected to both system and issue narratives. The democracyvs.-autocracy narrative can, for example, be described as a system narrative, while the digital authoritarianism narrative is an issue narrative that is, however, closely linked to the system narrative. **But while these can be helpful distinctions, the present article is more focused on exploring the way narratives shift over time and intertwine or compete with each other.**"
- **實際來源錨點**：
  - 檔案：`01_papers/extracted_text/2025_Retzmann_Narratives_of_Competition,_Competit.md`
  - 頁碼：p. 3（位於第 49 行頁碼 `3` 與第 75 行頁碼 `4` 之間）
  - 章節：`## **Storytelling and United States–China Relations**`（第 43 行起始）——註：此節依第 41 行所述為本文之**理論架構章節（theoretical framework）**，第 69 行方為 `## **Method**`，第 83 行起方為實證分析。
  - 行號：第 61 行
- **7 項查核細目**：
  1. 書目資訊：Nike Retzmann (2025), *Global Studies Quarterly*, 5, ksaf036，核對第 1–7 行與第 21 行正確。
  2. 英文原文真實性：`_evidence_list.md` 所引前段文字真實存在（含掃描連字 `democracyvs.-autocracy`），**但刻意或無意截斷了該段最後一句關鍵轉折句**（`"But while these can be helpful distinctions, the present article is more focused on exploring the way narratives shift over time and intertwine or compete with each other."`）。
  3. 頁碼、章節及行號錨點：p. 3、章節標題與第 61 行錨點正確。
  4. 繁體中文摘要忠實度：**未完全忠於該段原文**。摘要開頭寫「在 2000 至 2023 年美中科技競爭的實證脈絡中⋯⋯」，此研究時間範圍係取自前文導論（第 33 行）與方法論（第 71 行），並非第 61 行本身之內容；且摘要略去作者明確表示本文並不以該三層次分類為主軸的轉折聲明。
  5. 一二手引述區辨：此處係二手引述 Miskimmon et al. (2013) 並進行概念舉例，未標示為二手引述。
  6. 證據屬性分類：**分類錯誤**。`_evidence_list.md` 將其標為「實證研究發現（含對三層次分析架構之概念應用）」，但第 61 行位於理論架構（Theoretical Framework）章節，全文至此尚未進入資料分析，該句僅以 `"for example"` 說明 Miskimmon et al. (2013) 的三層次分類如何「理論上」對應美中科技競爭議題，**屬於理論概念應用／文獻回顧段落，而非實證研究發現**。
  7. 過度推論檢查：**存在推論過度**。將理論回顧章節中作者「順帶舉例並隨即表態不以此為核心分析架構」的段落，包裝成「在 2000–2023 年實證脈絡中發現系統與議題敘事緊密連動、彼此嵌套」，已超出該段原文所能支持的論證強度。
- **具體修正建議**：
  - **方案 A（修正屬性與論述邊界，保留第 61 行）**：將 `[EV-04]` 之證據屬性改為「**理論概念應用／文獻回顧段落（轉引 Miskimmon et al., 2013）**」，補齊該段最後一句轉折句，並將繁中摘要修正為：「Retzmann (2025) 在理論回顧中舉例指出，Miskimmon 等人 (2013) 的三層次分類可用於理解美中科技競爭（例如『民主對抗威權』可視為系統敘事，『數位威權主義』可視為與該系統敘事緊密相連的議題敘事），惟該文後續實證分析主要採用『主導敘事／次級敘事』與互文性架構，而非三層次分類。」
  - **方案 B（改引真正的實證研究發現段落）**：若需引用 Retzmann (2025) 對 2000–2023 年美中科技競爭的**實證發現**，應改引 `## **Introduction**`（第 35 行）或結論章節中關於美國「民主對抗威權（master narrative）」與「數位威權主義（sub-narrative）」以及身分建構的實證結論，同時誠實說明該文實證分析所使用的架構名稱是 `master narrative` 與 `sub-narrative`，而非直接等同於 Miskimmon et al. (2013) 的三層次編碼。

---

### 5. `[EV-05]` Barrinha & Turner (2024) — 跨國實證結論

- **四態判定標籤**：**`[通過]`**
- **獨立檢索與原文核對片段**（來源：`01_papers/extracted_text/Strategic narratives and the multilateral governance of cyberspace  The cases of European Union  Russia  and India.md`，第 243 行）：
  > "Our assumption was that these system and identity narratives would not be autonomous, but rather incorporated in the lowest of the three types—policy narratives. In all cases this assumption stands true. The EU’s force for good identity narrative and rules-based order system narrative directly facilitated its policy narratives around cooperation, development and capacity building; Russia’s identity narratives (Russophobia and anti-Westernism) and system narratives (sovereignty and multilateralism) served to justify Moscow’s policy narrative around norm-entrepreneurship; and even India, whose narratives were the most ambiguous of the three, managed to articulate its narratives around sovereignty (system), multilateralism (system), democracy (identity) and developing nation (identity) to support its policy narrative around technological autonomy and national security."
- **實際來源錨點**：
  - 檔案：`01_papers/extracted_text/Strategic narratives and the multilateral governance of cyberspace  The cases of European Union  Russia  and India.md`
  - 頁碼：p. 91（位於第 239 行頁碼 `91` 與第 253 行頁碼 `92` 之間）
  - 章節：`#### Conclusion`（第 235 行起始）
  - 行號：第 243 行
- **7 項查核細目**：
  1. 書目資訊：與 `[EV-03]` 相同，核對完全正確。
  2. 英文原文真實性：逐字完全吻合（僅略去該段開頭承接 Table 1 之首句，不影響語意）。
  3. 頁碼、章節及行號錨點：完全正確。
  4. 繁體中文摘要忠實度：忠於原文，OEWG 與 AHC 多邊場域亦確實記載於同一頁第 237 行，無腦補或曲解。
  5. 一二手引述區辨：係作者群自身比較研究之實證結論，屬第一手實證研究發現。
  6. 證據屬性分類：「實證研究發現」正確。
  7. 過度推論檢查：原文充分支持「系統敘事與身分敘事並非獨立運作，而是嵌入並支撐／正當化第三層次之政策敘事」的實證論點，無過度推論。
- **具體修正建議**：無須退回；僅建議在正式論文撰寫時，說明 Barrinha & Turner (2024) 將第三層次稱為 `policy narratives`，以與 Roselle et al. (2014) 的 `issue narratives` 術語保持清晰銜接。

---

## 三、給論文撰寫階段（角色 C）之總體建議

1. **立即修正 `[EV-04]` 的使用方式**：在撰寫「系統敘事、身分敘事與議題敘事」相關段落時，**嚴禁**將 Retzmann (2025) 第 61 行的理論舉例當作實證發現來引述；真正能支持三層次「嵌入連動」的實證發現證據為 `[EV-05]`（Barrinha & Turner, 2024）。
2. **統一術語對照說明**：三層次理論在不同的第一手與二手文獻中，第二層曾出現 `National Narratives`（Roselle et al., 2014）與 `Identity Narratives`（Miskimmon et al., 2013; Krivokhizh & Soboleva, 2023; Barrinha & Turner, 2024）；第三層則曾出現 `Issue Narratives` 與 `Policy Narratives`（Barrinha & Turner, 2024）。撰稿時應於行文中簡要交代術語沿革與對應關係，避免混用失真。

---

## 四、第二輪獨立複核結果（Round 2 Verification）

- **複核時間／輪次**：第二輪（針對角色 B 依 HITL Gate 2 裁決修訂後之 `03_drafts/_evidence_list.md`）
- **複核範圍**：`[EV-01]`、`[EV-03]`、`[EV-04]` 修訂項目

### 1. 複核判定總覽

| 證據編號 | 第一輪判定 | 第二輪複核判定 | 修訂查核結果 |
| :--- | :---: | :---: | :--- |
| `[EV-01]` | `[通過]`（附微調建議） | **`[通過]`** | 已明確註記原文第二層術語為 `National Narratives`，並提醒與 `Identity Narratives` 之術語區隔。 |
| `[EV-03]` | `[通過]`（附微調建議） | **`[通過]`** | 已明確註記原文第三層術語為 `policy narratives`，不再直接混同為 `issue narratives`。 |
| `[EV-04]` | **`[推論過度]`** | **`[通過]`** | 已依方案 A 全面修正屬性、補齊原文關鍵轉折尾句、移除過度推論字眼並註明實證架構為 `master narrative`／`sub-narrative`。 |

### 2. 逐筆複核細目

- **`[EV-01]` Roselle, Miskimmon, & O’Loughlin (2014)**：
  - 經重新讀取 `03_drafts/_evidence_list.md` 第 25 行，繁體中文摘要已清楚標示第一層 `International System Narratives`、第二層原文術語為 `National Narratives`（國家敘事），並加註「需注意不同文獻間之理論用語 `National Narratives` 與 `Identity Narratives` 不可直接視為完全相同」，第三層亦標示 `Issue Narratives`。與原文（`Strategic_narrative_A_new_means_to_under.md` 第 113–117 行）完全相符。複核判定：**`[通過]`**。

- **`[EV-03]` Barrinha & Turner (2024)**：
  - 經重新讀取 `03_drafts/_evidence_list.md` 第 57 行，繁體中文摘要已修正為「而原文第三層術語為 `policy narratives`（政策敘事），基於物質利益或規範性理想結果，闡述行為者回應政治挑戰或危機的適當對策」。與原文（`Strategic narratives and the multilateral governance of cyberspace  The cases of European Union  Russia  and India.md` 第 43 行）完全相符。複核判定：**`[通過]`**。

- **`[EV-04]` Retzmann (2025)**：
  - 經重新讀取 `03_drafts/_evidence_list.md` 第 61–73 行並對照原文（`2025_Retzmann_Narratives_of_Competition,_Competit.md` 第 61 行）：
    1. 證據標題與屬性已修正為「理論概念應用／文獻回顧（轉引 Miskimmon et al., 2013）」，不再誤標為實證研究發現。
    2. 英文原文已補齊第一輪遭截斷之關鍵轉折尾句：`"But while these can be helpful distinctions, the present article is more focused on exploring the way narratives shift over time and intertwine or compete with each other."`，逐字與原文第 61 行一致。
    3. 繁體中文摘要已移除「2000 至 2023 年美中科技競爭的實證脈絡」等跨節混拼與過度推論，忠實呈現理論舉例性質，並明確加註「**Retzmann (2025) 實際採用 `master narrative` 與 `sub-narrative` 作為實證分析架構，而非三層次架構**」。
  - 複核判定：**`[通過]`**（全數 5 筆證據 `[EV-01]`–`[EV-05]` 至此均已通過事實稽核，可交付角色 C 進行後續論文草稿撰寫）。
