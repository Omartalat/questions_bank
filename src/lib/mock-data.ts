import type {
  ChatMessage,
  DocFile,
  QuizQuestion,
  SessionSummary,
} from "./types";

export const mockFiles: DocFile[] = [
  {
    id: "f1",
    name: "Cardiovascular Physiology.pdf",
    type: "pdf",
    pages: 48,
    sizeKb: 2410,
    uploadedAt: "2026-06-12T09:24:00Z",
    tags: ["physiology", "exam-1"],
  },
  {
    id: "f2",
    name: "Pharmacology Lecture 7.pptx",
    type: "slides",
    pages: 62,
    sizeKb: 5120,
    uploadedAt: "2026-06-10T14:02:00Z",
    tags: ["pharmacology"],
  },
  {
    id: "f3",
    name: "Renal System Notes.docx",
    type: "doc",
    pages: 14,
    sizeKb: 320,
    uploadedAt: "2026-06-09T18:45:00Z",
    tags: ["physiology", "renal"],
  },
  {
    id: "f4",
    name: "ECG Interpretation Cheatsheet.pdf",
    type: "pdf",
    pages: 6,
    sizeKb: 880,
    uploadedAt: "2026-06-05T11:10:00Z",
    tags: ["cardiology", "quick-ref"],
  },
  {
    id: "f5",
    name: "Histology Slides — Epithelium.png",
    type: "image",
    pages: 1,
    sizeKb: 1540,
    uploadedAt: "2026-06-01T08:30:00Z",
    tags: ["histology"],
  },
  {
    id: "f6",
    name: "Study Plan — Block 3.note",
    type: "note",
    pages: 2,
    sizeKb: 24,
    uploadedAt: "2026-05-28T16:20:00Z",
    tags: ["planning"],
  },
];

export const mockSessions: SessionSummary[] = [
  {
    id: "s1",
    title: "Cardiovascular Block — Final Review",
    updatedAt: "2026-06-15T20:14:00Z",
    questionCount: 42,
    fileCount: 3,
    status: "in-progress",
  },
  {
    id: "s2",
    title: "Pharmacology Rapid Quiz",
    updatedAt: "2026-06-13T10:05:00Z",
    questionCount: 25,
    fileCount: 1,
    status: "complete",
  },
  {
    id: "s3",
    title: "Renal Physiology Drill",
    updatedAt: "2026-06-11T09:40:00Z",
    questionCount: 18,
    fileCount: 2,
    status: "draft",
  },
  {
    id: "s4",
    title: "ECG Pattern Recognition",
    updatedAt: "2026-06-04T15:55:00Z",
    questionCount: 30,
    fileCount: 1,
    status: "complete",
  },
];

export const mockMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "assistant",
    content:
      "Hi! I'm your study assistant. I've indexed the 3 documents in this session. Ask me to summarize a topic, or tell me what kind of questions you'd like to generate.",
    at: "2026-06-15T19:58:00Z",
  },
  {
    id: "m2",
    role: "user",
    content:
      "Summarize the key regulators of cardiac output from the physiology PDF.",
    at: "2026-06-15T20:01:00Z",
  },
  {
    id: "m3",
    role: "assistant",
    content:
      "Cardiac output (CO = HR × SV) is governed by four levers: preload (Frank–Starling), afterload, contractility (sympathetic/inotropic state), and heart rate (autonomic balance). Want me to turn these into practice questions?",
    at: "2026-06-15T20:01:30Z",
  },
];

export const mockQuestions: QuizQuestion[] = [
  {
    id: "q1",
    type: "mcq",
    prompt:
      "Which of the following will increase stroke volume according to the Frank–Starling mechanism?",
    options: [
      "Decreased venous return",
      "Increased end-diastolic volume",
      "Increased afterload",
      "Decreased contractility",
    ],
    answer: "Increased end-diastolic volume",
    explanation:
      "Greater end-diastolic volume stretches myocardial fibers, increasing the force of contraction and thus stroke volume.",
    difficulty: "medium",
    source: "Cardiovascular Physiology.pdf · p.12",
    bookmarked: true,
  },
  {
    id: "q2",
    type: "true-false",
    prompt:
      "Sympathetic stimulation decreases heart rate by acting on β1 receptors.",
    answer: "False",
    explanation:
      "Sympathetic stimulation increases heart rate via β1 adrenergic receptors at the SA node.",
    difficulty: "easy",
    source: "Cardiovascular Physiology.pdf · p.18",
  },
  {
    id: "q3",
    type: "short-answer",
    prompt:
      "Name the equation relating cardiac output to heart rate and stroke volume.",
    answer: "CO = HR × SV",
    difficulty: "easy",
    source: "Cardiovascular Physiology.pdf · p.9",
  },
  {
    id: "q4",
    type: "fill-blank",
    prompt:
      "The ______ mechanism describes the intrinsic ability of the heart to increase contraction force in response to increased filling.",
    answer: "Frank–Starling",
    difficulty: "medium",
    source: "Cardiovascular Physiology.pdf · p.12",
  },
];
