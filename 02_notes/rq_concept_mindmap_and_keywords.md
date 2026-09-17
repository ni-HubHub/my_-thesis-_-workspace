# 中美關稅戰（2025–2026）戰略敘事與新聞框架研究：三大核心 RQs 概念心智圖與多維度關鍵字庫

- **建檔日期:** 2026-09-17
- **對應文件:** `02_notes/project.mb`
- **適用階段:** 碩士論文計畫書（第 1-3 章：研究問題、文獻架構、分析字典與方法）
- **研究資料集:** 7,417 筆新聞語料（2025/03/14 至 2026/09/14，美中媒體雙組對照）

---

## 一、 研究架構核心邏輯與 RQs 定位

本研究旨在探討 2025–2026 年中美新一輪關稅戰中，兩國媒體如何透過新聞框架建構話語霸權。研究採用「量化文本探勘（LDA/TF-IDF）奠基 ➔ 質性戰略敘事（Strategic Narratives）與政策敘事框架（NPF）詮釋」的混合研究途徑：

- **RQ1 (What - 主題與議題):** 透過大數據文本探勘（LDA 主題模型與 TF-IDF 關鍵字計算），量化萃取美中媒體在報導中的核心議題分佈，檢驗兩國在議題設定上的顯著差異。
- **RQ2 (How - 敘事策略與修辭):** 引入 Miskimmon 等人的戰略敘事三層級（系統、身分、議題）及 Jones & McBeth 的政策敘事框架（NPF，英雄、加害者、受害者），剖析雙方如何運用特定修辭與隱喻爭奪道德制高點。
- **RQ3 (Evolution - 動態演變與時序推進):** 結合 2025/03 至 2026/09 關稅加徵、科技封鎖、經貿磋商與反制清單等關鍵事件，追蹤雙方戰略敘事聲量與主題權重的時間維度遷移，落實「看圖說故事」之動態分析。

---

## 二、 三大核心 RQs 概念心智圖 (Mermaid Mindmap)

```mermaid
mindmap
  root((中美關稅戰<br/>戰略敘事與新聞框架<br/>2025-2026))
    RQ1_What["<b>RQ1：核心主題與議題 (What)</b><br/>量化文本探勘與雙組對照"]
      語料庫處理["7,417 筆全量語料庫 (標題+內文)"]
      LDA主題建模["LDA 主題模型 (Topic Modeling)"]
        美媒聚焦["美媒主流焦點：國安例外、不公平補貼、智財侵權、供應鏈脫鉤"]
        中媒聚焦["中媒主流焦點：多邊貿易規則、單邊霸凌、科技自主創新、內循環韌性"]
      特徵詞提取["TF-IDF 顯著詞比對 (Salient Keywords)"]
      語意關聯["Word Co-occurrence 語意共現網絡差異"]
    RQ2_How["<b>RQ2：敘事策略與修辭架構 (How)</b><br/>戰略敘事與 NPF 框架"]
      戰略敘事理論["戰略敘事三層級 (Miskimmon et al.)"]
        系統敘事["系統層級 (System)：國際秩序由誰定義？(自由主義國際秩序 vs 多邊主義治理)"]
        身份敘事["身份層級 (Identity)：自我與他者建構 (規則捍衛者 vs 霸凌破壞者)"]
        議題敘事["議題層級 (Issue)：關稅加徵之正當性與衝擊責任歸咎"]
      政策敘事框架["NPF 角色模型 (Jones & McBeth)"]
        英雄角色["英雄 (Hero)：保護本土產業、堅定反制霸凌、捍衛多邊體系"]
        加害者角色["加害者 (Villain)：發動關稅戰之單邊政府、非市場產能補貼者"]
        受害者角色["受害者 (Victim)：本國受通膨衝擊勞工、農民、全球跨國供應鏈"]
      修辭話語權爭奪["修辭與隱喻機制"]
        法理正當性["規範與法理修辭 (WTO 裁決 vs Section 301/232 國安條款)"]
        政治隱喻["情感與隱喻修辭 (脫鉤斷鏈、搬起石頭砸自己的腳、極限施壓)"]
    RQ3_Evolution["<b>RQ3：時間演變與動態對照 (Evolution)</b><br/>事件驅動與波次推進"]
      事件驅動時間窗口["關鍵事件時間窗口 (2025.03 - 2026.09)"]
        T1_關稅加徵期["第一波：全面加徵關稅清單公告與生效"]
        T2_反制與科技戰["第二波：實體清單制裁、出口管制與對等反制"]
        T3_經貿磋商期["第三波：高層雙邊經貿會談與臨時豁免談判"]
        T4_外溢擴散期["第四波：轉口貿易調查、第三國產地認定與盟友協調"]
        T5_常態博弈期["第五波：地緣經濟長期化、供應鏈重構新常態"]
      動態演變指標["時序動態量化指標 (看圖說故事)"]
        聲量波動曲線["日/週新聞聲量趨勢 (Volume Spikes)"]
        主題佔比消長["動態主題模型 (Dynamic Topic Proportion Drift)"]
        敘事框架轉移["從『經貿技術性爭端』升級為『意識形態與體制陣營化』"]
```

---

## 三、 多維度中英文關鍵字庫 (Bilingual Keyword Taxonomy)

本關鍵字庫為量化分析與質性編碼之共同基礎：
1. **Jieba / CKIP 自訂詞庫 (`user_dict.txt`):** 避免重要名詞被切碎（如「新質生產力」、「脫鉤斷鏈」、「不可靠實體清單」）。
2. **停用詞過濾 (`stopwords.txt`):** 濾除「記者報導」、「電訊」、「新華社」等無實質意義詞。
3. **NPF 與戰略敘事編碼手冊:** 作為後續質性抽樣編碼的關鍵詞指標。

### 維度一：國際體系與戰略敘事層級 (System-Level Narratives)

| 概念類別 | 中文關鍵字 (Chinese Keywords) | 英文關鍵字 (English Keywords) | 理論意涵與話語策略 |
| :--- | :--- | :--- | :--- |
| **國際秩序爭奪** | 國際秩序、多邊主義、世貿組織、以規則為基礎之國際秩序、單邊主義、霸權主義、霸凌行徑、冷戰思維、陣營對抗 | rules-based international order, multilateralism, WTO framework, unilateralism, hegemony, bullying practices, Cold War mentality, bloc confrontation | 爭奪「誰才是國際經貿規則與全球治理的正統維護者」 |
| **全球化與地緣經濟** | 全球化、逆全球化、去全球化、全球供應鏈重組、全球南方、命運共同體、國際分工 | globalization, deglobalization, reglobalization, supply chain restructuring, Global South, community with a shared future, global division of labor | 詮釋關稅戰對世界經濟一體化之衝擊 |

### 維度二：國家身份建構與 NPF 角色維度 (Identity & NPF Characters)

| NPF 角色 / 身份 | 中文關鍵字 (Chinese Keywords) | 英文關鍵字 (English Keywords) | 敘事功能 |
| :--- | :--- | :--- | :--- |
| **自我/英雄 (Hero)** | 負責任大國、守護者、捍衛公平競爭、堅決反制、科技自立自強、維護產業安全、雙贏合作 | responsible major power, guardian of fair trade, resolute countermeasure, tech self-reliance, safeguard industrial security, win-win cooperation | 塑造本國在關稅風暴中兼具理性、韌性與道義形象 |
| **他者/加害者 (Villain)** | 挑釁者、經濟霸凌、長臂管轄、非市場經濟體、惡意圍堵、濫用國家安全、侵犯智慧財產權、傾銷補貼 | economic coercion, bully, long-arm jurisdiction, non-market economy, malicious containment, weaponizing national security, IP theft, predatory subsidies | 指控對手國違反公平原則與國際法，為破壞現狀之始作俑者 |
| **受害者 (Victim)** | 受波及企業、工農階層、普通消費者、全球經濟復甦、中小企業、通膨承擔者 | impacted enterprises, working class, agricultural sector, general consumers, global economic recovery, SME, inflation bearer | 喚起公眾與國際同情，將成本與痛苦歸咎於加害者 |

### 維度三：關稅政策工具、法規與經貿機制 (Tariff Mechanics & Trade Policy)

| 政策工具類別 | 中文關鍵字 (Chinese Keywords) | 英文關鍵字 (English Keywords) |
| :--- | :--- | :--- |
| **關稅與調查條款** | 普遍性基準關稅、對等關稅、301調查、232條款、反傾銷稅、反補貼稅、原產地原則、轉口貿易逃稅 | universal baseline tariffs, reciprocal tariffs, Section 301, Section 232, anti-dumping duties, countervailing duties, rules of origin, tariff evasion |
| **制裁與管制清單** | 實體清單、不可靠實體清單、特別指定國民清單（SDN）、出口管制條例、穿透式制裁、終端用戶審查 | Entity List, Unreliable Entity List, SDN List, Export Administration Regulations (EAR), secondary sanctions, end-user review |
| **談判與豁免機制** | 關稅豁免清單、高層經貿磋商、聯合公報、臨時休兵協議、分階段取消、雙邊貿易備忘錄 | tariff exclusion process, high-level economic dialogue, joint communique, temporary truce, phased tariff rollback, bilateral trade MoU |

### 維度四：關鍵戰略產業與科技博弈 (Strategic Industries & Tech Domains)

| 戰略產業類別 | 中文關鍵字 (Chinese Keywords) | 英文關鍵字 (English Keywords) | 2025–2026 重點攻防領域 |
| :--- | :--- | :--- | :--- |
| **先進半導體與 AI** | 高階晶片、先進製程、光刻機、人工智慧（AI）、算力中心、自主可控軟硬體 | advanced chips, EUV/DUV lithography, semiconductor fabrication, artificial intelligence, computing cluster, sovereign tech stack | 美方卡脖子與中方國產替代攻防焦點 |
| **綠色能源與新質生產力** | 新質生產力、電動車（EV）、動力電池、太陽能光電、儲能系統、產能過剩指控 | new quality productive forces, electric vehicles (EV), power batteries, photovoltaic panels, energy storage, industrial overcapacity | 中國「新三樣」出海遭遇歐美雙重關稅夾擊 |
| **關鍵礦產與原物料** | 稀土出口管制、鎵鍺銻限制、戰略關鍵礦產、磁石供應鏈、原材料卡點 | rare earth export controls, gallium/germanium/antimony restrictions, critical minerals, permanent magnet supply chains | 中方具備不對稱威懾反制能力的資源籌碼 |

### 維度五：攻守修辭、隱喻與話語霸權 (Rhetorical Devices & Framing)

| 修辭與話語類型 | 中文關鍵字 (Chinese Keywords) | 英文關鍵字 (English Keywords) | 修辭效果 |
| :--- | :--- | :--- | :--- |
| **警示與威懾修辭** | 搬起石頭砸自己的腳、玩火自焚、極限施壓、自食惡果、絕不妥協、以牙還牙 | shoot oneself in the foot, playing with fire, maximum pressure, boomerang effect, zero tolerance, tit-for-tat retaliation | 高度衝突性語言，展現強硬抗壓決心 |
| **地緣與經濟隱喻** | 脫鉤斷鏈、去風險化、築牆設壘、小院高牆、零和博弈、雙刃劍、迴旋鏢效應 | decoupling, de-risking, building walls, small yard high fence, zero-sum game, double-edged sword, backlash | 將複雜經貿政策具象化、情感化，引導受眾站隊 |
| **建設性與道義修辭** | 合作共贏、相向而行、坦誠深入、不打不相識、求同存異、大國胸襟 | win-win cooperation, meet each other halfway, candid communication, seeking common ground, great power responsibility | 在談判緩和期展現大度理性姿態 |

### 維度六：歷史時序錨點與關鍵事件節點 (Chronological Anchors 2025–2026)

| 階段代號 | 時間區間 (預估) | 核心歷史事件錨點 (Event Triggers) | 特徵檢索關鍵詞 |
| :--- | :--- | :--- | :--- |
| **Phase 1** | 2025.03 – 2025.06 | 美方正式推行新一輪全面加徵關稅清單；中方迅速祭出對等反制清單 | 首波加徵、清單生效、商務部公告、同等力度反制 |
| **Phase 2** | 2025.07 – 2025.10 | 科技戰升級，實體清單擴大至 AI 與先進封裝；關鍵礦物出口管控生效 | 穿透式審查、晶片聯盟、稀土管制、供應鏈備份 |
| **Phase 3** | 2025.11 – 2026.02 | 雙邊代表團展開閉門經貿磋商，達成部分商品臨時關稅豁免或緩衝期 | 經貿會談、日內瓦/倫敦磋商、延長豁免、暫緩執行 |
| **Phase 4** | 2026.03 – 2026.06 | 東南亞/墨西哥轉口洗產地調查擴大；關稅外溢引發第三方同盟分化 | 洗產地、穿透原產地認定、友岸外包審查、盟友施壓 |
| **Phase 5** | 2026.07 – 2026.09 | 雙邊關稅機制化、長期化；兩國各自建立供應鏈韌性新常態 | 長期化機制、雙循環調適、製造業回流數據、常態博弈 |

---

## 四、 給口試前三章的具體落地建議

1. **Chapter 1 研究問題深化:**
   - 本文的心智圖可直接轉化為論文第 1 章的「研究架構圖 (Research Framework)」，展現「What ➔ How ➔ Evolution」層層遞進的邏輯嚴密性。
2. **Chapter 2 理論文獻對話:**
   - 圍繞「戰略敘事（Miskimmon et al.）」、「政策敘事框架（NPF, Jones & McBeth）」與「國際話語霸權」建立三大專節，引用本筆記的關鍵維度說明兩者如何互補。
3. **Chapter 3 資料處理規範:**
   - 將本字典匯出為 Python 斷詞 dictionary，於方法論章節說明如何透過理論指導字典建構，以證明量化文字探勘之效度（Validity）。
