export type ModeId = "drink" | "topping" | "dare" | "mystery" | "custom";

export interface RouletteOption {
  id: string;
  label: string;
  shortLabel?: string;
  emoji: string;
  color: string;
}

export interface MysteryCombo {
  drink: string;
  topping: string;
  sugar: string;
  ice: string;
}

export interface CustomWheel {
  id: string;
  name: string;
  options: string[];
  createdAt: string;
  updatedAt: string;
}

export interface HistoryEntry {
  id: string;
  mode: ModeId;
  modeLabel: string;
  result: string;
  detail?: string;
  customWheelId?: string;
  createdAt: string;
}
