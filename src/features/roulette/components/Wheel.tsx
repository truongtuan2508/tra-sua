"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SPIN_DURATION_MS } from "../hooks/useRoulette";
import type { RouletteOption } from "../types";

const SIZE = 440;
const CENTER = SIZE / 2;
const RADIUS = 188;

function polar(radius: number, angleFromTopDeg: number) {
  const rad = (angleFromTopDeg * Math.PI) / 180;
  return { x: CENTER + radius * Math.sin(rad), y: CENTER - radius * Math.cos(rad) };
}

function segmentPath(index: number, count: number) {
  const seg = 360 / count;
  const start = polar(RADIUS, index * seg);
  const end = polar(RADIUS, (index + 1) * seg);
  const largeArc = seg > 180 ? 1 : 0;
  return `M ${CENTER} ${CENTER} L ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

interface WheelProps {
  options: RouletteOption[];
  rotation: number;
  spinning: boolean;
  onAnimationComplete: () => void;
  onSpin?: () => void;
}

export function Wheel({ options, rotation, spinning, onAnimationComplete, onSpin }: WheelProps) {
  const reduceMotion = useReducedMotion();
  const seg = 360 / Math.max(options.length, 1);
  const fontSize = options.length <= 6 ? 16 : options.length <= 8 ? 14.5 : 12.5;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem] select-none">
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1"
        animate={spinning && !reduceMotion ? { rotate: [0, -10, 8, -6, 0] } : { rotate: 0 }}
        transition={spinning ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }}
        style={{ transformOrigin: "50% 0%" }}
      >
        <div className="h-0 w-0 border-x-[16px] border-t-[30px] border-x-transparent border-t-pink-600 drop-shadow-md" />
      </motion.div>

      <motion.div
        className="h-full w-full rounded-full shadow-2xl shadow-pink-300/60 ring-8 ring-white"
        // Mount at the current rotation: a freshly mounted wheel (mode switch)
        // must never animate from 0deg on its own.
        initial={{ rotate: rotation }}
        animate={{ rotate: rotation }}
        transition={{
          // Only a real spin animates; resets/mode switches snap instantly.
          duration: spinning ? (reduceMotion ? 0.01 : SPIN_DURATION_MS / 1000) : 0,
          ease: [0.12, 0.82, 0.08, 1],
        }}
        onAnimationComplete={onAnimationComplete}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" role="img" aria-label="Vòng quay trà sữa">
          <circle cx={CENTER} cy={CENTER} r={RADIUS + 14} fill="#ffffff" />
          {Array.from({ length: 16 }).map((_, i) => {
            const p = polar(RADIUS + 14, i * 22.5);
            return <circle key={i} cx={p.x} cy={p.y} r="5" fill={i % 2 ? "#f9a8d4" : "#fcd34d"} />;
          })}
          {options.map((option, i) => {
            const mid = i * seg + seg / 2;
            const labelPos = polar(RADIUS * 0.66, mid);
            const emojiPos = polar(RADIUS * 0.86, mid);
            const flip = mid > 90 && mid < 270;
            return (
              <g key={option.id}>
                <path d={segmentPath(i, options.length)} fill={option.color} stroke="#ffffff" strokeWidth="3" />
                <text x={emojiPos.x} y={emojiPos.y} textAnchor="middle" dominantBaseline="middle" fontSize="20">
                  {option.emoji}
                </text>
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={fontSize}
                  fontWeight="700"
                  fill="#4a044e"
                  transform={`rotate(${flip ? mid + 180 : mid} ${labelPos.x} ${labelPos.y})`}
                >
                  {option.shortLabel ?? option.label}
                </text>
              </g>
            );
          })}
          <circle cx={CENTER} cy={CENTER} r="46" fill="#ffffff" stroke="#f9a8d4" strokeWidth="5" />
        </svg>
      </motion.div>

      <button
        type="button"
        onClick={onSpin}
        disabled={!onSpin || spinning}
        aria-label="Quay vòng quay"
        className="absolute left-1/2 top-1/2 z-20 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-4xl transition enabled:hover:scale-110 enabled:active:scale-95 disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400"
      >
        🧋
      </button>
    </div>
  );
}
