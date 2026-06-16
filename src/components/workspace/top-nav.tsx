import * as React from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  FileQuestion,
  FileText,
  Keyboard,
  MessagesSquare,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { SaveStatus } from "./save-status";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { SaveStatus as Status } from "@/hooks/use-autosave-draft";
import { cn } from "@/lib/utils";

export type WorkspaceView = "documents" | "chat" | "generate" | "bank";

export const views: {
  id: WorkspaceView;
  label: string;
  icon: typeof FileText;
  shortcut: string;
}[] = [
  { id: "documents", label: "Documents", icon: FileText, shortcut: "1" },
  { id: "chat", label: "Chat", icon: MessagesSquare, shortcut: "2" },
  { id: "generate", label: "Generate", icon: Wand2, shortcut: "3" },
  { id: "bank", label: "Question Bank", icon: FileQuestion, shortcut: "4" },
];

export function WorkspaceTopNav({
  title,
  onTitleChange,
  view,
  onViewChange,
  saveStatus,
  savedAt,
  onOpenShortcuts,
}: {
  title: string;
  onTitleChange: (v: string) => void;
  view: WorkspaceView;
  onViewChange: (v: WorkspaceView) => void;
  saveStatus: Status;
  savedAt: Date | null;
  onOpenShortcuts: () => void;
}) {
  const navigate = useNavigate();
  const [editing, setEditing] = React.useState(false);

  return (
    <header className="z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            aria-label="Back to home"
          >
            <ChevronLeft />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Back to home</TooltipContent>
      </Tooltip>

      <div className="flex min-w-0 items-center gap-2">
        {editing ? (
          <Input
            autoFocus
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === "Enter" && setEditing(false)}
            className="h-8 w-48 font-semibold sm:w-64"
          />
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="truncate rounded px-1.5 py-1 text-sm font-semibold hover:bg-muted"
            title="Rename session"
          >
            {title}
          </button>
        )}
      </div>

      {/* View switcher — indicates the current visual view */}
      <nav className="mx-auto hidden items-center gap-1 rounded-lg bg-muted p-1 md:flex">
        {views.map((v) => {
          const active = view === v.id;
          const Icon = v.icon;
          return (
            <Tooltip key={v.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onViewChange(v.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden lg:inline">{v.label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent className="flex items-center gap-1.5">
                {v.label}
                <kbd className="rounded bg-background/20 px-1 text-[10px]">
                  ⌘{v.shortcut}
                </kbd>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-1">
        <div className="mr-1 hidden sm:block">
          <SaveStatus status={saveStatus} savedAt={savedAt} />
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenShortcuts}
              aria-label="Keyboard shortcuts"
            >
              <Keyboard />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="flex items-center gap-1.5">
            Shortcuts <kbd className="rounded bg-background/20 px-1">?</kbd>
          </TooltipContent>
        </Tooltip>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}

/** Bottom tab bar shown on small screens to switch the single visible view. */
export function MobileViewBar({
  view,
  onViewChange,
}: {
  view: WorkspaceView;
  onViewChange: (v: WorkspaceView) => void;
}) {
  return (
    <nav className="grid shrink-0 grid-cols-4 border-t bg-background md:hidden">
      {views.map((v) => {
        const active = view === v.id;
        const Icon = v.icon;
        return (
          <button
            key={v.id}
            onClick={() => onViewChange(v.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition-colors",
              active ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className="h-5 w-5" />
            {v.label.split(" ")[0]}
          </button>
        );
      })}
    </nav>
  );
}
