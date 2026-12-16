"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Check, RotateCcw, Share2, SkipForward } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { shareResult } from "../services/share";
import { MilkTeaIllustration } from "./MilkTeaIllustration";

interface ResultDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modeLabel: string;
  emoji: string;
  result: string;
  detail?: string;
  shareText: string;
  spinAgainLabel?: string;
  onSpinAgain: () => void;
  onSkip?: () => void;
}

export function ResultDialog({
  open, onOpenChange, modeLabel, emoji, result, detail, shareText, spinAgainLabel = "Quay lại", onSpinAgain, onSkip,
}: ResultDialogProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (!open) return;
    const colors = ["#f9a8d4", "#c4b5fd", "#fde68a", "#f472b6", "#a78bfa"];
    confetti({ particleCount: 130, spread: 80, origin: { y: 0.6 }, colors });
    const t = window.setTimeout(() => {
      confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
      confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
    }, 250);
    return () => window.clearTimeout(t);
  }, [open, result]);

  async function handleShare() {
    const outcome = await shareResult(shareText);
    if (outcome === "copied") setShareState("copied");
    else if (outcome === "failed") setShareState("failed");
  }

  function handleOpenChange(next: boolean) {
    if (!next) setShareState("idle");
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <motion.div initial={{ scale: 0.6, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
          <MilkTeaIllustration className="mx-auto h-24 w-auto sm:h-28" />
        </motion.div>
        <p className="mt-2 text-sm font-bold uppercase tracking-widest text-pink-500">{modeLabel}</p>
        <DialogTitle className="mt-1 text-2xl leading-tight [overflow-wrap:anywhere] sm:text-3xl">
          {emoji} {result}
        </DialogTitle>
        <DialogDescription className="mt-2">
          {detail ?? "Vòng quay đã chọn rồi đó, không cãi được đâu nha!"}
        </DialogDescription>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button className="w-full sm:w-auto" onClick={onSpinAgain}>
            <RotateCcw /> {spinAgainLabel}
          </Button>
          <Button className="w-full sm:w-auto" variant="secondary" onClick={handleShare}>
            {shareState === "copied" ? <Check /> : <Share2 />}
            {shareState === "copied" ? "Đã copy!" : "Chia sẻ"}
          </Button>
          {onSkip && (
            <Button className="w-full sm:w-auto" variant="ghost" onClick={onSkip}>
              <SkipForward /> Bỏ qua thử thách
            </Button>
          )}
        </div>
        {shareState === "failed" && (
          <p className="mt-3 text-sm font-medium text-pink-600">Không chia sẻ/copy được, bạn chụp màn hình gửi nhóm nhé!</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
