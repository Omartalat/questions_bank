import * as React from "react";
import { useLocation, useParams } from "react-router-dom";
import { FileSidebar } from "@/components/workspace/file-sidebar";
import { ChatPanel } from "@/components/workspace/chat-panel";
import { QuizPanel, type QuizConfig } from "@/components/workspace/quiz-panel";
import {
  MobileViewBar,
  WorkspaceTopNav,
  views,
  type WorkspaceView,
} from "@/components/workspace/top-nav";
import { ShortcutsDialog } from "@/components/shortcuts-dialog";
import {
  useKeyboardShortcuts,
  type ShortcutHandler,
} from "@/hooks/use-keyboard-shortcuts";
import { useAutosaveDraft } from "@/hooks/use-autosave-draft";
import { useMediaQuery } from "@/hooks/use-media-query";
import { mockFiles } from "@/lib/mock-data";
import type { DocFile, QuizQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

const defaultConfig: QuizConfig = {
  types: ["mcq", "true-false"],
  count: 10,
  difficulty: "mixed",
  instructions: "",
};

interface PersistedDraft {
  title: string;
  files: DocFile[];
  selected: string[];
  config: QuizConfig;
  questions: QuizQuestion[];
}

interface NewSessionState {
  files?: DocFile[];
  title?: string;
}

export function Workspace() {
  const { id = "new" } = useParams();
  const storageKey = `qb.session.${id}`;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const navState = (useLocation().state as NewSessionState | null) ?? null;

  // Restore any persisted draft for this session.
  const restored = React.useMemo<PersistedDraft | null>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as PersistedDraft) : null;
    } catch {
      return null;
    }
  }, [storageKey]);

  // Files uploaded when starting the session take priority and are the ONLY
  // files used; otherwise restore the persisted draft, then fall back to the
  // demo library for existing sessions.
  const [files] = React.useState<DocFile[]>(
    navState?.files ?? restored?.files ?? mockFiles
  );

  const [title, setTitle] = React.useState(
    navState?.title ?? restored?.title ?? "Untitled session"
  );
  const [selected, setSelected] = React.useState<Set<string>>(
    new Set(
      restored?.selected ??
        (navState?.files
          ? navState.files.map((f) => f.id)
          : [mockFiles[0].id, mockFiles[2].id])
    )
  );
  const [config, setConfig] = React.useState<QuizConfig>(
    restored?.config ?? defaultConfig
  );
  const [questions, setQuestions] = React.useState<QuizQuestion[]>(
    restored?.questions ?? []
  );

  const [view, setView] = React.useState<WorkspaceView>("generate");
  const [collapsed, setCollapsed] = React.useState(false);
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false);
  const [topPct, setTopPct] = React.useState(46); // vertical split %

  const searchRef = React.useRef<HTMLInputElement>(null);
  const composerRef = React.useRef<HTMLTextAreaElement>(null);
  const splitRef = React.useRef<HTMLDivElement>(null);

  // Autosave the whole draft.
  const draft = React.useMemo<PersistedDraft>(
    () => ({ title, files, selected: Array.from(selected), config, questions }),
    [title, files, selected, config, questions]
  );
  const { status, savedAt, flushNow } = useAutosaveDraft(draft, { storageKey });

  function toggleFile(fileId: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(fileId) ? next.delete(fileId) : next.add(fileId);
      return next;
    });
  }

  // Switching view focuses the relevant panel for a keyboard-first flow.
  const goToView = React.useCallback(
    (v: WorkspaceView) => {
      setView(v);
      if (v === "documents") {
        setCollapsed(false);
        requestAnimationFrame(() => searchRef.current?.focus());
      } else if (v === "chat") {
        requestAnimationFrame(() => composerRef.current?.focus());
      }
    },
    []
  );

  // Vertical split drag handling.
  function onSplitDrag(e: React.PointerEvent) {
    e.preventDefault();
    const container = splitRef.current;
    if (!container) return;
    const move = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const pct = ((ev.clientY - rect.top) / rect.height) * 100;
      setTopPct(Math.min(75, Math.max(25, pct)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  const shortcuts = React.useMemo<ShortcutHandler[]>(
    () => [
      ...views.map((v) => ({
        key: v.shortcut,
        meta: true,
        description: `Go to ${v.label}`,
        group: "Navigation",
        run: () => goToView(v.id),
      })),
      {
        key: "b",
        meta: true,
        description: "Toggle documents sidebar",
        group: "Layout",
        run: () => setCollapsed((c) => !c),
      },
      {
        key: "k",
        meta: true,
        description: "Search / filter documents",
        group: "Navigation",
        run: () => goToView("documents"),
      },
      {
        key: "s",
        meta: true,
        description: "Save draft now",
        group: "Workspace",
        run: () => flushNow(),
      },
      {
        key: "/",
        meta: true,
        description: "Focus chat composer",
        group: "Navigation",
        run: () => goToView("chat"),
      },
      {
        key: "?",
        shift: true,
        description: "Show keyboard shortcuts",
        group: "Workspace",
        run: () => setShortcutsOpen(true),
      },
    ],
    [goToView, flushNow]
  );

  useKeyboardShortcuts(shortcuts);

  const quizTab = view === "bank" ? "bank" : "generate";

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-muted/20">
      <WorkspaceTopNav
        title={title}
        onTitleChange={setTitle}
        view={view}
        onViewChange={goToView}
        saveStatus={status}
        savedAt={savedAt}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      {/* DESKTOP: two columns */}
      {isDesktop ? (
        <div className="flex min-h-0 flex-1">
          {/* Left column: vertical split (documents over chat) */}
          <div
            ref={splitRef}
            className={cn(
              "flex shrink-0 flex-col border-r bg-background transition-[width] duration-200",
              collapsed ? "w-14" : "w-[42rem]"
            )}
          >
            <section
              aria-label="Documents"
              style={collapsed ? undefined : { height: `${topPct}%` }}
              className={cn(
                "min-h-0 overflow-hidden",
                collapsed && "flex-1",
                view === "documents" &&
                  !collapsed &&
                  "ring-1 ring-inset ring-primary/30"
              )}
            >
              <FileSidebar
                files={files}
                selected={selected}
                onToggle={toggleFile}
                collapsed={collapsed}
                onCollapse={() => setCollapsed((c) => !c)}
                searchRef={searchRef}
              />
            </section>

            {!collapsed && (
              <>
                <div
                  onPointerDown={onSplitDrag}
                  className="group flex h-1.5 cursor-row-resize items-center justify-center border-y bg-muted/50 hover:bg-primary/10"
                  role="separator"
                  aria-orientation="horizontal"
                >
                  <span className="h-0.5 w-8 rounded-full bg-border group-hover:bg-primary/50" />
                </div>
                <section
                  aria-label="AI chat"
                  className={cn(
                    "min-h-0 flex-1 overflow-hidden",
                    view === "chat" && "ring-1 ring-inset ring-primary/30"
                  )}
                >
                  <ChatPanel composerRef={composerRef} />
                </section>
              </>
            )}
          </div>

          {/* Right column: quiz generation & question bank */}
          <main className="min-w-0 flex-1 bg-background">
            <QuizPanel
              tab={quizTab}
              onTabChange={(t) => setView(t as WorkspaceView)}
              config={config}
              setConfig={setConfig}
              questions={questions}
              setQuestions={setQuestions}
              selectedFileCount={selected.size}
            />
          </main>
        </div>
      ) : (
        /* MOBILE: single active view */
        <>
          <main className="min-h-0 flex-1 bg-background">
            {view === "documents" && (
              <FileSidebar
                files={files}
                selected={selected}
                onToggle={toggleFile}
                collapsed={false}
                onCollapse={() => goToView("chat")}
                searchRef={searchRef}
              />
            )}
            {view === "chat" && <ChatPanel composerRef={composerRef} />}
            {(view === "generate" || view === "bank") && (
              <QuizPanel
                tab={quizTab}
                onTabChange={(t) => setView(t as WorkspaceView)}
                config={config}
                setConfig={setConfig}
                questions={questions}
                setQuestions={setQuestions}
                selectedFileCount={selected.size}
              />
            )}
          </main>
          <MobileViewBar view={view} onViewChange={goToView} />
        </>
      )}

      <ShortcutsDialog
        open={shortcutsOpen}
        onOpenChange={setShortcutsOpen}
        shortcuts={shortcuts}
      />
    </div>
  );
}
