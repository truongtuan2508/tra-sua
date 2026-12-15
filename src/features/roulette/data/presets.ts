import type { ModeId, RouletteOption } from "../types";

export const PASTEL_COLORS = [
  "#f9a8d4", "#c4b5fd", "#fde68a", "#fbcfe8",
  "#a5b4fc", "#fcd34d", "#fda4af", "#ddd6fe",
  "#fde68a", "#f9a8d4", "#c4b5fd", "#fbcfe8",
] as const;

const CUSTOM_EMOJIS = ["🧋", "🍓", "🍵", "🍑", "🍮", "🍇", "🍋", "🍫"] as const;
export { CUSTOM_EMOJIS };

function opt(id: string, label: string, emoji: string, color: string, shortLabel?: string): RouletteOption {
  return { id, label, emoji, color, shortLabel };
}

export const DRINK_OPTIONS: RouletteOption[] = [
  opt("truyen-thong", "Trà sữa truyền thống", "🧋", "#f9a8d4", "Truyền thống"),
  opt("matcha", "Matcha Latte", "🍵", "#c4b5fd", "Matcha"),
  opt("tra-dao", "Trà đào", "🍑", "#fde68a", "Trà đào"),
  opt("tra-vai", "Trà vải", "🍒", "#fbcfe8", "Trà vải"),
  opt("khoai-mon", "Trà sữa khoai môn", "🍠", "#a5b4fc", "Khoai môn"),
  opt("o-long", "Ô long kem cheese", "🧀", "#fcd34d", "Ô long cheese"),
  opt("tra-dau", "Trà dâu", "🍓", "#fda4af", "Trà dâu"),
  opt("socola", "Trà sữa socola", "🍫", "#ddd6fe", "Socola"),
];

export const TOPPING_OPTIONS: RouletteOption[] = [
  opt("tran-chau-den", "Trân châu đen", "⚫", "#f9a8d4", "TC đen"),
  opt("tran-chau-trang", "Trân châu trắng", "⚪", "#c4b5fd", "TC trắng"),
  opt("pudding", "Pudding", "🍮", "#fde68a", "Pudding"),
  opt("thach-trai-cay", "Thạch trái cây", "🍓", "#fbcfe8", "Thạch trái cây"),
  opt("kem-cheese", "Kem cheese", "🧀", "#a5b4fc", "Kem cheese"),
  opt("thach-dua", "Thạch dừa", "🥥", "#fcd34d", "Thạch dừa"),
  opt("suong-sao", "Sương sáo", "🌿", "#fda4af", "Sương sáo"),
];

export const DARE_OPTIONS: RouletteOption[] = [
  opt("meme", "Gửi meme trà sữa vào nhóm", "😂", "#f9a8d4", "Gửi meme"),
  opt("avatar", "Đổi avatar thành ly trà sữa trong một ngày", "🧋", "#c4b5fd", "Đổi avatar"),
  opt("story", "Kể một câu chuyện hài", "🎤", "#fde68a", "Kể chuyện hài"),
  opt("nickname", "Đặt biệt danh trà sữa cho bạn thân", "🏷️", "#fbcfe8", "Đặt biệt danh"),
  opt("selfie", "Chụp ảnh biểu cảm hài hước", "🤪", "#a5b4fc", "Ảnh hài hước"),
  opt("sing", "Hát một đoạn nhạc về trà sữa", "🎵", "#fcd34d", "Hát 1 đoạn"),
  opt("compliment", "Khen mỗi người trong nhóm một câu", "💖", "#fda4af", "Khen cả nhóm"),
  opt("dance", "Nhảy một điệu ngắn 10 giây", "💃", "#ddd6fe", "Nhảy 10 giây"),
];

export const SUGAR_LEVELS = ["0% đường", "30% đường", "50% đường", "70% đường", "100% đường"] as const;
export const ICE_LEVELS = ["Không đá", "Ít đá", "Đá vừa", "Nhiều đá"] as const;

export interface ModeMeta {
  id: ModeId;
  title: string;
  subtitle: string;
  emoji: string;
  cardClass: string;
}

export const MODES: ModeMeta[] = [
  { id: "drink", title: "Random Drink", subtitle: "Quay chọn đồ uống hôm nay", emoji: "🧋", cardClass: "bg-pink-100 hover:bg-pink-200" },
  { id: "topping", title: "Topping Roulette", subtitle: "Topping nào sẽ được chọn?", emoji: "🍮", cardClass: "bg-violet-100 hover:bg-violet-200" },
  { id: "dare", title: "Dare Roulette", subtitle: "Thử thách vui cho cả nhóm", emoji: "🎲", cardClass: "bg-amber-100 hover:bg-amber-200" },
  { id: "mystery", title: "Mystery Drink", subtitle: "Combo bí ẩn: trà + topping + đường + đá", emoji: "✨", cardClass: "bg-fuchsia-100 hover:bg-fuchsia-200" },
  { id: "custom", title: "Custom Roulette", subtitle: "Tự tạo vòng quay của riêng bạn", emoji: "🎡", cardClass: "bg-purple-100 hover:bg-purple-200" },
];
