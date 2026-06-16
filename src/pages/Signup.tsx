import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Loader2, UserPlus } from "lucide-react";
import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/auth";
import { cn } from "@/lib/utils";

function strengthOf(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0..4
}

const strengthLabel = ["Too short", "Weak", "Fair", "Good", "Strong"];

export function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [agree, setAgree] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const score = strengthOf(password);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      signup(name || "New Student", email || "student@example.com", password);
      navigate("/");
    }, 700);
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start generating question banks from your study material."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {password.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      i < score
                        ? score <= 1
                          ? "bg-destructive"
                          : score <= 2
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        : "bg-muted"
                    )}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {strengthLabel[score]}
              </p>
            </div>
          )}
        </div>

        <label className="flex items-start gap-2.5 text-sm text-muted-foreground">
          <Checkbox
            checked={agree}
            onCheckedChange={(v) => setAgree(v === true)}
            className="mt-0.5"
          />
          <span>
            I agree to the{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              Privacy Policy
            </a>
            .
          </span>
        </label>

        <Button
          type="submit"
          className="w-full"
          disabled={loading || !agree}
        >
          {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
          Create account
        </Button>
      </form>

      <ul className="mt-6 space-y-2 rounded-lg bg-muted/60 p-4 text-xs text-muted-foreground">
        {[
          "Free to start — no credit card required",
          "Your documents stay private to your account",
        ].map((p) => (
          <li key={p} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-emerald-500" /> {p}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
