
"use client";

import { useState } from "react";
import type { MLCEngineInterface } from "@mlc-ai/web-llm";

export default function AIChat() {
  const [engine, setEngine] = useState<MLCEngineInterface | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);

  async function startAI() {
    if (loading || engine) return;

    setLoading(true);
    setProgress("در حال آماده‌سازی هوش مصنوعی...");

    try {
      if (!("gpu" in navigator)) {
        throw new Error("مرورگر یا دستگاه شما از WebGPU پشتیبانی نمی‌کند.");
      }

      const { CreateMLCEngine } = await import("@mlc-ai/web-llm");

      const selectedModel = "Qwen2-0.5B-Instruct-q4f32_1-MLC";

      const ai = await CreateMLCEngine(selectedModel, {
        initProgressCallback: (report) => {
          setProgress(
            report.text || "در حال دانلود مدل هوش مصنوعی..."
          );
        },
      });

      setEngine(ai);
      setProgress("هوش مصنوعی کندو آماده است!");
    } catch (error) {
      setProgress(
        error instanceof Error ? error.message : "خطا در راه‌اندازی مدل"
      );
    } finally {
      setLoading(false);
    }
  }

  async function sendMessage() {
    const value = message.trim();

    if (!value || !engine || busy) return;

    const history = [
      ...messages,
      { role: "user" as const, content: value },
    ];

    setMessages(history);
    setMessage("");
    setBusy(true);

    try {
      const result = await engine.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "تو دستیار فارسی و دوستانه کندو هستی. همیشه واضح، مفید و به زبان فارسی پاسخ بده.",
          },
          ...history,
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const answer =
        result.choices[0]?.message?.content || "پاسخی دریافت نشد.";

      setMessages((old) => [
        ...old,
        { role: "assistant", content: answer },
      ]);
    } catch {
      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          content: "در پاسخ‌گویی مشکلی پیش آمد. دوباره امتحان کن.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="ai-page">
      <div className="ai-container">
        <h1>🍯 هوش مصنوعی کندو</h1>
        <p>دستیار هوشمند فارسی تو</p>

        {!engine && (
          <button onClick={startAI} disabled={loading}>
            {loading ? "در حال آماده‌سازی..." : "شروع هوش مصنوعی"}
          </button>
        )}

        {progress && <p>{progress}</p>}

        <div className="ai-messages">
          {messages.map((item, index) => (
            <div className={`ai-message ${item.role === "user" ? "user" : "ai"}`} key={index}>
              {item.content}
            </div>
          ))}
        </div>

        <form
          className="ai-input"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="سؤالت رو بنویس..."
            disabled={!engine || busy}
          />
          <button type="submit" disabled={!engine || busy || !message.trim()}>
            {busy ? "..." : "ارسال"}
          </button>
        </form>
      </div>
    </main>
  );
}
