import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google"; // 👈 日本語フォントをインポート
import "./globals.css";

// 繊細で美しい日本語フォントを設定（太さは400, 500, 700を使用）
const zenFont = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Private Salon Ciel | 青と白の癒やし空間",
  description: "心と体を整える、あなただけのプライベートサロン",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      {/* bodyタグにフォントクラスを適用 */}
      <body className={zenFont.className}>{children}</body>
    </html>
  );
}