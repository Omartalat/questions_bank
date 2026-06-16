import {
  FileText,
  FileType2,
  Image as ImageIcon,
  Presentation,
  StickyNote,
  type LucideIcon,
} from "lucide-react";
import type { FileType } from "./types";

export function relativeTime(iso: string) {
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function formatKb(kb: number) {
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

const iconByType: Record<FileType, LucideIcon> = {
  pdf: FileText,
  doc: FileType2,
  slides: Presentation,
  note: StickyNote,
  image: ImageIcon,
};

export function fileIcon(type: FileType): LucideIcon {
  return iconByType[type];
}

const colorByType: Record<FileType, string> = {
  pdf: "text-rose-500 bg-rose-500/10",
  doc: "text-blue-500 bg-blue-500/10",
  slides: "text-amber-500 bg-amber-500/10",
  note: "text-violet-500 bg-violet-500/10",
  image: "text-emerald-500 bg-emerald-500/10",
};

export function fileColor(type: FileType): string {
  return colorByType[type];
}

const extensionMap: Record<string, FileType> = {
  pdf: "pdf",
  doc: "doc",
  docx: "doc",
  txt: "doc",
  rtf: "doc",
  ppt: "slides",
  pptx: "slides",
  key: "slides",
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  svg: "image",
  md: "note",
  note: "note",
};

/** Infer a document type from a file name's extension. */
export function fileTypeFromName(name: string): FileType {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return extensionMap[ext] ?? "doc";
}
