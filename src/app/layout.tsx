import type { Metadata } from "next";
import { Baloo_2, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const display = Baloo_2({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
});

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Tea Roulette – Hôm nay uống gì? | MilkTea Club",
    template: "%s | MilkTea Club",
  },
  description: "Mini-game vòng quay trà sữa cho bạn bè: chọn đồ uống, topping, thử thách vui và combo bí ẩn.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full bg-gradient-to-b from-pink-100 via-purple-50 to-amber-50">{children}</body>
    </html>
  );
}
