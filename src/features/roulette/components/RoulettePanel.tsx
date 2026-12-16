"use client";

import { Dices } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { RouletteOption } from "../types";
import { Wheel } from "./Wheel";

interface RoulettePanelProps {
  title: string;
  emoji: string;
  subtitle: string;
  options: RouletteOption[];
  rotation: number;
  spinning: boolean;
  result: RouletteOption | null;
  spinLabel?: string;
  onSpin: () => void;
  onAnimationComplete: () => void;
}

export function RoulettePanel({
  title, emoji, subtitle, options, rotation, spinning, result, spinLabel = "Quay ngay", onSpin, onAnimationComplete,
}: RoulettePanelProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="min-w-0">
        <h2 className="font-display text-center text-2xl font-extrabold text-purple-950 sm:text-3xl">{emoji} {title}</h2>
        <p className="mt-1 text-center text-purple-800/75">{subtitle}</p>
        <div className="mt-6">
          <Wheel options={options} rotation={rotation} spinning={spinning} onAnimationComplete={onAnimationComplete} onSpin={onSpin} />
        </div>
        <div className="mt-7 text-center" aria-live="polite">
          {result && !spinning ? (
            <p className="font-display mb-4 text-2xl font-bold text-pink-600">{result.emoji} {result.label}</p>
          ) : (
            <p className="mb-4 text-purple-800/70">{spinning ? "Đang quay… hồi hộp quá!" : "Sẵn sàng chưa?"}</p>
          )}
          <Button size="lg" onClick={onSpin} disabled={spinning || options.length < 2}>
            <Dices className={spinning ? "animate-spin" : undefined} />
            {spinning ? "Đang quay…" : result ? "Quay lại" : spinLabel}
          </Button>
          {options.length < 2 && <p className="mt-3 text-sm font-medium text-pink-600">Cần ít nhất 2 lựa chọn để quay.</p>}
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl font-bold text-purple-950">Danh sách lựa chọn</h3>
        <ul className="mt-3 space-y-2">
          {options.map((option) => (
            <li
              key={option.id}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-2.5 font-medium transition",
                result?.id === option.id && !spinning ? "bg-pink-500 text-white shadow-lg shadow-pink-300" : "bg-white/70 text-purple-900",
              )}
            >
              <span className="size-4 shrink-0 rounded-full border-2 border-white shadow" style={{ backgroundColor: option.color }} />
              <span aria-hidden>{option.emoji}</span> {option.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
