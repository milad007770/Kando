"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const knowledge = [
  {
    keywords: ["سلام", "درود", "خوبی"],
    answer: "سلام! خوش اومدی به کندو 🍯 چطور می‌تونم کمکت کنم؟",
  },
  {
    keywords: ["کندو", "درباره"],
    answer: "کندو یک دنیای دیجیتال برای کشف ابزارها، خرید هوشمند، سرگرمی و خدمات کاربردیه.",
  },
  {
    keywords: ["هوش مصنوعی", "ai"],
    answer: "من دستیار آزمایشی کندو هستم. می‌تونم درباره امکانات کندو و موضوعات از پیش تعریف‌شده راهنمایی‌ات کنم.",
  },
  {
    keywords: ["خرید", "قیمت"],
    answer: "برای خرید هوشمند، بخش خرید کندو رو دنبال کن. هدف ما کمک به پیدا کردن انتخاب‌های بهتره.",
  },
  {
    keywords: ["خداحافظ", "فعلا"],
    answer: "خوشحال شدم باهات صحبت کردم! دوباره به کندو سر بزن ❤️",
  },
];

function getAnswer(question: string) {
  const normalized = question.toLowerCase();

  const result = knowledge.find((item) =>
    item.keywords.some((word) => normalized.includes(word))
  );

  return result?.answer ??
    "سؤالت رو دریافت کردم! فعلاً بانک اطلاعاتی من محدوده و هنوز موتور مدل زبانی واقعی ندارم. 🍯";
}

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "سلام! من دستیار کندو هستم 🍯 چطور می‌تونم کمکت کنم؟",
    },
  ]);

  function sendMessage() {
    const value = message.trim();

    if (!value) return;

    setMessages((old) => [
      ...old,
      { role: "user", content: value },
      { role: "assistant", content: getAnswer(value) },
    ]);

    setMessage("");
  }

  return (
    <main className="ai-page">
      <div className="ai-container">
        <h1>🍯 هوش مصنوعی کندو</h1>
        <p>دستیار فارسی کندو</p>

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
            onChange={(event) => setMessage(event.target.value)}
            placeholder="پیامت رو بنویس..."
          />

          <button type="submit" disabled={!message.trim()}>
            ارسال
          </button>
        </form>
      </div>
    </main>
  );
}
