import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { formatShortcut, type ShortcutHandler } from "@/hooks/use-keyboard-shortcuts";

export function ShortcutsDialog({
  open,
  onOpenChange,
  shortcuts,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  shortcuts: ShortcutHandler[];
}) {
  const groups = shortcuts.reduce<Record<string, ShortcutHandler[]>>(
    (acc, s) => {
      const g = s.group ?? "General";
      (acc[g] ??= []).push(s);
      return acc;
    },
    {}
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Move around the workspace without touching the mouse.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-5">
          {Object.entries(groups).map(([group, items]) => (
            <div key={group}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {group}
              </p>
              <ul className="space-y-1.5">
                {items.map((s) => (
                  <li
                    key={s.description}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-muted-foreground">
                      {s.description}
                    </span>
                    <kbd className="rounded border bg-muted px-2 py-0.5 font-mono text-xs font-medium shadow-sm">
                      {formatShortcut(s)}
                    </kbd>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
