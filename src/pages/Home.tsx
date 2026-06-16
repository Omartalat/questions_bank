import * as React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  FileStack,
  Plus,
  Search,
  Sparkles,
  Upload,
} from "lucide-react";
import { Logo } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { NewSessionDialog } from "@/components/new-session-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useAuth } from "@/context/auth";
import { mockFiles, mockSessions } from "@/lib/mock-data";
import {
  fileColor,
  fileIcon,
  formatKb,
  relativeTime,
} from "@/lib/format";
import type { SessionSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<SessionSummary["status"], string> = {
  draft: "warning",
  complete: "success",
  "in-progress": "default",
} as const as Record<SessionSummary["status"], string>;

export function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [query, setQuery] = React.useState("");
  const [newSessionOpen, setNewSessionOpen] = React.useState(false);

  const filteredSessions = mockSessions.filter((s) =>
    s.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredFiles = mockFiles.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  function startNewSession() {
    setNewSessionOpen(true);
  }

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Logo />
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sessions and files…"
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        {/* Hero / new session */}
        <section className="flex flex-col gap-4 rounded-2xl border bg-gradient-to-br from-primary to-indigo-600 p-6 text-primary-foreground shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-1.5">
            <p className="flex items-center gap-2 text-sm font-medium opacity-90">
              <Sparkles className="h-4 w-4" /> Welcome back,{" "}
              <span className="capitalize">{firstName}</span>
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to build your next question bank?
            </h1>
            <p className="max-w-lg text-sm opacity-90">
              Upload your notes or pick up a recent session. We&apos;ll help you
              turn them into practice questions.
            </p>
          </div>
          <Button
            size="lg"
            variant="secondary"
            className="shrink-0 shadow-md"
            onClick={startNewSession}
          >
            <Plus /> New session
          </Button>
        </section>

        {/* Mobile search */}
        <div className="relative md:hidden">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sessions and files…"
            className="pl-9"
          />
        </div>

        <StatRow />

        <Tabs defaultValue="sessions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="sessions">
              <Clock /> Recent sessions
            </TabsTrigger>
            <TabsTrigger value="files">
              <FileStack /> Your files
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sessions" className="space-y-4">
            {filteredSessions.length === 0 ? (
              <EmptyState
                label="No sessions match your search."
                action="Start a new session"
                onAction={startNewSession}
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <NewSessionCard onClick={startNewSession} />
                {filteredSessions.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => navigate(`/session/${s.id}`)}
                    className="group text-left"
                  >
                    <Card className="h-full transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                      <CardContent className="flex h-full flex-col gap-4 p-5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold leading-snug">
                            {s.title}
                          </h3>
                          <Badge
                            variant={statusStyles[s.status] as never}
                            className="shrink-0 capitalize"
                          >
                            {s.status.replace("-", " ")}
                          </Badge>
                        </div>
                        <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-3">
                            <span>{s.questionCount} questions</span>
                            <span>·</span>
                            <span>{s.fileCount} files</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {relativeTime(s.updatedAt)}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                          Open <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </CardContent>
                    </Card>
                  </button>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="files" className="space-y-4">
            <div className="flex justify-end">
              <Button variant="outline" size="sm">
                <Upload /> Upload files
              </Button>
            </div>
            {filteredFiles.length === 0 ? (
              <EmptyState label="No files match your search." />
            ) : (
              <Card>
                <ul className="divide-y">
                  {filteredFiles.map((f) => {
                    const Icon = fileIcon(f.type);
                    return (
                      <li
                        key={f.id}
                        className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/50"
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                            fileColor(f.type)
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">{f.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {f.pages} pages · {formatKb(f.sizeKb)} ·{" "}
                            {relativeTime(f.uploadedAt)}
                          </p>
                        </div>
                        <div className="hidden gap-1.5 sm:flex">
                          {f.tags.map((t) => (
                            <Badge key={t} variant="secondary">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={startNewSession}
                        >
                          Use <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <NewSessionDialog
        open={newSessionOpen}
        onOpenChange={setNewSessionOpen}
      />
    </div>
  );
}

function StatRow() {
  const stats = [
    { label: "Sessions", value: mockSessions.length, icon: Clock },
    { label: "Files", value: mockFiles.length, icon: FileStack },
    {
      label: "Questions generated",
      value: mockSessions.reduce((a, s) => a + s.questionCount, 0),
      icon: Sparkles,
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <s.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-bold leading-none">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function NewSessionCard({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-left">
      <Card className="flex h-full min-h-[150px] items-center justify-center border-dashed transition-colors hover:border-primary hover:bg-accent/40">
        <CardContent className="flex flex-col items-center gap-2 p-5 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Plus className="h-5 w-5" />
          </span>
          <p className="font-medium">Start a new session</p>
          <p className="text-xs text-muted-foreground">
            Upload material & generate questions
          </p>
        </CardContent>
      </Card>
    </button>
  );
}

function EmptyState({
  label,
  action,
  onAction,
}: {
  label: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <Search className="h-8 w-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">{label}</p>
        {action && onAction && (
          <Button onClick={onAction} size="sm">
            <Plus /> {action}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
