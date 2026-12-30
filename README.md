# Memento

Personal note-taking and knowledge organization web application built with Next.js, React, and TypeScript.

## Features

- **Note management:** Create, edit, filter, favorite, and delete notes, with draft handling and automatic persistence on blur.
- **Categories & organization:** Organize notes into categories (`development`, `ideas`, `learning`, `personal`, `reference`, `research`, `uncategorized`, `work`) and manage them through a dedicated categories manager.
- **Command Palette (`Ctrl/Cmd + K`):** Quick keyboard-driven search across actions (`New note`, `View favorites`, `Categories Manager`) and notes by title or content.
- **AI assistance & version history:** Workflows for improving notes with AI and inspecting note versions.
- **Error handling:** Toast-based feedback for save/load/action errors and route-level error boundaries (`error.tsx`).

## Project Structure (Reference)

- `src/app/components/CommandPalette.tsx`
- `src/app/components/ErrorBoundary.tsx`
- `src/app/hooks/useCommandPalette.ts`
- `src/app/providers/NotesContext.tsx`
- `src/app/providers/ToastContext.tsx`
- `src/app/error.tsx`
- `src/app/layout.tsx`

## Getting Started

1. Install dependencies: `npm install`
2. Configure environment variables (database, auth, and AI keys required by your setup).
3. Run the development server: `npm run dev` and open `http://localhost:3000`.

## Pending Work

- Decouple category error notifications into a shared `ToastContext` or `NotificationsContext`.
- Scope `Retry` callbacks per operation (`loadNotes`, `handleConfirmImproveWithAi`, `handleOpenVersions`, `confirmDeleteNote`, and category mutations).
- Audit secondary modals for any remaining untranslated strings.

<img width="1288" height="890" alt="memento" src="https://github.com/user-attachments/assets/7c190eeb-4503-4dae-8bc1-1391e16351f9" />
