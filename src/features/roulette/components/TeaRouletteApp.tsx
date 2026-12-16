"use client";

import { motion } from "framer-motion";
import { Sparkles, TriangleAlert, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { DARE_OPTIONS, DRINK_OPTIONS, MODES, TOPPING_OPTIONS } from "../data/presets";
import { useRoulette } from "../hooks/useRoulette";
import { CUSTOM_WHEELS_KEY, HISTORY_KEY, loadJSON, saveJSON } from "../services/storage";
import type { CustomWheel, HistoryEntry, ModeId, MysteryCombo, RouletteOption } from "../types";
import { newId, optionsFromLabels } from "../utils/random";
import { CustomPanel } from "./CustomPanel";
import { HistoryPanel } from "./HistoryPanel";
import { MilkTeaIllustration } from "./MilkTeaIllustration";
import { MysteryPanel } from "./MysteryPanel";
import { ResultDialog } from "./ResultDialog";
import { RoulettePanel } from "./RoulettePanel";

type WheelMode = Exclude<ModeId, "mystery" | "custom">;

const WHEEL_CONFIG: Record<WheelMode, { title: string; emoji: string; subtitle: string; options: RouletteOption[]; sharePrefix: string }> = {
  drink: {
    title: "Random Drink", emoji: "🧋", subtitle: "Nhấn Quay ngay, ly trà sữa của hôm nay sẽ tự tìm đến bạn.",
    options: DRINK_OPTIONS, sharePrefix: "🧋 Tea Roulette chọn cho mình",
  },
  topping: {
    title: "Topping Roulette", emoji: "🍮", subtitle: "Ly trà sữa của bạn sẽ có thêm topping nào đây?",
    options: TOPPING_OPTIONS, sharePrefix: "🍮 Topping Roulette chọn cho mình",
  },
  dare: {
    title: "Dare Roulette", emoji: "🎲", subtitle: "Thử thách vui cho cả nhóm — dám chơi dám chịu nha!",
    options: DARE_OPTIONS, sharePrefix: "🎲 Dare Roulette thách mình",
  },
};

interface DialogState {
  modeLabel: string;
  emoji: string;
  result: string;
  detail?: string;
  shareText: string;
  spinAgainLabel: string;
  onSpinAgain: () => void;
  onSkip?: () => void;
}

const MAX_HISTORY = 50;

export function TeaRouletteApp() {
  const [mode, setMode] = useState<ModeId>("drink");
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [mysteryRolling, setMysteryRolling] = useState(false);
  const [mysterySignal, setMysterySignal] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [customWheels, setCustomWheels] = useState<CustomWheel[]>([]);
  const [selectedCustomId, setSelectedCustomId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { rotation, spinning, result, spin, reset, handleAnimationComplete } = useRoulette();
  const busy = spinning || mysteryRolling;

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      const savedHistory = loadJSON<HistoryEntry[]>(HISTORY_KEY, []);
      const savedWheels = loadJSON<CustomWheel[]>(CUSTOM_WHEELS_KEY, []);
      setHistory(Array.isArray(savedHistory.data) ? savedHistory.data : []);
      const wheels = Array.isArray(savedWheels.data) ? savedWheels.data : [];
      setCustomWheels(wheels);
      setSelectedCustomId(wheels[0]?.id ?? null);
      setNotice(savedHistory.error ?? savedWheels.error);
      setLoaded(true);
    });
    return () => { cancelled = true; };
  }, []);

  function persistHistory(next: HistoryEntry[]) {
    setHistory(next);
    const error = saveJSON(HISTORY_KEY, next);
    if (error) setNotice(error);
  }

  function persistWheels(next: CustomWheel[]) {
    setCustomWheels(next);
    const error = saveJSON(CUSTOM_WHEELS_KEY, next);
    if (error) setNotice(error);
  }

  function addHistory(entry: Omit<HistoryEntry, "id" | "createdAt">) {
    const full: HistoryEntry = { ...entry, id: newId(), createdAt: new Date().toISOString() };
    persistHistory([full, ...history].slice(0, MAX_HISTORY));
  }

  function selectMode(next: ModeId) {
    if (busy || next === mode) return;
    reset();
    setDialog(null);
    setMode(next);
  }

  function scrollToPanel() {
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function spinWheel(wheelMode: WheelMode) {
    const config = WHEEL_CONFIG[wheelMode];
    setDialog(null);
    spin(config.options, (option) => {
      addHistory({ mode: wheelMode, modeLabel: config.title, result: option.label });
      setDialog({
        modeLabel: config.title,
        emoji: option.emoji,
        result: option.label,
        shareText: `${config.sharePrefix}: ${option.label}! Hôm nay bạn uống gì? 🧋`,
        spinAgainLabel: wheelMode === "dare" ? "Thử thách khác" : "Quay lại",
        onSpinAgain: () => {
          setDialog(null);
          window.setTimeout(() => spinWheel(wheelMode), 250);
        },
        onSkip: wheelMode === "dare" ? () => setDialog(null) : undefined,
      });
    });
  }

  function spinCustom(wheel: CustomWheel) {
    setDialog(null);
    spin(optionsFromLabels(wheel.options), (option) => {
      addHistory({ mode: "custom", modeLabel: wheel.name, result: option.label, customWheelId: wheel.id });
      setDialog({
        modeLabel: wheel.name,
        emoji: option.emoji,
        result: option.label,
        shareText: `🎡 Vòng quay “${wheel.name}” chọn: ${option.label}! 🧋`,
        spinAgainLabel: "Quay lại",
        onSpinAgain: () => {
          setDialog(null);
          window.setTimeout(() => spinCustom(wheel), 250);
        },
      });
    });
  }

  function handleMysteryResult(combo: MysteryCombo) {
    const summary = `${combo.drink} + ${combo.topping} + ${combo.sugar} + ${combo.ice}`;
    addHistory({ mode: "mystery", modeLabel: "Mystery Drink", result: combo.drink, detail: summary });
    setDialog({
      modeLabel: "Mystery Drink",
      emoji: "✨",
      result: combo.drink,
      detail: summary,
      shareText: `✨ Combo bí ẩn của mình: ${summary}! Bạn dám thử không? 🧋`,
      spinAgainLabel: "Pha combo khác",
      onSpinAgain: () => {
        setDialog(null);
        window.setTimeout(() => setMysterySignal((s) => s + 1), 250);
      },
    });
  }

  function saveCustomWheel(wheel: CustomWheel) {
    const exists = customWheels.some((w) => w.id === wheel.id);
    persistWheels(exists ? customWheels.map((w) => (w.id === wheel.id ? wheel : w)) : [wheel, ...customWheels]);
  }

  function deleteCustomWheel(id: string) {
    const next = customWheels.filter((w) => w.id !== id);
    persistWheels(next);
    if (selectedCustomId === id) {
      reset();
      setSelectedCustomId(next[0]?.id ?? null);
    }
  }

  function replay(entry: HistoryEntry) {
    if (busy) return;
    setDialog(null);
    reset();
    setMode(entry.mode);
    scrollToPanel();
    if (entry.mode === "mystery") {
      window.setTimeout(() => setMysterySignal((s) => s + 1), 400);
    } else if (entry.mode === "custom") {
      const wheel = customWheels.find((w) => w.id === entry.customWheelId);
      if (!wheel) {
        setNotice("Vòng quay của lượt này đã bị xóa nên không quay lại được.");
        return;
      }
      setSelectedCustomId(wheel.id);
      window.setTimeout(() => spinCustom(wheel), 400);
    } else {
      const wheelMode = entry.mode;
      window.setTimeout(() => spinWheel(wheelMode), 400);
    }
  }

  const wheelMode = mode !== "mystery" && mode !== "custom" ? mode : null;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10">
      <header className="text-center">
        <motion.div animate={{ y: [0, -10, 0], rotate: [0, -2, 2, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
          <MilkTeaIllustration className="mx-auto h-32 w-auto drop-shadow-xl sm:h-44" />
        </motion.div>
        <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-sm font-bold text-pink-600 shadow">
          <Sparkles className="size-4" /> MilkTea Club <Sparkles className="size-4" />
        </p>
        <h1 className="font-display mt-4 text-4xl font-extrabold leading-tight text-purple-950 min-[420px]:text-5xl sm:text-6xl">Hôm nay uống gì?</h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-purple-800/80 sm:text-lg">
          Khó chọn quá thì để vòng quay quyết định! Quay một vòng, uống một ly, vui cả nhóm. 🧋
        </p>
      </header>

      {notice && (
        <div className="mx-auto mt-6 flex max-w-2xl items-center gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 font-medium text-amber-900" role="alert">
          <TriangleAlert className="size-5 shrink-0" />
          <p className="flex-1">{notice}</p>
          <button type="button" onClick={() => setNotice(null)} aria-label="Đóng thông báo" className="rounded-full p-1 transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300">
            <X className="size-5" />
          </button>
        </div>
      )}

      <section aria-label="Chế độ chơi" className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => selectMode(m.id)}
            disabled={busy}
            aria-pressed={mode === m.id}
            className={cn(
              "min-w-0 rounded-[1.75rem] border-4 p-3 text-left shadow-lg shadow-pink-200/50 transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 disabled:cursor-not-allowed disabled:opacity-60 sm:p-4",
              m.cardClass,
              mode === m.id ? "border-pink-500" : "border-white",
              m.id === "custom" && "col-span-2 lg:col-span-1",
            )}
          >
            <span className="text-3xl" aria-hidden>{m.emoji}</span>
            <span className="font-display mt-2 block text-base font-bold leading-snug text-purple-950 sm:text-lg">{m.title}</span>
            <span className="mt-1 block text-sm leading-snug text-purple-800/75">{m.subtitle}</span>
          </button>
        ))}
      </section>

      <div ref={panelRef} className="scroll-mt-6">
        <Card className="mt-8 p-4 sm:p-8">
          {wheelMode ? (
            <RoulettePanel
              key={wheelMode}
              title={WHEEL_CONFIG[wheelMode].title}
              emoji={WHEEL_CONFIG[wheelMode].emoji}
              subtitle={WHEEL_CONFIG[wheelMode].subtitle}
              options={WHEEL_CONFIG[wheelMode].options}
              rotation={rotation}
              spinning={spinning}
              result={result}
              onSpin={() => spinWheel(wheelMode)}
              onAnimationComplete={handleAnimationComplete}
            />
          ) : mode === "mystery" ? (
            <MysteryPanel onResult={handleMysteryResult} onRollingChange={setMysteryRolling} rollSignal={mysterySignal} />
          ) : (
            <CustomPanel
              wheels={customWheels}
              loaded={loaded}
              selectedId={selectedCustomId}
              onSelect={(id) => { reset(); setSelectedCustomId(id); }}
              onSave={saveCustomWheel}
              onDelete={deleteCustomWheel}
              rotation={rotation}
              spinning={spinning}
              result={result}
              onSpin={spinCustom}
              onAnimationComplete={handleAnimationComplete}
            />
          )}
        </Card>
      </div>

      <HistoryPanel entries={history} loaded={loaded} busy={busy} onClear={() => persistHistory([])} onReplay={replay} />

      <footer className="mt-10 text-center text-sm text-purple-800/60">
        Tea Roulette – mini-game vui vẻ của MilkTea Club, không bán hàng, chỉ bán niềm vui. 💖
      </footer>

      {dialog && (
        <ResultDialog
          open
          onOpenChange={(open) => { if (!open) setDialog(null); }}
          modeLabel={dialog.modeLabel}
          emoji={dialog.emoji}
          result={dialog.result}
          detail={dialog.detail}
          shareText={dialog.shareText}
          spinAgainLabel={dialog.spinAgainLabel}
          onSpinAgain={dialog.onSpinAgain}
          onSkip={dialog.onSkip}
        />
      )}
    </main>
  );
}
