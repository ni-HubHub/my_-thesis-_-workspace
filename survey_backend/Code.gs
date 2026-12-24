/**
 * =============================================================================
 * 餐廳滿意度調查 — Google Apps Script 試算表後端接收器
 * 由 web-survey-builder Skill 自動生成
 * =============================================================================
 * 部署步驟：
 * 1. 開啟你的 Google 試算表 → 選單「擴充功能」→「Apps Script」。
 * 2. 全選取代預設內容，貼上本檔程式碼並按 Ctrl+S 儲存。
 * 3. 在上方函式選單選取 `setupSheets` 並點選「執行」，自動建立原始資料與欄位對照表。
 * 4. 點選右上角「部署」→「新增部署作業」→ 類型「網頁應用程式」：
 *    - 執行身分：我（你的 Google 帳號）
 *    - 誰可以存取：所有人
 * 5. 複製產生的「網頁應用程式網址」，貼入 docs/index.html 的 CONFIG.GAS_WEB_APP_URL。
 * =============================================================================
 */

const SHEET_DATA_NAME = "問卷原始資料";
const SHEET_CODEBOOK_NAME = "欄位對照表";
const SURVEY_VERSION = "v1";

/**
 * 選配防誤填驗證碼：
 * - 留空 "" 表示不需驗證碼（公開連結直接填答）。
 * - 若填入字串（如 "STUDY2026"），請同步在 index.html 將 CONFIG.REQUIRE_PASSCODE 設為 true。
 */
const EXPECTED_PASSCODE = "";

/**
 * 完整欄位規格（順序即為試算表第 1 列，必須與 index.html 送出之 JSON key 100% 一致）
 * 屬性說明：
 * - key     : 英文標準變數名（snake_case），利於匯出 CSV 給 Python / R / SPSS
 * - label   : 中文題目與選項說明（顯示於「欄位對照表」分頁）
 * - group   : 所屬構面、量表名稱或研究問題（如 Meta / Ethics / Satisfaction_Scale / Qualitative_Feedback）
 * - numeric : true 表示寫入數值型別；false 表示文字型別
 * - allowNa : true 表示若前端傳入 "NA"（不清楚／不適用），原樣保留文字 "NA"
 * - reverse : true 表示反向計分題（僅標註於欄位對照表，原始資料維持受試者原始作答分數）
 */
const COLUMNS = [
  // --- 系統後設資料 ---
  { key: "server_received_at", label: "伺服器收件時間 (Asia/Taipei)", group: "Meta", numeric: false },
  { key: "submission_id", label: "收執編號", group: "Meta", numeric: false },
  { key: "survey_code", label: "問卷代碼", group: "Meta", numeric: false },
  { key: "client_submitted_at", label: "前端送出時間 (ISO)", group: "Meta", numeric: false },
  { key: "duration_seconds", label: "填答耗時（秒）", group: "Meta", numeric: true },

  // --- 研究倫理與知情同意 ---
  { key: "research_consent", label: "研究參與知情同意 (agree / decline)", group: "Ethics", numeric: false },

  // --- 第一部分：李克特五等量表（1=最低，5=最高） ---
  { key: "sat_ambiance", label: "Q1. 請問本廳環境氣氛讓您感受如何？ (1=最低 ~ 5=最高)", group: "Satisfaction_Scale", numeric: true, allowNa: false, reverse: false },
  { key: "sat_service", label: "Q2. 請問本餐廳服務人員態度讓您感受如何？ (1=最低 ~ 5=最高)", group: "Satisfaction_Scale", numeric: true, allowNa: false, reverse: false },
  { key: "sat_food", label: "Q3. 請問本餐廳今日菜色是否符合您口味？ (1=最低 ~ 5=最高)", group: "Satisfaction_Scale", numeric: true, allowNa: false, reverse: false },
  { key: "sat_hygiene", label: "Q4. 請問本餐廳衛生狀況讓您感受如何？ (1=最低 ~ 5=最高)", group: "Satisfaction_Scale", numeric: true, allowNa: false, reverse: false },

  // --- 第二部分：開放式質性問題 ---
  { key: "open_memorable_feature", label: "開放題：你覺得這家餐廳有甚麼令人印象深刻的特色？（選填）", group: "Qualitative_Feedback", numeric: false }
];

/**
 * 必填檢查白名單（伺服器端基本防呆）
 */
const REQUIRED_SERVER_KEYS = [
  "research_consent",
  "sat_ambiance",
  "sat_service",
  "sat_food",
  "sat_hygiene"
];

/**
 * 初始化工具：於 Apps Script 編輯器執行一次，預先建立「問卷原始資料」與「欄位對照表」
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDataSheet_(ss);
  ensureCodebookSheet_(ss);
}

/**
 * GET 健康檢查：以瀏覽器開啟 Web App URL 時回傳部署狀態
 */
function doGet() {
  return jsonResponse_({
    status: "ok",
    version: SURVEY_VERSION,
    service: "餐廳滿意度調查",
    sheet: SHEET_DATA_NAME,
    column_count: COLUMNS.length,
    passcode_required: EXPECTED_PASSCODE !== ""
  });
}

/**
 * POST 接收器：接收 GitHub Pages 網頁送來的 JSON 並寫入試算表
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ status: "error", message: "未收到有效資料內容。" });
    }

    const payload = JSON.parse(e.postData.contents);

    if (EXPECTED_PASSCODE && String(payload.survey_passcode || "").trim() !== EXPECTED_PASSCODE) {
      return jsonResponse_({ status: "error", message: "驗證碼錯誤，請向研究者確認。" });
    }

    if (String(payload.research_consent || "").trim() !== "agree") {
      return jsonResponse_({ status: "error", message: "未取得同意參與確認，不寫入資料。" });
    }

    for (let i = 0; i < REQUIRED_SERVER_KEYS.length; i++) {
      const k = REQUIRED_SERVER_KEYS[i];
      if (!String(payload[k] === undefined || payload[k] === null ? "" : payload[k]).trim()) {
        return jsonResponse_({ status: "error", message: "缺少必要欄位：" + k });
      }
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ensureDataSheet_(ss);

    const serverTime = Utilities.formatDate(new Date(), "Asia/Taipei", "yyyy-MM-dd HH:mm:ss");
    payload.server_received_at = serverTime;

    const row = COLUMNS.map(col =>
      formatCellValue_(payload[col.key], Boolean(col.numeric), Boolean(col.allowNa))
    );
    sheet.appendRow(row);

    return jsonResponse_({
      status: "ok",
      submission_id: payload.submission_id || "",
      received_at: serverTime,
      row_number: sheet.getLastRow()
    });
  } catch (err) {
    return jsonResponse_({
      status: "error",
      message: "寫入失敗：" + (err && err.message ? err.message : String(err))
    });
  } finally {
    lock.releaseLock();
  }
}

function ensureDataSheet_(ss) {
  let sheet = ss.getSheetByName(SHEET_DATA_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_DATA_NAME);
  }
  if (sheet.getLastRow() === 0) {
    const headers = COLUMNS.map(c => c.key);
    sheet.appendRow(headers);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#1b4d3e");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function ensureCodebookSheet_(ss) {
  let sheet = ss.getSheetByName(SHEET_CODEBOOK_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CODEBOOK_NAME);
  }
  sheet.clear();
  const rows = [["欄位代碼 (Column Key)", "題目與選項說明", "所屬構面 / 類別", "資料型別", "反向計分"]];
  COLUMNS.forEach(c => {
    const typeLabel = c.numeric ? (c.allowNa ? "Number / NA" : "Number") : "Text";
    const revLabel = c.reverse ? "是 (Reverse)" : "";
    rows.push([c.key, c.label, c.group || "", typeLabel, revLabel]);
  });
  sheet.getRange(1, 1, rows.length, 5).setValues(rows);
  const headerRange = sheet.getRange(1, 1, 1, 5);
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#0f766e");
  headerRange.setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, 5);
}

/**
 * 數值轉換、NA 保留與試算表公式注入防護 (Formula Injection Guard)
 */
function formatCellValue_(raw, isNumeric, allowNa) {
  if (raw === null || raw === undefined || raw === "") {
    return "";
  }
  const trimmed = String(raw).trim();
  if (allowNa && trimmed.toUpperCase() === "NA") {
    return "NA";
  }
  if (isNumeric) {
    const num = Number(trimmed);
    return isNaN(num) ? "" : num;
  }
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return "'" + trimmed;
  }
  return trimmed;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
