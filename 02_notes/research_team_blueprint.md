---
type: research_team_blueprint
blueprint_version: "1.0"
project_title: "2025年美中貿易戰敘事策略分析"
topology_pattern: "Orchestrator-Worker + Sequential Pipeline + Adversarial Audit"
agent_count: 4
hitl_gates: 2
created_date: "2026-12-03"
---

# 學術研究多代理團隊設計藍圖：2025年美中貿易戰敘事策略分析

## 1. 團隊總覽與協作拓撲選型 (Team Overview & Topology Selection)

- **設計目標與單代理極限克服：** 本碩士論文《2025年美中貿易戰敘事策略分析》已於 `PROJECT.md (v1.0)` 完成開題定錨，鎖定戰略敘事理論（系統敘事、身分敘事、議題敘事三層級）為核心架構，並以 **2025 年 4 月 1 日至 10 月 31 日**美中政府官方發布文本為正式分析語料（官媒新聞報導僅作背景與脈絡參考，不納入正式內容分析語料），依序回答 RQ1–RQ3。若由單一對話視窗同時執行文獻檢索、章節撰稿與自我審核，極易產生「長上下文中段遺忘」、憑預訓練常識補齊未查證統計數值，以及「自寫自審放水（Self-Confirmation Bias）」等風險。本團隊透過**四代理專責隔離、最小權限工具綁定與結構化工件交接**，確保文獻回顧與章節論證 100% 錨定於本機實證資料。
- **治理原則與原創文獻機制導入：**
  1. **人機共駕治理原則（借鏡 Agent Laboratory, Schmidgall et al., 2025）：** 確立人類總主持人（Human PI）對選題方向、理論詮釋、RQ1–RQ3 定義與正式研究方法之絕對主導權；所有 AI 代理僅作為協作賦能工具，嚴禁無邊界全自動寫作或跳過人類審查閘門（HITL）。
  2. **大綱規劃與文獻檢索分離（借鏡 PaperOrchestra, Song et al., 2026）：** 將「概念大綱規劃」與「文獻檢索萃取」強制拆分為獨立階段與獨立代理，避免寫作大綱受單篇文獻牽引或退化為「一人寫一段」的作者流水帳。
  3. **Reflection 反思與深度查核（借鏡 AI Co-Scientist, Gottweis et al., 2026）：** 事實稽核員須於完全隔離的獨立上下文中，對照草稿與 `search_paper_chunks` 原文執行逐句反思與深度查核，揪出無錨點主張、數據誤差與推論過度。
- **採行協作拓撲組合：** 採「**協調者派工（Orchestrator-Worker）為骨幹，單節寫作採順序流水線（Sequential Pipeline：大綱 $\rightarrow$ 檢索 $\rightarrow$ 起草），品質把關採隔離對抗式稽核（Adversarial Audit）**」之混合拓撲；遇跨 RQ 或跨構面檢索需求時，協調與大綱總監得平行分派檢索子代理彙整證據。
- **範疇嚴格限定（不干預正式內容分析編碼設計）：** 本多代理協作團隊**僅用於文獻檢索、論文寫作及品質稽核**；所有代理不得擅自修改原始文獻、研究問題（RQ1–RQ3）或正式研究方法（LLM 輔助內容分析、人工驗證、描述性統計與質性敘事解讀），亦不改變本研究正式內容分析的編碼設計。
- **前置研究資產盤點（全數就緒）：**
  - 研究規格書：`PROJECT.md`（v1.0 學術空白鎖定與開題定錨版）
  - 文獻比較矩陣：`02_notes/literature_matrix.md`
  - 學術空白報告：`02_notes/research_gap_statement.md`
  - 原子閱讀卡片：`02_notes/cards/`（共 14 份標準七維閱讀卡片，涵蓋 Lams 2018、Livingston & Nassetta 2018、Chen & Wang 2020、Ha et al. 2020、Yang 2021、Krivokhizh & Soboleva 2023、Bouvier et al. 2025、Hu & Li 2025、Retzmann et al. 2025、Zhang & Zhang 2025、Zhang & Shaw 2025、Sharaf Eldin 2026、Miskimmon & O'Loughlin 2026、Wang 2025/2026）
  - 本機向量索引：`01_papers/vector_index.json`（支援 `search_paper_chunks` 英文語意檢索）

---

## 2. 角色名冊與最小權限邊界表 (Role Roster & Least-Privilege Boundaries)

> 注意：人類研究者（Human Principal Investigator，PI）為研究團隊最高決策者，不計入 4 位 AI 代理數量，掌握問題定義、方法選擇與所有跨階段閘門之最終裁決權。

| 角色代號與名稱 | 核心職責與任務邊界 | 授權工具與可讀目錄 | 允許寫入路徑 | 明確禁止事項（防越權紅線） |
| :--- | :--- | :--- | :--- | :--- |
| **角色 A：協調與大綱總監**<br>(Orchestrator / Outline Planner) | 依 `PROJECT.md (v1.0)`、文獻矩陣與空白報告，落實 PaperOrchestra 分離原則，拆解章節概念大綱、寫作軸線與待檢索英文查詢清單，並依 HITL 閘門調度子代理 | 唯讀 `PROJECT.md`、`02_notes/literature_matrix.md`、`02_notes/research_gap_statement.md`、`02_notes/cards/` | `03_drafts/_outline_plan.md` | 1. 禁止直接撰寫正式章節正文或編造引文細節<br>2. 禁止擅自修改 `PROJECT.md` 之 RQ1–RQ3、正式研究方法或內容分析編碼設計<br>3. 禁止跳過 HITL Gate 1 或 Gate 2 自動派工 |
| **角色 B：實證檢索員**<br>(Evidence Retriever) | 依核定之大綱查詢清單，將中文學術意圖轉譯為英文檢索詞，調用本機 RAG 與 14 份閱讀卡片萃取帶章節／頁碼錨點的實證證據清單 | `search_paper_chunks`、唯讀 `02_notes/cards/`、`03_drafts/_outline_plan.md` | `03_drafts/_evidence_list.md` | 1. 禁止對 `01_papers/` 進行任何寫入或更動<br>2. 禁止直接以原始中文語句呼叫 `search_paper_chunks`<br>3. 禁止改寫正式草稿或夾帶未附原文出處之推論 |
| **角色 C：學術撰稿員**<br>(Academic Drafter) | 嚴格依據已核定之大綱與實證證據清單，以概念為中心起草章節段落，遵循 APA 第七版格式並雙標文內引註與 `[EV-XX]` 編號 | 唯讀 `PROJECT.md`、`03_drafts/_outline_plan.md`、`03_drafts/_evidence_list.md` | `03_drafts/02_literature_review_draft.md` | 1. 禁止憑預訓練常識補寫實證證據清單以外的統計數據、樣本數或年份<br>2. 禁止將「對內／對外傳播」直接等同於「中文／英文」（須依官方文本版本、發布平台與傳播情境區分，並註明不等同實際閱聽眾身分）<br>3. 禁止混淆政府官方文本與官媒新聞報導（後者僅作背景參考） |
| **角色 D：事實稽核員**<br>(Fact Auditor & Method Critic) | 借鏡 AI Co-Scientist Reflection 機制，於**完全隔離的獨立上下文**中逐句反查草稿與原文，檢驗數據準確性、語料邊界與推論妥當性，產出四態判定報告 | `search_paper_chunks`、唯讀 `PROJECT.md`、`03_drafts/`、`02_notes/` | `03_drafts/_audit_report.md` | 1. 禁止直接覆寫或修改撰稿員的正文草稿<br>2. 禁止讀取撰稿過程的對話歷史與自我辯解（強制上下文隔離）<br>3. 禁止放過任何無 `[EV-XX]` 錨點之主張、未核實之方法突破宣稱或語類混淆 |

---

## 3. 結構化交接契約與人類審查閘門 (Handoff Artifacts & HITL Gates)

### 3.1 交接工件規範（Shared Workspace Artifacts）
為避免代理間以長對話傳話造成上下文稀釋，所有跨角色交接一律透過工作區內結構化 Markdown 工件完成：

1. **大綱計畫書（`03_drafts/_outline_plan.md`）**
   - **產出者：** 角色 A（協調與大綱總監）。
   - **內容規範：** 明列各小節概念主題句、對應之 RQ（RQ1 / RQ2 / RQ3）、三態綜整寫作軸線（共識 / 張力 / 微差）、語類邊界提醒，以及「待檢索英文學術關鍵詞清單」。
2. **實證證據清單（`03_drafts/_evidence_list.md`）**
   - **產出者：** 角色 B（實證檢索員）。
   - **內容規範：** 採連續編號條目 `[EV-01]`、`[EV-02]` 記錄，每筆須含 `作者 (年份)`、`來源檔案與章節／頁碼錨點`、`英文原文關鍵句摘錄`、`繁體中文事實摘要（含樣本與統計檢定值）`及 `適用 RQ 與研究限制標註`。查無實證時須如實標註「本機現有檢索段落中未包含此項資訊」。
3. **章節草稿（`03_drafts/02_literature_review_draft.md`）**
   - **產出者：** 角色 C（學術撰稿員）。
   - **內容規範：** 嚴禁以作者人名報流水帳；每個實證主張與數據句尾須同時保留 APA 第七版文內引註與 `[EV-XX]` 編號（如 `(Ha et al., 2020) [EV-03]`）。
4. **事實稽核報告（`03_drafts/_audit_report.md`）**
   - **產出者：** 角色 D（事實稽核員，於獨立隔離 Subagent 執行 Reflection 查核）。
   - **內容規範：** 逐段輸出四態判定表——`[通過]`（原文完全支持）、`[證據不足]`（須補檢索或刪減主張）、`[疑似錯引]`（數據、作者、樣本或結論與原文不符）、`[推論過度]`（過度外推邊界條件，或混淆官方文本與新聞報導／語言版本與受眾身分），並附具體原文反證與修正建議。

### 3.2 兩道強制人類審查閘門（Human-in-the-Loop Gates）
依循 Agent Laboratory 人機共駕原則，設置以下兩道不可跨越之強制暫停點：

- **HITL Gate 1（大綱與實證證據清單核定閘門）：**
  - **觸發時機：** `03_drafts/_outline_plan.md` 與 `03_drafts/_evidence_list.md` 產出完成後。
  - **審查重點與放行條件：** 協調與大綱總監必須強制暫停並呈報人類 PI；確認大綱未偏離 RQ1–RQ3、證據覆蓋度充足且未混雜語料邊界後，經 PI 核可始得啟動角色 C（學術撰稿員）。
- **HITL Gate 2（稽核報告衝突裁決閘門）：**
  - **觸發時機：** 隔離上下文的事實稽核員完成 Reflection 深度查核並輸出 `03_drafts/_audit_report.md` 後。
  - **審查重點與放行條件：** 協調與大綱總監必須強制暫停並呈現所有 `[疑似錯引]`、`[證據不足]` 與 `[推論過度]` 條目；由人類 PI 裁決「退回撰稿員修正」、「派回檢索員補證」或「保留研究者原意並加註限制」。修訂與稽核迴圈以 **2 至 3 輪**為上限，以 `[疑似錯引]` 歸零為收斂停損點。

---

## 4. Antigravity 2.0 派工與隔離驗證試跑計畫 (Orchestration & Pilot Protocol)

- **動態派工模式與規則固化：**
  - 以 **Antigravity 2.0 主對話視窗擔任角色 A（協調與大綱總監）**，並透過 `invoke_subagent` 派出**各自獨立對話上下文的專責 Subagent** 扮演角色 B（實證檢索員）、角色 C（學術撰稿員）與角色 D（事實稽核員）。
  - 全程強制載入 [`.agents/rules/01_fact_grounding_and_bilingual.md`](file:///d:/%E6%96%B0%E8%81%9E%E7%B3%BB%E7%A2%A9%E7%8F%AD/%E4%BA%8C%E5%B9%B4%E7%B4%9A%E4%B8%8A%E5%AD%B8%E6%9C%9F/%E5%A4%A7%E6%95%B8%E6%93%9A/GISHUB/my_%20thesis%20_%20workspace/.agents/rules/01_fact_grounding_and_bilingual.md) 與 [`.agents/rules/03_multi_agent_governance.md`](file:///d:/%E6%96%B0%E8%81%9E%E7%B3%BB%E7%A2%A9%E7%8F%AD/%E4%BA%8C%E5%B9%B4%E7%B4%9A%E4%B8%8A%E5%AD%B8%E6%9C%9F/%E5%A4%A7%E6%95%B8%E6%93%9A/GISHUB/my_%20thesis%20_%20workspace/.agents/rules/03_multi_agent_governance.md)，從系統層級鎖定「中轉英 RAG 查詢」、「唯讀 `01_papers/`」與「禁止自寫自審」。
- **最小可行雙代理隔離試跑計畫（Pilot Scope）：**
  - **試跑主題：** **「戰略敘事的三個分析層次：系統敘事、身分敘事與議題敘事」**。
  - **試跑流程（待人類 PI 確認後啟動）：**
    1. 派出獨立上下文的**角色 B（實證檢索員 Subagent）**，依試跑主題調用 `search_paper_chunks` 與唯讀 `02_notes/cards/`（如 Miskimmon & O'Loughlin, 2026; Yang, 2021; Krivokhizh & Soboleva, 2023; Retzmann et al., 2025 等），產出帶精確頁碼／章節錨點的證據條目至 `03_drafts/_evidence_list.md`。
    2. 檢索完成後立即於 **HITL Gate 1** 暫停，向人類 PI 簡報證據清單並等待確認。
    3. 取得 PI 核可後，派出完全隔離上下文的**角色 D（事實稽核員 Subagent）**，在不接觸角色 B 對話歷史的前提下，獨立呼叫 `search_paper_chunks` 反查 `03_drafts/_evidence_list.md` 之原文引述、理論定義與歸屬是否精確無誤，並將 Reflection 查核結果寫入 `03_drafts/_audit_report.md`。
- **驗收與防禦指標：**
  1. `03_drafts/_evidence_list.md` 中 100% 的 `[EV-XX]` 條目均能在 `01_papers/extracted_text/` 或 `02_notes/cards/` 找到確切對應的章節與頁碼出處。
  2. 角色 D（事實稽核員）在隔離脈絡下能獨立完成原文反查，產出具備明確四態判定標籤與原文對照的 `03_drafts/_audit_report.md`，且全流程未更動 `PROJECT.md` 之研究問題與正式內容分析編碼設計。
