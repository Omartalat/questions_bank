import * as React from "react";
import { Bot, CornerDownLeft, Send, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockMessages } from "@/lib/mock-data";
import type { ChatMessage } from "@/lib/types";
import { relativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const suggestions = [
  "Summarize the selected documents",
  "Explain Frank–Starling simply",
  "Make 5 hard MCQs on cardiac output",
];

export function ChatPanel({
  composerRef,
}: {
  composerRef?: React.RefObject<HTMLTextAreaElement>;
}) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(mockMessages);
  const [draft, setDraft] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    const content = text.trim();
    if (!content) return;
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      at: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setThinking(true);
    setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Here's a grounded answer based on your selected documents. I can also turn this into quiz questions — just say the word and tell me how many and what type.",
        at: new Date().toISOString(),
      };
      setMessages((m) => [...m, reply]);
      setThinking(false);
    }, 900);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(draft);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b px-3 py-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="flex-1">
          <h2 className="text-sm font-semibold">AI Assistant</h2>
          <p className="text-xs text-muted-foreground">
            Grounded in your selected documents
          </p>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1 scrollbar-thin">
        <div className="space-y-4 p-3">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {thinking && <ThinkingBubble />}
          <div ref={endRef} />
        </div>
      </ScrollArea>

      <div className="space-y-2 border-t p-3">
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative">
          <Textarea
            ref={composerRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask about your documents…"
            className="max-h-32 min-h-[44px] resize-none pr-12"
            rows={1}
          />
          <Button
            size="icon"
            className="absolute bottom-1.5 right-1.5 h-8 w-8"
            disabled={!draft.trim() || thinking}
            onClick={() => send(draft)}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
          <CornerDownLeft className="h-3 w-3" /> to send ·{" "}
          <kbd className="rounded border px-1">Shift</kbd>+
          <kbd className="rounded border px-1">↵</kbd> for newline
        </p>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex gap-2.5", isUser && "flex-row-reverse")}>
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary text-primary-foreground"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </span>
      <div className={cn("max-w-[85%] space-y-1", isUser && "items-end")}>
        <div
          className={cn(
            "rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm bg-muted"
          )}
        >
          {message.content}
        </div>
        <p
          className={cn(
            "px-1 text-[10px] text-muted-foreground",
            isUser && "text-right"
          )}
        >
          {relativeTime(message.at)}
        </p>
      </div>
    </div>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex gap-2.5">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Bot className="h-4 w-4" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
