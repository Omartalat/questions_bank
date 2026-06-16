import * as React from "react";
import {
  Bookmark,
  ChevronDown,
  CircleCheck,
  FileText,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Difficulty, QuestionType, QuizQuestion } from "@/lib/types";
import { cn } from "@/lib/utils";

const typeLabel: Record<QuestionType, string> = {
  mcq: "Multiple choice",
  "true-false": "True / False",
  "short-answer": "Short answer",
  "fill-blank": "Fill in the blank",
};

const difficultyVariant: Record<Difficulty, "success" | "warning" | "destructive"> = {
  easy: "success",
  medium: "warning",
  hard: "destructive",
};

export function QuestionCard({
  question,
  index,
  onToggleBookmark,
  onDelete,
}: {
  question: QuizQuestion;
  index: number;
  onToggleBookmark: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="rounded-xl border bg-card transition-colors hover:border-primary/30">
      <div className="flex items-start gap-3 p-4">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline">{typeLabel[question.type]}</Badge>
            <Badge variant={difficultyVariant[question.difficulty]}>
              {question.difficulty}
            </Badge>
          </div>
          <p className="text-sm font-medium leading-relaxed">
            {question.prompt}
          </p>

          {question.options && (
            <ul className="space-y-1 pt-1">
              {question.options.map((opt) => {
                const correct = opt === question.answer;
                return (
                  <li
                    key={opt}
                    className={cn(
                      "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm",
                      open && correct
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-transparent bg-muted/50"
                    )}
                  >
                    {open && correct ? (
                      <CircleCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <span className="h-4 w-4 shrink-0 rounded-full border" />
                    )}
                    <span>{opt}</span>
                  </li>
                );
              })}
            </ul>
          )}

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform",
                open && "rotate-180"
              )}
            />
            {open ? "Hide answer" : "Show answer"}
          </button>

          {open && (
            <div className="animate-fade-in space-y-2 rounded-lg bg-muted/60 p-3 text-sm">
              {!question.options && (
                <p>
                  <span className="font-semibold">Answer: </span>
                  {question.answer}
                </p>
              )}
              {question.explanation && (
                <p className="text-muted-foreground">
                  {question.explanation}
                </p>
              )}
              {question.source && (
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <FileText className="h-3 w-3" /> {question.source}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onToggleBookmark(question.id)}
            aria-label="Bookmark"
          >
            <Bookmark
              className={cn(
                "h-4 w-4",
                question.bookmarked && "fill-primary text-primary"
              )}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(question.id)}
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
