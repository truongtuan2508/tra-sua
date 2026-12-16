"use client";

import { useCallback, useRef, useState } from "react";
import type { RouletteOption } from "../types";
import { computeTargetRotation, randomInt } from "../utils/random";

export const SPIN_DURATION_MS = 4200;

interface PendingSpin {
  option: RouletteOption;
  onDone?: (option: RouletteOption) => void;
}

export function useRoulette() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<RouletteOption | null>(null);
  const pendingRef = useRef<PendingSpin | null>(null);

  const spin = useCallback(
    (options: RouletteOption[], onDone?: (option: RouletteOption) => void) => {
      if (spinning || options.length < 2) return false;
      const index = randomInt(options.length);
      const option = options[index];
      pendingRef.current = { option, onDone };
      setResult(null);
      setSpinning(true);
      setRotation((current) => computeTargetRotation(current, index, options.length));
      return true;
    },
    [spinning],
  );

  const handleAnimationComplete = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    setSpinning(false);
    setResult(pending.option);
    pending.onDone?.(pending.option);
  }, []);

  const reset = useCallback(() => {
    pendingRef.current = null;
    setSpinning(false);
    setResult(null);
    // Back to a fresh wheel. Without this, switching mode remounts the wheel
    // at 0deg and it auto-animates to the previous mode's rotation, then
    // finishes with no pending result, so no result dialog appears.
    setRotation(0);
  }, []);

  return { rotation, spinning, result, spin, reset, handleAnimationComplete };
}
