import * as React from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { fileColor, fileIcon, formatKb, relativeTime } from "@/lib/format";
import type { DocFile, FileType } from "@/lib/types";
import { cn } from "@/lib/utils";

const typeLabels: Record<FileType, string> = {
  pdf: "PDF",
  doc: "Document",
  slides: "Slides",
  note: "Note",
  image: "Image",
};

export function FileSidebar({
  files,
  selected,
  onToggle,
  collapsed,
  onCollapse,
  searchRef,
}: {
  files: DocFile[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  collapsed: boolean;
  onCollapse: () => void;
  searchRef: React.RefObject<HTMLInputElement>;
}) {
  const [query, setQuery] = React.useState("");
  const [activeTypes, setActiveTypes] = React.useState<Set<FileType>>(
    new Set()
  );

  const allTypes = Array.from(new Set(files.map((f) => f.type)));

  const filtered = files.filter((f) => {
    const matchesQuery =
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    const matchesType = activeTypes.size === 0 || activeTypes.has(f.type);
    return matchesQuery && matchesType;
  });

  function toggleType(t: FileType) {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
  }

  if (collapsed) {
    return (
      <div className="flex h-full flex-col items-center gap-2 py-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={onCollapse}>
              <ChevronRight />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">Expand documents (⌘B)</TooltipContent>
        </Tooltip>
        <div className="mt-1 flex flex-col items-center gap-2">
          {files.slice(0, 6).map((f) => {
            const Icon = fileIcon(f.type);
            return (
              <Tooltip key={f.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => onToggle(f.id)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
                      selected.has(f.id)
                        ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                        : "hover:bg-muted",
                      fileColor(f.type)
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">{f.name}</TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold">Documents</h2>
          <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
            {selected.size}/{files.length}
          </Badge>
        </div>
        <div className="flex items-center gap-0.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Upload className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Upload</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={onCollapse}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Collapse (⌘B)</TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="flex items-center gap-1.5 px-3 pb-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter documents…"
            className="h-8 pl-8 pr-7 text-sm"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant={activeTypes.size ? "default" : "outline"}
              size="icon"
              className="h-8 w-8 shrink-0"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Filter by type</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {allTypes.map((t) => (
              <DropdownMenuCheckboxItem
                key={t}
                checked={activeTypes.has(t)}
                onCheckedChange={() => toggleType(t)}
                onSelect={(e) => e.preventDefault()}
              >
                {typeLabels[t]}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {activeTypes.size > 0 && (
        <div className="flex flex-wrap gap-1 px-3 pb-2">
          {Array.from(activeTypes).map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="cursor-pointer gap-1"
              onClick={() => toggleType(t)}
            >
              {typeLabels[t]} <X className="h-3 w-3" />
            </Badge>
          ))}
        </div>
      )}

      <ScrollArea className="min-h-0 flex-1 px-2 scrollbar-thin">
        <ul className="space-y-1 pb-2">
          {filtered.length === 0 && (
            <li className="px-2 py-8 text-center text-xs text-muted-foreground">
              No documents found.
            </li>
          )}
          {filtered.map((f) => {
            const Icon = fileIcon(f.type);
            const isSelected = selected.has(f.id);
            return (
              <li key={f.id}>
                <button
                  onClick={() => onToggle(f.id)}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors",
                    isSelected ? "bg-accent" : "hover:bg-muted"
                  )}
                >
                  <Checkbox
                    checked={isSelected}
                    className="pointer-events-none"
                    tabIndex={-1}
                  />
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                      fileColor(f.type)
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {f.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {f.pages ? `${f.pages}p · ` : ""}
                      {formatKb(f.sizeKb)} · {relativeTime(f.uploadedAt)}
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </ScrollArea>

      <div className="border-t px-3 py-2 text-xs text-muted-foreground">
        {selected.size > 0
          ? `${selected.size} document${selected.size > 1 ? "s" : ""} in context`
          : "Select documents to ground your quiz"}
      </div>
    </div>
  );
}
