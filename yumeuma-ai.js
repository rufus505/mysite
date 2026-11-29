import { Client } from "https://cdn.jsdelivr.net/npm/@gradio/client/dist/index.min.js";

const SPACE_ID = "Rufus7613/yumeuma-ai";
const API_NAME = "/chat";
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const typingStatus = document.getElementById("typingStatus");
const resetButton = document.getElementById("resetChat");

let clientPromise;
let isSending = false;

function getClient() {
  if (!clientPromise) {
    clientPromise = Client.connect(SPACE_ID).catch((error) => {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

function addMessage(role, text) {
  const article = document.createElement("article");
  article.className = `message ${role}-message`;

  const label = document.createElement("div");
  label.className = "message-label";
  label.textContent = role === "user" ? "YOU" : "夢馬AI";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  article.append(label, bubble);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

function extractReply(data) {
  function findText(value) {
    if (typeof value === "string") return value.trim() || "";
    if (Array.isArray(value)) {
      for (let i = value.length - 1; i >= 0; i -= 1) {
        const text = findText(value[i]);
        if (text) return text;
      }
      return "";
    }
    if (value && typeof value === "object") {
      if (value.role === "user") return "";
      for (const key of ["text", "response", "content", "message", "output"]) {
        if (typeof value[key] === "string" && value[key].trim()) return value[key].trim();
      }
      for (const key of ["data", "value", "messages", "history"]) {
        if (value[key] !== undefined) {
          const text = findText(value[key]);
          if (text) return text;
        }
      }
    }
    return "";
  }
  return findText(data);
}

function setBusy(busy) {
  isSending = busy;
  sendButton.disabled = busy;
  input.disabled = busy;
  resetButton.disabled = busy;
  typingStatus.textContent = busy ? "夢馬AIが回答を生成しています..." : "";
}

async function handleSubmit(event) {
  event.preventDefault();
  const message = input.value.trim();
  if (!message || isSending) return;

  addMessage("user", message);
  input.value = "";
  input.style.height = "auto";
  setBusy(true);

  try {
    const client = await getClient();
    const result = await client.predict(API_NAME, { message });
    const reply = extractReply(result?.data);

    if (reply) {
      addMessage("assistant", reply);
    } else {
      addMessage("assistant", "応答を受信しましたが、表示できるテキストが見つかりませんでした。Hugging FaceのAPI出力形式を確認してください。");
      console.warn("Unexpected Gradio response:", result?.data);
    }
  } catch (error) {
    console.error("Yumeuma AI request failed:", error);
    addMessage("assistant", "接続または回答の取得に失敗しました。少し時間をおいてから、もう一度お試しください。");
  } finally {
    setBusy(false);
    input.focus();
  }
}

form.addEventListener("submit", handleSubmit);
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 150)}px`;
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    form.requestSubmit();
  }
});
resetButton.addEventListener("click", () => {
  messages.replaceChildren();
  addMessage("assistant", "会話をリセットしました。新しい話題で話しかけてください。");
  input.focus();
});
