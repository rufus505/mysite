import "./portfolio-search.js";
import "./portfolio-rag.js";


const MODEL_IDS = {
  mobile: "Qwen2.5-0.5B-Instruct-q4f16_1-MLC",
  standard: "Qwen2.5-1.5B-Instruct-q4f16_1-MLC",
  high: "Qwen2.5-3B-Instruct-q4f16_1-MLC"
};

const elements = {
  gpuStatus: document.querySelector("#gpuStatus"),
  gpuDetails: document.querySelector("#gpuDetails"),
  modelSelect: document.querySelector("#modelSelect"),
  loadButton: document.querySelector("#loadModelButton"),
  progressWrap: document.querySelector("#progressWrap"),
  progressLabel: document.querySelector("#progressLabel"),
  progressPercent: document.querySelector("#progressPercent"),
  progress: document.querySelector("#modelProgress"),
  modelStatus: document.querySelector("#modelStatus"),
  messages: document.querySelector("#messages"),
  chatForm: document.querySelector("#chatForm"),
  question: document.querySelector("#questionInput"),
  sendButton: document.querySelector("#sendButton"),
  clearButton: document.querySelector("#clearChatButton")
};

let engine = null;
let worker = null;
let portfolioData = null;
let chatHistory = [];
let gpuAvailable = false;
let isGenerating = false;

function isLikelyMobile() {
  const userAgent = navigator.userAgent || "";
  const iPadDesktopMode = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return Boolean(navigator.userAgentData?.mobile) ||
    /Android|iPhone|iPad|iPod/i.test(userAgent) ||
    iPadDesktopMode ||
    (navigator.maxTouchPoints > 1 && window.matchMedia("(max-width: 760px)").matches);
}

async function detectWebGPU() {
  if (!("gpu" in navigator) || !navigator.gpu) {
    return { available: false, detail: "このブラウザではWebGPU APIを利用できません。対応ブラウザで開いてください。" };
  }
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return { available: false, detail: "WebGPU APIはありますが、利用できるGPUアダプターが見つかりませんでした。" };
    return { available: true, detail: "WebGPUアダプターを確認しました。端末のGPU性能や空きメモリによって実行速度は変わります。" };
  } catch (error) {
    return { available: false, detail: "GPUの初期化に失敗しました: " + error.message };
  }
}

function setStatus(message) {
  elements.modelStatus.textContent = message;
}

function describeError(error) {
  if (error instanceof Error) return error.message || error.name || "詳細不明のエラー";
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    try { return JSON.stringify(error); } catch (_) { return String(error); }
  }
  return String(error ?? "詳細不明のエラー");
}

function appendMessage(role, text, sources) {
  const article = document.createElement("article");
  article.className = "pa-message " + (role === "user" ? "pa-user" : "pa-assistant");

  const label = document.createElement("span");
  label.className = "pa-message-label";
  label.textContent = role === "user" ? "YOU" : "PORTFOLIO AI";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  article.append(label, paragraph);

  if (Array.isArray(sources) && sources.length) {
    const sourceBox = document.createElement("div");
    sourceBox.className = "pa-sources";
    const heading = document.createElement("strong");
    heading.textContent = "参照したページ";
    sourceBox.append(heading);

    sources.forEach(source => {
      const link = document.createElement("a");
      const href = new URL(source.url || "./", window.location.href);
      if (href.origin !== window.location.origin) return;
      link.href = href.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.title + " ↗";
      sourceBox.append(link);
    });
    article.append(sourceBox);
  }

  elements.messages.append(article);
  elements.messages.scrollTop = elements.messages.scrollHeight;
  return paragraph;
}

function setBusy(busy) {
  isGenerating = busy;
  elements.sendButton.disabled = busy || !engine;
  elements.loadButton.disabled = busy || !gpuAvailable || Boolean(engine);
  elements.question.disabled = busy;
}

async function loadModel() {
  if (!gpuAvailable || engine) return;
  const modelId = elements.modelSelect.value;
  elements.loadButton.disabled = true;
  elements.modelSelect.disabled = true;
  elements.progressWrap.hidden = false;
  elements.progress.value = 0;
  elements.progressLabel.textContent = "モデルを準備しています";
  elements.progressPercent.textContent = "0%";
  setStatus("初回はモデルのダウンロードが始まります。完了までページを閉じずにお待ちください。");

  try {
    const { CreateWebWorkerMLCEngine } = await import("https://esm.run/@mlc-ai/web-llm@0.2.89");
    worker = new Worker("./portfolio-ai.worker.js?v=10", { type: "module" });
    engine = await CreateWebWorkerMLCEngine(worker, modelId, {
      logLevel: "WARN",
      initProgressCallback: report => {
        const progress = Math.max(0, Math.min(100, Math.round((report.progress || 0) * 100)));
        elements.progress.value = progress;
        elements.progressPercent.textContent = progress + "%";
        elements.progressLabel.textContent = report.text || "モデルを読み込んでいます";
        setStatus(report.text || "モデルを読み込んでいます…");
      }
    });
    elements.progress.value = 100;
    elements.progressPercent.textContent = "100%";
    elements.progressLabel.textContent = "準備完了";
    setStatus("モデルの準備が完了しました。質問できます。モデルはブラウザのキャッシュに保存されます。");
    elements.sendButton.disabled = false;
    elements.question.focus();
  } catch (error) {
    engine = null;
    if (worker) worker.terminate();
    worker = null;
    elements.modelSelect.disabled = false;
    elements.loadButton.disabled = false;
    console.error("[Portfolio AI] Model initialization failed:", error);
    setStatus("モデルを読み込めませんでした。GPUメモリ不足やブラウザ非対応の可能性があります。詳細: " + describeError(error));
  }
}

async function answerQuestion(question) {
  if (!engine || isGenerating) return;
  appendMessage("user", question);
  const records = window.PortfolioRAG.retrieve(portfolioData, question, { limit: 3, threshold: 0.12 });
  if (!records.length) {
    appendMessage("assistant", "ポートフォリオ内に、質問に関連する情報を見つけられませんでした。別の言葉で質問してみてください。");
    return;
  }
  const answerParagraph = appendMessage("assistant", "関連資料を確認しています…", records);
  chatHistory.push({ role: "user", content: question });
  setBusy(true);

  try {
    const messages = window.PortfolioRAG.buildMessages(question, records, chatHistory.slice(0, -1));
    // Use non-streaming completion first for maximum compatibility across mobile Safari and WebLLM workers.
    const response = await engine.chat.completions.create({
      messages,
      temperature: 0.25,
      top_p: 0.9,
      max_tokens: 320,
      stream: false
    });
    let answer = response?.choices?.[0]?.message?.content || "";
    if (!answer.trim()) answer = "回答を生成できませんでした。質問を少し変えて試してください。";
    answerParagraph.textContent = answer;
    chatHistory.push({ role: "assistant", content: answer });
    chatHistory = chatHistory.slice(-6);
  } catch (error) {
    console.error("[Portfolio AI] Answer generation failed:", error);
    answerParagraph.textContent = "回答の生成中にエラーが発生しました: " + describeError(error);
  } finally {
    setBusy(false);
    elements.question.focus();
  }
}

function clearChat() {
  chatHistory = [];
  elements.messages.replaceChildren();
  appendMessage("assistant", "会話をクリアしました。ポートフォリオについて質問してください。");
}

async function init() {
  try {
    portfolioData = await window.PortfolioSearch.loadData("./portfolio-data.json");
  } catch (error) {
    setStatus("ポートフォリオデータを読み込めませんでした: " + error.message);
    return;
  }

  const mobile = isLikelyMobile();
  elements.modelSelect.value = mobile ? MODEL_IDS.mobile : MODEL_IDS.standard;
  const capability = await detectWebGPU();
  gpuAvailable = capability.available;
  elements.gpuStatus.textContent = gpuAvailable ? "利用可能" : "利用不可";
  elements.gpuStatus.classList.toggle("ok", gpuAvailable);
  elements.gpuStatus.classList.toggle("no", !gpuAvailable);
  elements.gpuDetails.textContent = capability.detail;

  if (gpuAvailable) {
    elements.loadButton.disabled = false;
    setStatus((mobile ? "モバイル向けの軽量モデル" : "PC向けの標準モデル") + "を初期選択しました。モデルのダウンロードは「モデルを読み込む」を押すまで始まりません。");
  } else {
    setStatus("WebGPUが利用できないため、ローカルAIは起動できません。ポートフォリオの通常ページは引き続き利用できます。");
  }
}

elements.loadButton.addEventListener("click", loadModel);
elements.chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const question = elements.question.value.trim();
  if (!question || !engine || isGenerating) return;
  elements.question.value = "";
  answerQuestion(question);
});
elements.clearButton.addEventListener("click", clearChat);
window.addEventListener("beforeunload", () => {
  if (worker) worker.terminate();
});

init();
