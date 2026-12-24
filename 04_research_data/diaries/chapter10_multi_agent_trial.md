---
type: course_lab_diary
chapter: "Chapter 10: Multi-Agent 多代理協作與學術團隊設計"
trial_topic: "戰略敘事的三個分析層次：系統敘事、身分敘事與議題敘事"
created_date: "2026-12-10"
status: "試跑完成／實作紀錄定稿"
---

# 第十章實作紀錄與反思報告：Multi-Agent 雙代理隔離動態派工測試

> **【課程實作範圍聲明】**  
> 本次全部操作僅為**大數據課程實作測試**，以碩士論文主題《2025年美中貿易戰敘事策略分析》作為模擬研究情境，**不代表正式碩士論文採用多代理協作、RAG、HITL 或本次稽核結果作為研究方法及研究信效度依據**。

---

## 一、實作目的與測試主題

1. **實作目的：** 驗證「人機共駕（Human-in-the-Loop）」多代理協作架構在學術文獻檢索與事實查核中的可行性，檢驗透過角色專責化、最小權限邊界與強制上下文隔離，能否有效緩解單一對話代理常見的「上下文稀釋」、「預訓練記憶補齊數據」及「自寫自審偏誤（Self-Confirmation Bias）」。
2. **測試主題：** 依據 `02_notes/research_team_blueprint.md` 第四節設定之最小可行試跑範圍，選定 **「戰略敘事的三個分析層次：系統敘事、身分敘事與議題敘事」** 作為雙代理隔離試跑標的。

---

## 二、四代理研究團隊設計與三大原創文獻機制

依循 `skills/research_team_orchestrator/SKILL.md` 與定稿藍圖 `02_notes/research_team_blueprint.md`，本次建構由人類總主持人（Human PI）主導之四代理研究團隊，採 **Orchestrator-Worker ＋ Sequential Pipeline ＋ Adversarial Audit** 混合拓撲：

1. **四位專責代理與最小權限配置：**
   - **角色 A：協調與大綱總監（Orchestrator / Outline Planner，主對話視窗）**：唯讀 `PROJECT.md` 與 `02_notes/`，負責拆解目標、派發子代理與執行 HITL 閘門暫停；禁止直接撰寫正式章節正文或擅自修改研究問題與方法。
   - **角色 B：實證檢索員（Evidence Retriever，獨立子代理 `evidence-retriever`）**：僅授權 `search_paper_chunks`（強制中轉英關鍵詞查詢）與唯讀 `02_notes/cards/`、`01_papers/extracted_text/`，僅允許寫入 `03_drafts/_evidence_list.md`；禁止更動原始文獻或撰寫正式草稿。
   - **角色 C：學術撰稿員（Academic Drafter，本次試跑不啟動）**：唯讀大綱與證據清單，寫入 `03_drafts/02_literature_review_draft.md`；嚴禁補寫證據清單外之數據，且嚴禁將對內／對外傳播簡化等同於中／英文。
   - **角色 D：事實稽核員（Fact Auditor & Method Critic，獨立子代理 `fact-auditor`）**：於全新隔離上下文中授權 `search_paper_chunks` 與唯讀 `03_drafts/`、`01_papers/extracted_text/`，僅允許寫入 `03_drafts/_audit_report.md`；禁止覆寫證據清單或草稿正文。
2. **納入三大原創文獻機制：**
   - **PaperOrchestra（Song et al., 2026）**：導入「大綱規劃與文獻檢索分離機制」，先鎖定概念主題再獨立提取實證證據，避免結構受單篇文獻牽引。
   - **AI Co-Scientist（Gottweis et al., 2026）**：導入「Reflection 反思與深度查核機制」，由隔離上下文的事實稽核員逐句反查原文並輸出四態判定（`[通過]`、`[證據不足]`、`[疑似錯引]`、`[推論過度]`）。
   - **Agent Laboratory（Schmidgall et al., 2025）**：導入「人機共駕（Human-in-the-Loop Co-piloting）」治理原則，確立人類 PI 對問題定義、方法選擇與兩道 HITL 閘門之終局裁決權。

---

## 三、角色 B 與角色 D 的實際動態派工流程

本次試跑全程透過實際工具呼叫執行動態派工（非主代理單視窗模擬），兩位子代理之獨立對話 ID 與關鍵工具呼叫軌跡如下：

1. **階段一：建立並派出角色 B（實證檢索員）**
   - 主代理呼叫 `define_subagent` 定義 `evidence-retriever`（啟用 `EnableMCPTools=true`、`EnableWriteTools=true`）。
   - 主代理呼叫 `invoke_subagent` 啟動角色 B，取得獨立對話 ID：**`2d9939e9-1aaf-4474-895b-9cb42f2c4f90`**。
   - 角色 B 呼叫 `literature-workflow::search_paper_chunks` 檢索英文學術關鍵詞並寫入 `03_drafts/_evidence_list.md`，完成後自動喚醒主代理觸發 **HITL Gate 1**。
2. **階段二：HITL Gate 1 退回補正與角色 B 接續（含伺服器重啟復原）**
   - 因期間經歷系統伺服器重啟導致背景子代理進入停止狀態，主代理先呼叫 `manage_subagents(Action="list")` 確認原角色 B（`2d9939e9-1aaf-4474-895b-9cb42f2c4f90`）處於 `idle` 狀態，再透過 `send_message` 傳遞 5 項補正指令喚醒原角色 B 更新 `03_drafts/_evidence_list.md`。
3. **階段三：建立並派出隔離上下文的角色 D（事實稽核員）**
   - HITL Gate 1 核可通過後，主代理呼叫 `define_subagent` 定義 `fact-auditor`，並呼叫 `invoke_subagent` 建立全新隔離上下文，取得獨立對話 ID：**`cf1ff51d-af32-400c-9788-8066b86fce90`**。
   - 角色 D 未接觸角色 B 之對話紀錄，獨立讀取 `03_drafts/_evidence_list.md`，重新呼叫 `literature-workflow::search_paper_chunks` 並直接核對 `01_papers/extracted_text/` 原文檔案，完成稽核後寫入 `03_drafts/_audit_report.md`，觸發 **HITL Gate 2**。
4. **階段四：HITL Gate 2 裁決回流與第二輪複核**
   - 主代理透過 `send_message` 將人類 PI 裁決傳回原角色 B（`2d9939e9-1aaf-4474-895b-9cb42f2c4f90`）修訂 `03_drafts/_evidence_list.md`。
   - 修正完成後，主代理再以 `send_message` 派請原角色 D（`cf1ff51d-af32-400c-9788-8066b86fce90`）執行第二輪獨立複核，並於 `03_drafts/_audit_report.md` 附加第四節複核結果（完整保留第一輪紀錄）。

---

## 四、HITL Gate 1 的人工審查、缺失發現及退回補正過程

1. **第一輪輸出與審查缺失：** 角色 B 初次產出 4 筆證據（`[EV-01]`–`[EV-04]`），經人類 PI 審查發現五項嚴重缺陷：
   - 原 `[EV-02]` 與 `[EV-04]` 缺少完整作者、出版年份與書目資訊；
   - 部分頁碼錨點誤將文獻內轉引他書之頁碼（如 `Roselle, 2017, p. 57`）或錯置章節標籤（`ABSTRACT`）當作本文位置；
   - 未優先核查 Miskimmon、O'Loughlin 與 Roselle (2013) 原著是否已入庫，即直接依賴二手轉引；
   - 證據中混附 RAG Chunk 相似度評分，易誤導為證據正確率；
   - 未明確區分「理論定義」、「二手引述」與「實證研究發現」。
2. **退回補正結果：** 角色 B 重新讀取 `01_papers/extracted_text/` 原文進行逐項補正：
   - 補齊 Barrinha & Turner (2024) 完整書目資訊（*Contemporary Security Policy*, 45(1), 72–109）；
   - 明確標示 **Miskimmon et al. (2013) 專書尚未入庫、不得虛構原文**，並補入已入庫之原創作者群第一手理論論文 **Roselle, Miskimmon, & O’Loughlin (2014)**（p. 76）作為 `[EV-01]`；
   - 逐一改標本文實際頁碼、章節與行號錨點，區分被引用文獻頁碼；
   - 全面移除向量相似度分數，並為 `[EV-01]` 至 `[EV-05]` 加上清楚的證據屬性標籤，經再次呈報後獲得人類 PI 核可進入下一階段。

---

## 五、HITL Gate 2 的四態稽核判定、EV-04 推論過度問題、人工裁決與第二輪複核結果

1. **第一輪四態稽核判定：** 角色 D 於隔離上下文完成反查，輸出 **4 筆 `[通過]`（`[EV-01]`、`[EV-02]`、`[EV-03]`、`[EV-05]`）與 1 筆 `[推論過度]`（`[EV-04]`）**。
2. **`[EV-04]`（Retzmann, 2025）推論過度問題解析：**
   - **屬性誤判：** 原清單將第 61 行標為「實證研究發現」，實則該行位於理論架構章節（`## **Storytelling and United States–China Relations**`），僅以 `"for example"` 舉例說明三層次分類，屬於理論概念應用／文獻回顧段落。
   - **關鍵轉折句遭截斷：** 原清單截斷了該段最後一句：`"But while these can be helpful distinctions, the present article is more focused on exploring the way narratives shift over time and intertwine or compete with each other."`——該文實際實證分析採 `master narrative` 與 `sub-narrative` 架構，而非三層次架構。
3. **人類 PI 裁決與第二輪複核結果：**
   - 人類 PI 裁決保留 `[EV-02]`、`[EV-05]`，針對 `[EV-01]` 補充 `National Narratives` 術語對照、針對 `[EV-03]` 補充 `policy narratives` 術語對照，並針對 `[EV-04]` 採**方案 A**降階修正屬性、補齊轉折尾句與修正摘要。
   - 經角色 B 修正並由角色 D 第二輪獨立複核後，`[EV-01]`、`[EV-03]`、`[EV-04]` 全數判定為 **`[通過]`**（全 5 筆證據均通過稽核），且 `03_drafts/_audit_report.md` 完整保留第一輪 `[推論過度]` 原始紀錄。

---

## 六、實作成果與限制

1. **量化稽核成效：** 第一輪稽核為 **4 筆通過、1 筆推論過度**；經 HITL Gate 2 裁決與角色 B 修正後，第二輪複核達成 **5 筆證據全數通過代理稽核**。
2. **最小權限與上下文隔離的實際觀察：** 角色 D 在不接觸角色 B 對話脈絡的情況下，僅憑 `03_drafts/_evidence_list.md` 與獨立查核原文檔案，即成功揭露 `[EV-04]` 的段落截斷與架構誤植問題，證實上下文隔離能有效打破「同源確認偏誤」。
3. **提示詞軟性約束與系統強制權限的差異：** 在實作工具層面，為了讓角色 B 與角色 D 能各自寫入 `_evidence_list.md` 與 `_audit_report.md`，兩者在 `define_subagent` 時皆須開啟 `EnableWriteTools=true`。這意味著系統層級其實賦予了子代理寫入工作區檔案的能力，「禁止修改 `01_papers/`、`PROJECT.md` 或互相覆寫工件」主要是依賴 **System Prompt 的軟性規範約束**，而非作業系統或沙盒層級的目錄唯讀鎖定。
4. **動態子代理的生命週期與部署限制：** 實作期間曾發生伺服器重啟導致背景子代理停止之系統事件，需依賴 `manage_subagents` 檢視狀態並以 `send_message` 重新喚醒原對話 ID（`2d9939e9-1aaf-4474-895b-9cb42f2c4f90`）方能維持狀態延續；顯示長週期多代理任務高度仰賴對話持久化與明確的實體工件（Markdown 檔案）作為斷點續傳介面。
5. **人類研究者在多代理協作中的必要性：** 即使具備隔離稽核機制，若無人類 PI 在 HITL Gate 1 敏銳察覺「轉引頁碼混淆」、「2013 原著未查明」與「Chunk 相似度分數誤導」，以及在 HITL Gate 2 拍板選擇方案 A 並嚴格區隔理論術語（`National Narratives` vs. `Identity Narratives`），代理仍可能產出表面完整但學術規範受損的結果。因此，人類研究者是確保學術判斷與研究主體性不可或缺的最終防線。

