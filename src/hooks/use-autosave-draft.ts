import * as React from "react";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

interface Options {
  /** localStorage key the draft is persisted under. */
  storageKey: string;
  /** Debounce window before a save fires, ms. */
  delay?: number;
}

/**
 * Debounced automatic draft saving. Persists `value` to localStorage shortly
 * after it stops changing and exposes a status the UI can surface ("Saving…",
 * "All changes saved"). Returns the last-saved timestamp and a manual flush.
 */
export function useAutosaveDraft<T>(value: T, { storageKey, delay = 900 }: Options) {
  const [status, setStatus] = React.useState<SaveStatus>("idle");
  const [savedAt, setSavedAt] = React.useState<Date | null>(null);
  const firstRun = React.useRef(true);
  const timer = React.useRef<ReturnType<typeof setTimeout>>();

  const flush = React.useCallback(
    (val: T) => {
      try {
        setStatus("saving");
        localStorage.setItem(storageKey, JSON.stringify(val));
        // Simulate network latency for a realistic "saving" indicator.
        window.setTimeout(() => {
          setSavedAt(new Date());
          setStatus("saved");
        }, 280);
      } catch {
        setStatus("error");
      }
    },
    [storageKey]
  );

  React.useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setStatus("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => flush(value), delay);
    return () => clearTimeout(timer.current);
  }, [value, delay, flush]);

  return { status, savedAt, flushNow: () => flush(value) };
}
