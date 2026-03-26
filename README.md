# Talky Heads SDK Integration Explorer

A polished, single-page developer documentation and integration playground for `talky-heads-sdk`.

The app helps developers:

- choose one integration target at a time
- inspect a realistic file tree for that stack
- click into implementation files
- review concise production-style code changes
- preview a premium avatar/chat integration experience

## Stack

- `Next.js`
- `React`
- `TypeScript`
- `Tailwind CSS`
- `lucide-react`

## Supported Integration Targets

The explorer ships with seed data for 10 integration paths:

- React
- TypeScript
- Next.js
- JavaScript
- Python
- PHP
- Vue
- Angular
- Mobile Application
- HTML

Only one framework is active at a time, and switching frameworks updates:

- file tree
- selected file content
- setup instructions
- preview panel

## Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Production Checks

```bash
npm run lint
npm run build
```

## Project Structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    code-display-panel.tsx
    file-tree-panel.tsx
    framework-selector.tsx
    integration-workbench.tsx
    preview-panel.tsx
  data/
    integrations.ts
  lib/
    file-tree.ts
```

## Architecture Notes

- All framework examples live in `src/data/integrations.ts`.
- The UI is data-driven rather than framework-page-specific.
- The file tree is generated dynamically from each target's file paths.
- Highlighted code changes are derived from important integration terms in each file definition.
- The preview panel is simulated but intentionally styled to feel product-ready.

## Product Intent

This project is designed to feel closer to a premium component explorer than a static docs page. The layout keeps the file explorer, code walkthrough, and preview visible together so developers can understand both implementation and outcome quickly.
