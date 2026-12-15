"use client";

import { Check, History, RotateCcw, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { shareResult } from "../services/share";
import type { HistoryEntry } from "../types";

interface HistoryPanelProps {
  entries: HistoryEntry[];
  loaded: boolean;
  busy: boolean;
  onClear: () => void;
  onReplay: (entry: HistoryEntry) => void;
}

const MODE_EMOJI: Record<HistoryEntry["mode"], string> = {
  drink: "🧋", topping: "🍮", dare: "🎲", mystery: "✨", custom: "🎡",
};

function formatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" }).format(date);
}

export function HistoryPanel({ entries, loaded, busy, onClear, onReplay }: HistoryPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleShare(entry: HistoryEntry) {
    const outcome = await shareResult(`${MODE_EMOJI[entry.mode]} ${entry.modeLabel}: ${entry.detail ?? entry.result} — Tea Roulette, MilkTea Club 🧋`);
    if (outcome === "copied") {
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  }

  return (
    <Card className="mt-8 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display flex items-center gap-2 text-2xl font-extrabold text-purple-950">
          <History className="size-6 text-pink-500" /> Lịch sử gần đây
        </h2>
        {entries.length > 0 && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => { if (window.confirm("Xóa toàn bộ lịch sử quay?")) onClear(); }}
          >
            <Trash2 /> Xóa lịch sử
          </Button>
        )}
      </div>

      {!loaded ? (
        <div className="mt-5 animate-pulse space-y-2" aria-label="Đang tải lịch sử">
          {[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-2xl bg-pink-100/80" />)}
        </div>
      ) : entries.length === 0 ? (
        <div className="mt-5 rounded-[1.5rem] border-2 border-dashed border-pink-300 bg-white/60 px-6 py-10 text-center">
          <p className="text-4xl" aria-hidden>🧋</p>
          <p className="mt-3 font-medium text-purple-800/75">Chưa có lượt quay nào. Quay một vòng để mở hàng lịch sử nào!</p>
        </div>
      ) : (
        <ul className="mt-5 space-y-2">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3">
              <span className="text-2xl" aria-hidden>{MODE_EMOJI[entry.mode]}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-purple-950">{entry.detail ?? entry.result}</p>
                <p className="text-sm text-purple-800/65">{entry.modeLabel} · {formatTime(entry.createdAt)}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => handleShare(entry)} aria-label="Chia sẻ kết quả này">
                {copiedId === entry.id ? <Check /> : <Share2 />}
                <span className="hidden sm:inline">{copiedId === entry.id ? "Đã copy" : "Chia sẻ"}</span>
              </Button>
              <Button size="sm" variant="outline" onClick={() => onReplay(entry)} disabled={busy}>
                <RotateCcw /> Quay lại
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
