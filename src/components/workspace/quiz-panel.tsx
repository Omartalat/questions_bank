import * as React from "react";
import {
  Bookmark,
  Download,
  FileQuestion,
  Loader2,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { QuestionCard } from "./question-card";
import { mockQuestions } from "@/lib/mock-data";
import type {
  Difficulty,
  QuestionType,
  QuizQuestion,
} from "@/lib/types";
import { cn } from "@/lib/utils";

export interface QuizConfig {
  types: QuestionType[];
  count: number;
  difficulty: Difficulty | "mixed";
  instructions: string;
}

const questionTypeOptions: { value: QuestionType; label: string }[] = [
  { value: "mcq", label: "Multiple choice" },
  { value: "true-false", label: "True / False" },
  { value: "short-answer", label: "Short answer" },
  { value: "fill-blank", label: "Fill in the blank" },
];

export function QuizPanel({
  tab,
  onTabChange,
  config,
  setConfig,
  questions,
  setQuestions,
  selectedFileCount,
}: {
  tab: string;
  onTabChange: (v: string) => void;
  config: QuizConfig;
  setConfig: React.Dispatch<React.SetStateAction<QuizConfig>>;
  questions: QuizQuestion[];
  setQuestions: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
  selectedFileCount: number;
}) {
  const [generating, setGenerating] = React.useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = React.useState(false);

  function toggleType(t: QuestionType) {
    setConfig((c) => {
      const has = c.types.includes(t);
      const types = has
        ? c.types.filter((x) => x !== t)
        : [...c.types, t];
      return { ...c, types: types.length ? types : c.types };
    });
  }

  function generate() {
    setGenerating(true);
    setTimeout(() => {
      const fresh = mockQuestions.map((q) => ({
        ...q,
        id: crypto.randomUUID(),
      }));
      setQuestions((prev) => [...fresh, ...prev]);
      setGenerating(false);
      onTabChange("bank");
    }, 1100);
  }

  function toggleBookmark(id: string) {
    setQuestions((qs) =>
      qs.map((q) => (q.id === id ? { ...q, bookmarked: !q.bookmarked } : q))
    );
  }

  function remove(id: string) {
    setQuestions((qs) => qs.filter((q) => q.id !== id));
  }

  const visible = bookmarkedOnly
    ? questions.filter((q) => q.bookmarked)
    : questions;

  return (
    <Tabs
      value={tab}
      onValueChange={onTabChange}
      className="flex h-full flex-col"
    >
      <div className="flex items-center justify-between gap-2 border-b px-4 py-2.5">
        <TabsList>
          <TabsTrigger value="generate">
            <Wand2 /> Generate
          </TabsTrigger>
          <TabsTrigger value="bank">
            <FileQuestion /> Question Bank
            {questions.length > 0 && (
              <Badge
                variant="secondary"
                className="ml-1 h-5 px-1.5 text-[10px]"
              >
                {questions.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
        <Button variant="outline" size="sm" disabled={!questions.length}>
          <Download /> Export
        </Button>
      </div>

      {/* GENERATE */}
      <TabsContent
        value="generate"
        className="m-0 min-h-0 flex-1 data-[state=inactive]:hidden"
      >
        <ScrollArea className="h-full scrollbar-thin">
          <div className="mx-auto max-w-2xl space-y-6 p-5">
            <div className="rounded-xl border bg-gradient-to-br from-primary/5 to-transparent p-4">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-primary" />
                {selectedFileCount > 0
                  ? `Generating from ${selectedFileCount} selected document${
                      selectedFileCount > 1 ? "s" : ""
                    }`
                  : "Select documents in the sidebar to ground generation"}
              </p>
            </div>

            <div className="space-y-3">
              <Label>Question types</Label>
              <div className="grid grid-cols-2 gap-2">
                {questionTypeOptions.map((opt) => {
                  const active = config.types.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => toggleType(opt.value)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "border-primary bg-primary/5 text-primary"
                          : "hover:bg-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full border",
                          active && "border-primary bg-primary"
                        )}
                      >
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                        )}
                      </span>
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Number of questions</Label>
                <Badge variant="secondary">{config.count}</Badge>
              </div>
              <Slider
                value={[config.count]}
                min={1}
                max={25}
                step={1}
                onValueChange={([v]) =>
                  setConfig((c) => ({ ...c, count: v }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Difficulty</Label>
              <Select
                value={config.difficulty}
                onValueChange={(v) =>
                  setConfig((c) => ({
                    ...c,
                    difficulty: v as QuizConfig["difficulty"],
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mixed">Mixed</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">
                Custom instructions{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="instructions"
                value={config.instructions}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, instructions: e.target.value }))
                }
                placeholder="e.g. Focus on clinical applications and avoid pure recall questions."
                className="min-h-[88px] resize-none"
              />
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={generate}
              disabled={generating}
            >
              {generating ? (
                <>
                  <Loader2 className="animate-spin" /> Generating…
                </>
              ) : (
                <>
                  <Wand2 /> Generate {config.count} questions
                </>
              )}
            </Button>
          </div>
        </ScrollArea>
      </TabsContent>

      {/* QUESTION BANK */}
      <TabsContent
        value="bank"
        className="m-0 min-h-0 flex-1 data-[state=inactive]:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-2 px-4 py-2.5">
            <p className="text-sm text-muted-foreground">
              {visible.length} question{visible.length === 1 ? "" : "s"}
            </p>
            <Button
              variant={bookmarkedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setBookmarkedOnly((v) => !v)}
            >
              <Bookmark
                className={cn(bookmarkedOnly && "fill-primary-foreground")}
              />
              Bookmarked
            </Button>
          </div>
          <ScrollArea className="min-h-0 flex-1 scrollbar-thin">
            <div className="space-y-3 p-4 pt-0">
              {visible.length === 0 ? (
                <EmptyBank
                  bookmarkedOnly={bookmarkedOnly}
                  onGenerate={() => onTabChange("generate")}
                />
              ) : (
                visible.map((q, i) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    index={i}
                    onToggleBookmark={toggleBookmark}
                    onDelete={remove}
                  />
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </TabsContent>
    </Tabs>
  );
}

function EmptyBank({
  bookmarkedOnly,
  onGenerate,
}: {
  bookmarkedOnly: boolean;
  onGenerate: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        <FileQuestion className="h-7 w-7" />
      </span>
      <div className="space-y-1">
        <p className="font-medium">
          {bookmarkedOnly
            ? "No bookmarked questions yet"
            : "Your question bank is empty"}
        </p>
        <p className="max-w-xs text-sm text-muted-foreground">
          {bookmarkedOnly
            ? "Bookmark questions to revisit them quickly."
            : "Configure and generate questions to populate your bank."}
        </p>
      </div>
      {!bookmarkedOnly && (
        <Button onClick={onGenerate} size="sm">
          <Wand2 /> Generate questions
        </Button>
      )}
    </div>
  );
}
