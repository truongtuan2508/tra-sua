"use client";

import { Dices, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CustomWheel, RouletteOption } from "../types";
import { newId, optionsFromLabels } from "../utils/random";
import { Wheel } from "./Wheel";

interface CustomPanelProps {
  wheels: CustomWheel[];
  loaded: boolean;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onSave: (wheel: CustomWheel) => void;
  onDelete: (id: string) => void;
  rotation: number;
  spinning: boolean;
  result: RouletteOption | null;
  onSpin: (wheel: CustomWheel) => void;
  onAnimationComplete: () => void;
}

const SAMPLE: Omit<CustomWheel, "id" | "createdAt" | "updatedAt"> = {
  name: "Ai trả tiền trà sữa?",
  options: ["Mình trả", "Bạn trả", "Chia đều", "Người thua trả", "Quay lại đi"],
};

const inputClass =
  "w-full rounded-2xl border-2 border-pink-200 bg-white/90 px-4 py-2.5 font-medium text-purple-950 placeholder:text-purple-400 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-200";

export function CustomPanel({
  wheels, loaded, selectedId, onSelect, onSave, onDelete, rotation, spinning, result, onSpin, onAnimationComplete,
}: CustomPanelProps) {
  const selected = wheels.find((w) => w.id === selectedId) ?? null;
  const wheelOptions = useMemo(() => (selected ? optionsFromLabels(selected.options) : []), [selected]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [draftOptions, setDraftOptions] = useState<string[]>(["", ""]);
  const [newOption, setNewOption] = useState("");
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setEditingId(null);
    setName("");
    setDraftOptions(["", ""]);
    setNewOption("");
    setError(null);
  }

  function startEdit(wheel: CustomWheel) {
    setEditingId(wheel.id);
    setName(wheel.name);
    setDraftOptions([...wheel.options]);
    setNewOption("");
    setError(null);
  }

  function addOption() {
    const value = newOption.trim();
    if (!value) return;
    if (draftOptions.length >= 16) {
      setError("Tối đa 16 lựa chọn cho một vòng quay thôi nha.");
      return;
    }
    setDraftOptions((prev) => [...prev.filter((o) => o.trim()), value]);
    setNewOption("");
    setError(null);
  }

  function save() {
    const options = draftOptions.map((o) => o.trim()).filter(Boolean);
    if (options.length < 2) {
      setError("Cần ít nhất 2 lựa chọn để quay được.");
      return;
    }
    const now = new Date().toISOString();
    const existing = editingId ? wheels.find((w) => w.id === editingId) : undefined;
    const wheel: CustomWheel = {
      id: existing?.id ?? newId(),
      name: name.trim() || "Vòng quay của mình",
      options,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    onSave(wheel);
    onSelect(wheel.id);
    setEditingId(wheel.id);
    setName(wheel.name);
    setDraftOptions([...options]);
    setError(null);
  }

  function createSample() {
    const now = new Date().toISOString();
    const wheel: CustomWheel = { ...SAMPLE, options: [...SAMPLE.options], id: newId(), createdAt: now, updatedAt: now };
    onSave(wheel);
    onSelect(wheel.id);
    startEdit(wheel);
  }

  if (!loaded) {
    return (
      <div className="animate-pulse py-16 text-center" aria-label="Đang tải vòng quay đã lưu">
        <p className="text-5xl" aria-hidden>🎡</p>
        <p className="mt-4 font-medium text-purple-800/70">Đang tải vòng quay đã lưu…</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display text-center text-3xl font-extrabold text-purple-950">🎡 Custom Roulette</h2>
      <p className="mt-1 text-center text-purple-800/75">Tự tạo vòng quay của riêng bạn, lưu ngay trong trình duyệt này.</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          {selected ? (
            <>
              <h3 className="font-display text-center text-2xl font-bold text-purple-950">{selected.name}</h3>
              <div className="mt-5">
                <Wheel key={selected.id} options={wheelOptions} rotation={rotation} spinning={spinning} onAnimationComplete={onAnimationComplete} onSpin={() => onSpin(selected)} />
              </div>
              <div className="mt-6 text-center" aria-live="polite">
                {result && !spinning ? (
                  <p className="font-display mb-4 text-2xl font-bold text-pink-600">{result.emoji} {result.label}</p>
                ) : (
                  <p className="mb-4 text-purple-800/70">{spinning ? "Đang quay… hồi hộp quá!" : `${selected.options.length} lựa chọn đang chờ bạn`}</p>
                )}
                <Button size="lg" onClick={() => onSpin(selected)} disabled={spinning}>
                  <Dices className={spinning ? "animate-spin" : undefined} />
                  {spinning ? "Đang quay…" : result ? "Quay lại" : "Quay ngay"}
                </Button>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-pink-300 bg-white/60 px-6 py-14 text-center">
              <p className="text-6xl" aria-hidden>🎡</p>
              <h3 className="font-display mt-4 text-2xl font-bold text-purple-950">Chưa có vòng quay nào</h3>
              <p className="mt-2 max-w-sm text-purple-800/75">
                Tạo vòng quay đầu tiên ở khung bên cạnh, hoặc thử ngay vòng quay mẫu “Ai trả tiền trà sữa?”
              </p>
              <Button className="mt-6" onClick={createSample}>
                <Plus /> Tạo vòng quay mẫu
              </Button>
            </div>
          )}
        </div>

        <div>
          {wheels.length > 0 && (
            <div className="mb-6">
              <h3 className="font-display text-xl font-bold text-purple-950">Vòng quay đã lưu</h3>
              <ul className="mt-3 space-y-2">
                {wheels.map((wheel) => (
                  <li
                    key={wheel.id}
                    className={cn(
                      "flex items-center gap-2 rounded-2xl border-2 px-4 py-3 transition",
                      wheel.id === selectedId ? "border-pink-500 bg-pink-100" : "border-white bg-white/70",
                    )}
                  >
                    <button type="button" onClick={() => onSelect(wheel.id)} disabled={spinning} className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 rounded-xl">
                      <span className="block truncate font-bold text-purple-950">{wheel.name}</span>
                      <span className="block truncate text-sm text-purple-800/70">{wheel.options.join(" · ")}</span>
                    </button>
                    <Button size="icon" variant="ghost" onClick={() => startEdit(wheel)} aria-label={`Sửa ${wheel.name}`}>
                      <Pencil />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Xóa ${wheel.name}`}
                      onClick={() => {
                        if (window.confirm(`Xóa vòng quay “${wheel.name}”?`)) {
                          onDelete(wheel.id);
                          if (editingId === wheel.id) startNew();
                        }
                      }}
                    >
                      <Trash2 />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-[2rem] border-2 border-white bg-white/70 p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-purple-950">{editingId ? "Chỉnh sửa vòng quay" : "Tạo vòng quay mới"}</h3>
              {editingId && (
                <Button size="sm" variant="outline" onClick={startNew}>
                  <Plus /> Tạo mới
                </Button>
              )}
            </div>

            <label className="mt-4 block text-sm font-bold text-purple-900" htmlFor="custom-wheel-name">Tên vòng quay</label>
            <input id="custom-wheel-name" className={`${inputClass} mt-1.5`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ví dụ: Tối nay ăn gì?" maxLength={60} />

            <p className="mt-5 text-sm font-bold text-purple-900">Các lựa chọn</p>
            <ul className="mt-2 space-y-2">
              {draftOptions.map((option, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-pink-100 text-sm font-bold text-pink-700">{i + 1}</span>
                  <input
                    className={inputClass}
                    value={option}
                    onChange={(e) => setDraftOptions((prev) => prev.map((o, j) => (j === i ? e.target.value : o)))}
                    placeholder={`Lựa chọn ${i + 1}`}
                    maxLength={60}
                    aria-label={`Lựa chọn ${i + 1}`}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Xóa lựa chọn ${i + 1}`}
                    onClick={() => setDraftOptions((prev) => prev.filter((_, j) => j !== i))}
                  >
                    <X />
                  </Button>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex gap-2">
              <input
                className={inputClass}
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addOption(); } }}
                placeholder="Thêm lựa chọn mới…"
                maxLength={60}
                aria-label="Thêm lựa chọn mới"
              />
              <Button variant="outline" onClick={addOption} className="shrink-0">
                <Plus /> Thêm
              </Button>
            </div>

            {error && <p className="mt-3 font-medium text-pink-600" role="alert">{error}</p>}

            <Button className="mt-5 w-full" size="lg" onClick={save}>
              <Save /> {editingId ? "Lưu thay đổi" : "Lưu vòng quay"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
