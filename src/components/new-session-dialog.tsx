import * as React from "react";
import { useNavigate } from "react-router-dom";
import { FileUp, Loader2, Sparkles, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  fileColor,
  fileIcon,
  fileTypeFromName,
  formatKb,
} from "@/lib/format";
import type { DocFile } from "@/lib/types";
import { cn } from "@/lib/utils";

const ACCEPT = ".pdf,.doc,.docx,.txt,.rtf,.ppt,.pptx,.md,.png,.jpg,.jpeg";

export function NewSessionDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const navigate = useNavigate();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [title, setTitle] = React.useState("");
  const [files, setFiles] = React.useState<File[]>([]);
  const [dragOver, setDragOver] = React.useState(false);
  const [creating, setCreating] = React.useState(false);

  function reset() {
    setTitle("");
    setFiles([]);
    setDragOver(false);
    setCreating(false);
  }

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => {
      const seen = new Set(prev.map((f) => f.name + f.size));
      const incoming = Array.from(list).filter(
        (f) => !seen.has(f.name + f.size)
      );
      return [...prev, ...incoming];
    });
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function create() {
    if (!files.length) return;
    setCreating(true);
    const docs: DocFile[] = files.map((f, i) => ({
      id: `up-${Date.now()}-${i}`,
      name: f.name,
      type: fileTypeFromName(f.name),
      pages: 0,
      sizeKb: Math.max(1, Math.round(f.size / 1024)),
      uploadedAt: new Date().toISOString(),
      tags: [],
    }));
    // Simulate an upload before opening the workspace.
    setTimeout(() => {
      onOpenChange(false);
      navigate("/session/new", {
        state: { files: docs, title: title.trim() || undefined },
      });
      reset();
    }, 600);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) reset();
        onOpenChange(v);
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            Start a new session
          </DialogTitle>
          <DialogDescription>
            Upload the documents for this session. Only these files will be used
            to generate its question bank.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="session-title">
              Session name{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Input
              id="session-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cardiovascular Block — Final Review"
            />
          </div>

          {/* Drop zone */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") && inputRef.current?.click()
            }
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors",
              dragOver
                ? "border-primary bg-accent/50"
                : "border-border hover:border-primary/50 hover:bg-muted/50"
            )}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FileUp className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium">
              Drag &amp; drop files, or{" "}
              <span className="text-primary">browse</span>
            </p>
            <p className="text-xs text-muted-foreground">
              PDF, Word, PowerPoint, text, or images
            </p>
            <input
              ref={inputRef}
              type="file"
              multiple
              accept={ACCEPT}
              className="hidden"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          {files.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                {files.length} file{files.length > 1 ? "s" : ""} selected
              </p>
              <ScrollArea className="max-h-44 scrollbar-thin">
                <ul className="space-y-1.5 pr-2">
                  {files.map((f, i) => {
                    const type = fileTypeFromName(f.name);
                    const Icon = fileIcon(type);
                    return (
                      <li
                        key={f.name + f.size + i}
                        className="flex items-center gap-2.5 rounded-lg border bg-card px-2.5 py-2"
                      >
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                            fileColor(type)
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {f.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatKb(Math.max(1, Math.round(f.size / 1024)))}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => removeFile(i)}
                          aria-label={`Remove ${f.name}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </ScrollArea>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={create} disabled={!files.length || creating}>
            {creating ? (
              <>
                <Loader2 className="animate-spin" /> Creating…
              </>
            ) : (
              <>
                <Sparkles /> Create session
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
