import { Check, CloudOff, Loader2 } from "lucide-react";
import type { SaveStatus as Status } from "@/hooks/use-autosave-draft";

export function SaveStatus({
  status,
  savedAt,
}: {
  status: Status;
  savedAt: Date | null;
}) {
  if (status === "saving") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving…
      </span>
    );
  }
  if (status === "error") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-destructive">
        <CloudOff className="h-3.5 w-3.5" /> Save failed
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Check className="h-3.5 w-3.5 text-emerald-500" />
      {savedAt
        ? `Saved ${savedAt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}`
        : "All changes saved"}
    </span>
  );
}
