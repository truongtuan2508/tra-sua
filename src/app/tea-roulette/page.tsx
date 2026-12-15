import type { Metadata } from "next";
import { TeaRouletteApp } from "@/features/roulette/components/TeaRouletteApp";

export const metadata: Metadata = {
  title: "Tea Roulette – Hôm nay uống gì?",
  description: "Quay vòng chọn đồ uống, topping, thử thách vui và combo trà sữa bí ẩn cùng MilkTea Club.",
};

export default function TeaRoulettePage() {
  return <TeaRouletteApp />;
}
