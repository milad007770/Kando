
"use client";

import { useState } from "react";
import type { MLCEngineInterface } from "@mlc-ai/web-llm";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AIChat() {
  const [engine, setEngine] =
    useState<MLCEngineInterface | null>(null);

  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "سلام! من هوش مصنوعی کندو هستم 🍯 چه کمکی از دستم برمیاد؟",
    },
  ]);

  async function startAI() {
    if (loading || engine) return;

    setLoading(true);
    setProgress("در حال آماده‌سازی هوش مصنوعی...");

    try {
      if (!("gpu" in navigator)) {
        throw new Error(
          "مرورگر شما از WebGPU پشتیبانی نمی‌کند."
        );
      }

      const { CreateMLCEngine } =
        await import("@mlc-ai/web-llm");

      const selectedModel =
        "Qwen2.5-0.5B-Instruct-q4f16_1-MLC";

      const ai = await CreateMLCEngine(
        selectedModel,
        {
          initProgressCallback: (report) => {
            setProgress(
              report.text ||
                "در حال دانلود مدل هوش مصنوعی..."
            );
          },
        }
      );

      setEngine(ai);
      setProgress("کندو آماده گفتگو است! 🍯");

    } catch (error) {
      setProgress(
        error instanceof Error
          ? "خطا: " + error.message
          : "خطا در راه‌اندازی هوش مصنوعی"
      );
    } finally {
      setLoading(false);
    }
  }

  async function sendMessage() {
    const value = message.trim();

    if (!value || !engine || busy) return;

    const history: Message[] = [
      ...messages,
      { role: "user", content: value },
    ];

    setMessages(history);
    setMessage("");
    setBusy(true);

    try {
      const result =
        await engine.chat.completions.create({
          messages: [
            {
              role: "system",
              content:
                "تو دستیار هوشمند فارسی کندو هستی. دوستانه، دقیق و مفید پاسخ بده. همیشه فارسی صحبت کن مگر اینکه کاربر زبان دیگری بخواهد.",
            },
            ...history,
          ],
          temperature: 0.7,
          max_tokens: 500,
        });

      const answer =
        result.choices[0]?.message?.content ||
        "متأسفانه پاسخی دریافت نکردم.";

      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          content: answer,
        },
      ]);

    } catch (error) {
      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          content:
            "در پاسخ‌گویی مشکلی پیش آمد. لطفاً دوباره امتحان کن.",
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
          <button
            onClick={startAI}
            disabled={loading}
          >
            {loading
              ? "در حال آماده‌سازی..."
              : "شروع هوش مصنوعی"}
          </button>
        )}

        {progress && (
          <p className="ai-status">
            {progress}
          </p>
        )}

        <div className="ai-messages">
          {messages.map((item, index) => (
            <div
              key={index}
              className={
                item.role === "user"
                  ? "ai-message user"
                  : "ai-message ai"
              }
            >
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
            onChange={(event) =>
              setMessage(event.target.value)
            }
            placeholder="سؤالت رو بنویس..."
            disabled={!engine || busy}
          />

          <button
            type="submit"
            disabled={
              !engine || busy || !message.trim()
            }
          >
            {busy ? "در حال پاسخ..." : "ارسال"}
          </button>
        </form>

      </div>
    </main>
  );
}
