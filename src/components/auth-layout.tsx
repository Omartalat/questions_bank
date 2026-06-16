import { Sparkles } from "lucide-react";
import { Logo } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";

const highlights = [
  "Turn lecture PDFs and slides into exam-ready questions in seconds.",
  "Chat with your documents to clarify any concept as you study.",
  "Auto-saving drafts so you never lose a generated question bank.",
];

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand / marketing panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <Logo className="relative [&_div]:bg-white/15 [&_span]:text-primary-foreground" />
        <div className="relative space-y-6">
          <h2 className="max-w-sm text-3xl font-bold leading-tight">
            Study smarter with AI-generated question banks.
          </h2>
          <ul className="space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm/relaxed">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
                <span className="opacity-90">{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs opacity-70">
          © {new Date().getFullYear()} QuestionsBank. Built for learners.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col">
        <header className="flex items-center justify-between p-4 lg:justify-end">
          <Logo className="lg:hidden" />
          <ThemeToggle />
        </header>
        <main className="flex flex-1 items-center justify-center px-4 pb-16">
          <div className="w-full max-w-sm animate-fade-in">
            <div className="mb-8 space-y-2 text-center">
              <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
