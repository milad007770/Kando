
"use client";

import { useState } from "react";

const answers: Record<string, string> = {
  "ایده کسب‌وکار بده":
    "یک ایده جذاب: سامانه کشف تخفیف‌های واقعی فروشگاه‌های آنلاین با امکان مقایسه قیمت و اطلاع‌رسانی به کاربران.",

  "یک متن تبلیغاتی بنویس":
    "با کندو، دنیایی از فرصت‌های تازه را کشف کن! خرید هوشمند، سرگرمی و ابزارهای کاربردی؛ همه در یک جا.",

  "یک موضوع جالب معرفی کن":
    "آیا می‌دانستی زنبورها می‌توانند با حرکت بدن خود، اطلاعات مربوط به محل غذا را به یکدیگر منتقل کنند؟"
};

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([
    {
      role: "ai",
      text: "سلام! من دستیار کندو هستم. چه کمکی از دستم برمیاد؟"
    }
  ]);

  function sendMessage(text = message) {
    const value = text.trim();
    if (!value) return;

    const answer =
      answers[value] ||
      "سؤال جالبیه! من در نسخه اولیه کندو هستم. می‌تونی از گزینه‌های پیشنهادی استفاده کنی.";

    setMessages((old) => [
      ...old,
      { role: "user", text: value },
      { role: "ai", text: answer }
    ]);

    setMessage("");
  }

  return (
    <main className="ai-page">
      <div className="ai-container">
        <h1>🍯 کندو AI</h1>
        <p>دستیار هوشمند فارسی کندو</p>

        <div className="ai-messages">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`ai-message ${item.role}`}
            >
              {item.text}
            </div>
          ))}
        </div>

        <div className="ai-suggestions">
          {Object.keys(answers).map((item) => (
            <button key={item} onClick={() => sendMessage(item)}>
              {item}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="ai-input"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="پیامت رو بنویس..."
          />
          <button type="submit">ارسال</button>
        </form>
      </div>
    </main>
  );
}
