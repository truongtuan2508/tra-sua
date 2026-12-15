export type ShareOutcome = "shared" | "copied" | "failed";

export async function shareResult(text: string): Promise<ShareOutcome> {
  const payload = { title: "Tea Roulette – MilkTea Club", text };
  try {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      await navigator.share(payload);
      return "shared";
    }
    throw new Error("Web Share API unavailable");
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") return "shared";
    try {
      await navigator.clipboard.writeText(text);
      return "copied";
    } catch {
      return "failed";
    }
  }
}
