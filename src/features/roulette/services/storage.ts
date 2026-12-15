export const HISTORY_KEY = "milktea-club:history:v1";
export const CUSTOM_WHEELS_KEY = "milktea-club:custom-wheels:v1";

export interface LoadResult<T> {
  data: T;
  error: string | null;
}

export function loadJSON<T>(key: string, fallback: T): LoadResult<T> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { data: fallback, error: null };
    return { data: JSON.parse(raw) as T, error: null };
  } catch {
    return { data: fallback, error: "Dữ liệu đã lưu bị lỗi, mình đã bắt đầu lại từ đầu." };
  }
}

export function saveJSON(key: string, value: unknown): string | null {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return null;
  } catch {
    return "Không lưu được vào trình duyệt (localStorage đầy hoặc bị chặn).";
  }
}
