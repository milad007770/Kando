
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "کندو | هر روز یک کشف تازه",
  description:
    "کندو؛ دنیایی از خرید هوشمند، ابزارهای کاربردی، هوش مصنوعی و سرگرمی.",
  keywords: [
    "کندو",
    "خرید هوشمند",
    "مقایسه قیمت",
    "هوش مصنوعی",
    "ابزار رایگان",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
