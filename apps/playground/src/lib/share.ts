export type PlaygroundState = {
  code: string;
  preset: string;
};

export function encodeState(state: PlaygroundState): string {
  const json = JSON.stringify(state);
  if (typeof window === "undefined") return "";
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeState(encoded: string): PlaygroundState | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json) as PlaygroundState;
  } catch {
    return null;
  }
}

export function buildShareUrl(state: PlaygroundState) {
  const url = new URL(window.location.href);
  url.searchParams.set("state", encodeState(state));
  return url.toString();
}

export function readStateFromUrl(): PlaygroundState | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get("state");
  if (!encoded) return null;
  return decodeState(encoded);
}

export function exportCode(code: string, filename = "preview.tsx") {
  const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
