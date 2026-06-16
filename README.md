# Questions Bank

A responsive frontend for an AI quiz‑generation web application. Upload your
study material, chat with your documents, and generate exam‑ready question
banks — all in a notebook‑style workspace.

Built with **React + TypeScript**, **Vite**, **Tailwind CSS**, **shadcn/ui**
components, and **Lucide** icons.

## Features

- **Authentication** — clean, responsive login and signup pages with password
  visibility toggle, password‑strength meter, and a marketing side panel.
- **Homepage** — recent sessions and uploaded files at a glance, quick stats,
  global search, and a prominent **New session** button.
- **Notebook workspace**
  - **Top navigation bar** that indicates the current visual view
    (Documents · Chat · Generate · Question Bank) with an editable session
    title and a live draft‑save indicator.
  - **Smart keyboard shortcuts** for navigation (`⌘1`–`⌘4`), toggling the
    sidebar (`⌘B`), focusing search (`⌘K`) and chat (`⌘/`), saving (`⌘S`), and
    a help dialog (`?`). Bare‑key shortcuts are suppressed while typing.
  - **Left column** — a vertical split with a **collapsible document sidebar**
    (search + type filtering) on top and the **AI chat** below, separated by a
    draggable resizer.
  - **Right column** — dedicated to **quiz generation** (type, count,
    difficulty, custom instructions), the **question bank** (with bookmarking,
    answer reveal, and source attribution), and **automatic draft saving**.
- **Responsive** — on small screens the workspace collapses to a single active
  view with a bottom tab bar; the homepage and auth pages reflow gracefully.
- **Dark mode** — system‑aware theme with a manual toggle.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
```

The app runs entirely on the client with mock data and `localStorage`
persistence (auth session, theme, and per‑session quiz drafts), so no backend
is required to explore the UI.

## Project structure

```
src/
  components/
    ui/                 shadcn/ui primitives (button, card, dialog, …)
    workspace/          workspace panels (top nav, sidebar, chat, quiz)
    auth-layout.tsx     shared auth page shell
    brand.tsx, theme-toggle.tsx, user-menu.tsx, shortcuts-dialog.tsx
  context/              auth + theme providers
  hooks/                keyboard shortcuts, autosave draft, media query
  lib/                  types, mock data, formatting helpers, cn()
  pages/                Login, Signup, Home, Workspace
```

## Keyboard shortcuts

| Action                   | Shortcut |
| ------------------------ | -------- |
| Go to Documents          | `⌘1`     |
| Go to Chat               | `⌘2`     |
| Go to Generate           | `⌘3`     |
| Go to Question Bank      | `⌘4`     |
| Toggle documents sidebar | `⌘B`     |
| Search / filter docs     | `⌘K`     |
| Focus chat composer      | `⌘/`     |
| Save draft now           | `⌘S`     |
| Show shortcuts           | `?`      |

> On Windows/Linux, `⌘` maps to `Ctrl`.
