export type FileType = "pdf" | "doc" | "slides" | "note" | "image";

export interface DocFile {
  id: string;
  name: string;
  type: FileType;
  pages: number;
  sizeKb: number;
  uploadedAt: string;
  tags: string[];
}

export interface SessionSummary {
  id: string;
  title: string;
  updatedAt: string;
  questionCount: number;
  fileCount: number;
  status: "draft" | "complete" | "in-progress";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  at: string;
}

export type QuestionType =
  | "mcq"
  | "true-false"
  | "short-answer"
  | "fill-blank";

export type Difficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[];
  answer: string;
  explanation?: string;
  difficulty: Difficulty;
  source?: string;
  bookmarked?: boolean;
}
