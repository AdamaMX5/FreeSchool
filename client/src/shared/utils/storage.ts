// Defensive localStorage helpers: storage may be unavailable (private mode, quota) or
// hold stale/foreign data, so reads never throw and callers validate the parsed shape.
export function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore: persistence is a convenience only.
  }
}
