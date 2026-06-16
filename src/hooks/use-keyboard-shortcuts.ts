import * as React from "react";

export interface ShortcutHandler {
  /** Single key, optionally with modifiers, e.g. "k", "1", "/", "?" */
  key: string;
  meta?: boolean; // Cmd / Ctrl
  shift?: boolean;
  description: string;
  group?: string;
  run: (e: KeyboardEvent) => void;
}

function isTypingTarget(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    el.isContentEditable
  );
}

/**
 * Registers global keyboard shortcuts. Modifier shortcuts (Cmd/Ctrl) fire even
 * while typing; bare-key shortcuts are suppressed inside form fields so they
 * don't hijack normal text entry.
 */
export function useKeyboardShortcuts(shortcuts: ShortcutHandler[]) {
  const ref = React.useRef(shortcuts);
  ref.current = shortcuts;

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const typing = isTypingTarget(e.target);
      for (const s of ref.current) {
        const needsMeta = !!s.meta;
        const metaPressed = e.metaKey || e.ctrlKey;
        if (needsMeta !== metaPressed) continue;
        if (!!s.shift !== e.shiftKey) continue;
        if (e.key.toLowerCase() !== s.key.toLowerCase()) continue;
        // Bare-key shortcuts are ignored while typing in a field.
        if (!needsMeta && typing) continue;
        e.preventDefault();
        s.run(e);
        return;
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}

/** Pretty-print a shortcut for display, OS-aware. */
export function formatShortcut(s: Pick<ShortcutHandler, "key" | "meta" | "shift">) {
  const isMac =
    typeof navigator !== "undefined" &&
    /mac/i.test(navigator.platform || navigator.userAgent);
  const parts: string[] = [];
  if (s.meta) parts.push(isMac ? "⌘" : "Ctrl");
  if (s.shift) parts.push(isMac ? "⇧" : "Shift");
  parts.push(s.key === " " ? "Space" : s.key.toUpperCase());
  return parts.join(isMac ? "" : "+");
}
