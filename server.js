"use strict";

const express = require("express");
const fs = require("fs");
const path = require("path");
const SafeLinkEngine = require("./docs/safelink_engine.js");

const ROOT = __dirname;
const DOCS_DIR = path.join(ROOT, "docs");
const MODEL_PATH = path.join(DOCS_DIR, "model_weights.json");
const REPORT_PATH = path.join(DOCS_DIR, "evaluation_report.json");
const FIGURES_DIR = path.join(DOCS_DIR, "figures");

const FIGURE_ORDER = [
  "model_comparison.png",
  "roc_pr_curves.png",
  "ablation_vn_features.png",
  "confusion_matrix_comparison.png",
];
const ALLOWED_FIGURES = new Set(FIGURE_ORDER);

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

let modelCache = { mtimeMs: null, data: null };
let reportCache = { mtimeMs: null, data: null };

function loadJsonCached(filePath, cacheRef) {
  try {
    const stat = fs.statSync(filePath);
    if (cacheRef.data && cacheRef.mtimeMs === stat.mtimeMs) {
      return cacheRef.data;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    cacheRef.mtimeMs = stat.mtimeMs;
    cacheRef.data = parsed;
    return parsed;
  } catch {
    return null;
  }
}

function getModel() {
  return loadJsonCached(MODEL_PATH, modelCache);
}

function getReport() {
  return loadJsonCached(REPORT_PATH, reportCache);
}

app.post("/analyze", (req, res) => {
  const payload = req.body && typeof req.body === "object" ? req.body : {};
  const url = typeof payload.url === "string" ? payload.url : "";
  const model = getModel();
  if (!model) {
    return res.status(503).json({
      error: "Mô hình chưa sẵn sàng (không tìm thấy docs/model_weights.json).",
    });
  }
  try {
    const result = SafeLinkEngine.analyzeUrl(url, model);
    return res.json(result);
  } catch (err) {
    return res.status(400).json({ error: err.message || "URL không hợp lệ." });
  }
});

app.post("/analyze-batch", (req, res) => {
  const payload = req.body && typeof req.body === "object" ? req.body : {};
  const rawUrls = payload.urls;
  if (!Array.isArray(rawUrls)) {
    return res.status(400).json({ error: "Trường 'urls' phải là một danh sách." });
  }
  const cleaned = rawUrls.map((item) => String(item).trim()).filter(Boolean);
  if (!cleaned.length) {
    return res.status(400).json({ error: "Hãy nhập ít nhất một URL hợp lệ." });
  }
  if (cleaned.length > 20) {
    return res.status(400).json({ error: "Tối đa 20 URL cho mỗi lần phân tích hàng loạt." });
  }

  const model = getModel();
  if (!model) {
    return res.status(503).json({
      error: "Mô hình chưa sẵn sàng (không tìm thấy docs/model_weights.json).",
    });
  }

  const results = [];
  const summary = { high: 0, medium: 0, low: 0, error: 0 };
  for (const url of cleaned) {
    try {
      const item = SafeLinkEngine.analyzeUrl(url, model);
      summary[item.risk_level] += 1;
      results.push(item);
    } catch (err) {
      summary.error += 1;
      results.push({ url, error: err.message || "URL không hợp lệ.", risk_level: "error" });
    }
  }
  return res.json({ results, summary });
});

app.post("/analyze-message", (req, res) => {
  const payload = req.body && typeof req.body === "object" ? req.body : {};
  const text = payload.text;
  if (typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ error: "Hãy dán nội dung tin nhắn hoặc văn bản có chứa URL." });
  }
  if (text.length > 8000) {
    return res.status(400).json({ error: "Nội dung tin nhắn tối đa 8000 ký tự." });
  }

  const model = getModel();
  if (!model) {
    return res.status(503).json({
      error: "Mô hình chưa sẵn sàng (không tìm thấy docs/model_weights.json).",
    });
  }

  const extracted = SafeLinkEngine.extractUrlsFromText(text, 20);
  if (!extracted.length) {
    return res.json({
      extracted_urls: [],
      results: [],
      summary: { high: 0, medium: 0, low: 0, error: 0 },
      message: "Không tìm thấy đường dẫn http:// hoặc https:// nào trong đoạn tin nhắn.",
    });
  }

  const results = [];
  const summary = { high: 0, medium: 0, low: 0, error: 0 };
  for (const url of extracted) {
    try {
      const item = SafeLinkEngine.analyzeUrl(url, model);
      summary[item.risk_level] += 1;
      results.push(item);
    } catch (err) {
      summary.error += 1;
      results.push({ url, error: err.message || "URL không hợp lệ.", risk_level: "error" });
    }
  }
  return res.json({ extracted_urls: extracted, results, summary });
});

app.get("/evaluation-report", (_req, res) => {
  const data = getReport();
  if (!data) {
    return res.json({ available: false, available_figures: [] });
  }
  const availableFigures = FIGURE_ORDER.filter((name) =>
    fs.existsSync(path.join(FIGURES_DIR, name))
  );
  return res.json({
    available: true,
    report: data,
    available_figures: availableFigures,
  });
});

app.get("/reports/figures/:filename", (req, res) => {
  const filename = req.params.filename;
  if (!ALLOWED_FIGURES.has(filename)) {
    return res.status(404).end();
  }
  const figPath = path.join(FIGURES_DIR, filename);
  if (!fs.existsSync(figPath)) {
    return res.status(404).end();
  }
  return res.sendFile(figPath);
});

app.get("/model-info", (_req, res) => {
  const data = getReport();
  const model = getModel();
  if (!data) {
    return res.json({
      available: false,
      model_loaded: Boolean(model),
      message: "Chưa có tệp docs/evaluation_report.json.",
    });
  }
  const ds = data.dataset_summary || {};
  const cv = data.cv_models || {};
  const surr = data.surrogate_distillation || {};
  const hyb = cv.hybrid_vn_char_lr || {};
  return res.json({
    available: true,
    model_loaded: Boolean(model),
    trained_at: data.trained_at,
    split: data.split,
    feature_count_total: data.feature_count_total,
    unique_urls: ds.unique_urls,
    unique_registered_domains: ds.unique_registered_domains,
    decision_tree_f1: (cv.decision_tree || {}).f1_phishing,
    random_forest_f1: (cv.random_forest || {}).f1_phishing,
    hybrid_f1: hyb.f1_phishing,
    hybrid_pr_auc: hyb.pr_auc,
    hybrid_recall_at_fpr_5pct: hyb.recall_at_fpr_5pct,
    surrogate_fidelity: surr.surrogate_fidelity_to_hybrid,
  });
});

app.use(express.static(DOCS_DIR, { index: "index.html" }));

app.use((err, _req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Dữ liệu JSON không hợp lệ." });
  }
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({ error: "Nội dung yêu cầu vượt quá 32 KB." });
  }
  return next(err);
});

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3000);

app.listen(port, host, () => {
  console.log(`SafeLink VN listening on http://${host}:${port}`);
});
