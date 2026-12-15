"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Candy, CupSoda, Snowflake, Sparkles, WandSparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { MysteryCombo } from "../types";
import { buildMysteryCombo } from "../utils/random";
import { MilkTeaIllustration } from "./MilkTeaIllustration";

interface MysteryPanelProps {
  onResult: (combo: MysteryCombo) => void;
  onRollingChange?: (rolling: boolean) => void;
  rollSignal?: number;
}

const SLOTS = [
  { key: "drink", label: "Loại trà", icon: CupSoda, className: "bg-pink-100 text-pink-700" },
  { key: "topping", label: "Topping", icon: Sparkles, className: "bg-violet-100 text-violet-700" },
  { key: "sugar", label: "Mức đường", icon: Candy, className: "bg-amber-100 text-amber-700" },
  { key: "ice", label: "Mức đá", icon: Snowflake, className: "bg-purple-100 text-purple-700" },
] as const;

export function MysteryPanel({ onResult, onRollingChange, rollSignal = 0 }: MysteryPanelProps) {
  const [combo, setCombo] = useState<MysteryCombo | null>(null);
  const [rolling, setRolling] = useState(false);
  const timersRef = useRef<number[]>([]);
  const handledSignalRef = useRef(rollSignal);

  useEffect(() => () => timersRef.current.forEach((t) => window.clearTimeout(t)), []);

  function roll() {
    if (rolling) return;
    setRolling(true);
    onRollingChange?.(true);
    const interval = window.setInterval(() => setCombo(buildMysteryCombo()), 90);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      const finalCombo = buildMysteryCombo();
      setCombo(finalCombo);
      setRolling(false);
      onRollingChange?.(false);
      onResult(finalCombo);
    }, 1500);
    timersRef.current = [interval, timeout];
  }

  useEffect(() => {
    if (rollSignal === handledSignalRef.current) return;
    handledSignalRef.current = rollSignal;
    roll();
    // rollSignal is an external trigger (e.g. "spin again" from the dialog)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rollSignal]);

  return (
    <div className="text-center">
      <h2 className="font-display text-3xl font-extrabold text-purple-950">✨ Mystery Drink</h2>
      <p className="mt-1 text-purple-800/75">Một combo bí ẩn được pha riêng cho bạn: trà, topping, đường và đá.</p>

      <motion.div
        animate={rolling ? { rotate: [0, -4, 4, -3, 0], y: [0, -6, 0] } : { rotate: 0, y: 0 }}
        transition={rolling ? { duration: 0.5, repeat: Infinity } : { duration: 0.3 }}
        className="mt-6"
      >
        <MilkTeaIllustration className="mx-auto h-40 w-auto drop-shadow-xl" />
      </motion.div>

      {combo ? (
        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3" aria-live="polite">
          {SLOTS.map(({ key, label, icon: Icon, className }) => (
            <div key={key} className={`rounded-[1.5rem] border-2 border-white px-4 py-4 shadow-lg shadow-pink-200/50 ${className}`}>
              <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest opacity-80">
                <Icon className="size-4" /> {label}
              </p>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={combo[key]}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="font-display mt-1 text-lg font-bold leading-snug text-purple-950"
                >
                  {combo[key]}
                </motion.p>
              </AnimatePresence>
            </div>
          ))}
        </div>
      ) : (
        <p className="mx-auto mt-6 max-w-md rounded-[1.5rem] border-2 border-dashed border-pink-300 bg-white/60 px-6 py-8 text-purple-800/75">
          Chưa có combo nào cả. Nhấn nút bên dưới để pha ly bí ẩn đầu tiên của bạn!
        </p>
      )}

      <div className="mt-7">
        <Button size="lg" variant="secondary" onClick={roll} disabled={rolling}>
          <WandSparkles className={rolling ? "animate-spin" : undefined} />
          {rolling ? "Đang pha chế…" : combo ? "Pha combo khác" : "Pha combo bí ẩn"}
        </Button>
      </div>
    </div>
  );
}
