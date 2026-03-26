export type PreviewMessage = {
  role: "user" | "assistant";
  text: string;
};

export type FileNote = {
  term: string;
  label: string;
};

export type IntegrationFile = {
  path: string;
  title: string;
  description: string;
  language: string;
  content: string;
  focusTerms: string[];
  notes?: FileNote[];
};

export type IntegrationTarget = {
  id: string;
  label: string;
  runtime: string;
  summary: string;
  accent: string;
  accentSoft: string;
  previewGlow: string;
  installCommand: string;
  importSnippet: string;
  initSnippet: string;
  placement: string;
  steps: string[];
  defaultFilePath: string;
  files: IntegrationFile[];
  preview: {
    title: string;
    subtitle: string;
    surfaceLabel: string;
    widgetLabel: string;
    status: string;
    cta: string;
    messages: PreviewMessage[];
  };
};

export const integrations: IntegrationTarget[] = [
  {
    id: "react",
    label: "React",
    runtime: "Vite + React",
    summary: "Drop a support-side talking head into a React SPA with a lightweight provider and chat dock.",
    accent: "#2563eb",
    accentSoft: "rgba(37, 99, 235, 0.12)",
    previewGlow: "rgba(37, 99, 235, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHead, useTTS } from "talky-heads-sdk";',
    initSnippet: '<TalkingHead ref={headRef} avatarDir="/avatars/Kevin" assetEncryptionKey={key} shape="square" blinkEnabled />',
    placement: "Render the widget inside your persistent support rail or chat launcher region.",
    steps: [
      "Install the SDK and keep your public key in runtime env variables.",
      "Mount the widget once near your root support experience.",
      "Pass avatar, voice, and chat placement props from product config.",
    ],
    defaultFilePath: "src/components/TalkingHeadDock.jsx",
    files: [
      {
        path: "package.json",
        title: "Add the SDK dependency",
        description: "Bring the talking head package into the React app.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"vite"'],
        notes: [
          {
            term: '"talky-heads-sdk"',
            label: "Install the SDK alongside your existing React tooling.",
          },
        ],
        content: String.raw`{
  "name": "talky-support-react",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "src/main.jsx",
        title: "Attach the app shell",
        description: "Keep the talking head dock mounted from the root entry.",
        language: "jsx",
        focusTerms: ["<App />"],
        content: String.raw`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);`,
      },
      {
        path: "src/App.jsx",
        title: "Embed the dock into the shell",
        description: "Add the support assistant to the product page layout.",
        language: "jsx",
        focusTerms: ["<TalkingHeadDock />", "Start a conversation"],
        notes: [
          {
            term: "<TalkingHeadDock />",
            label: "Mount the integration where your support or chat surface lives.",
          },
        ],
        content: String.raw`import { TalkingHeadDock } from "./components/TalkingHeadDock";

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <span className="eyebrow">Customer support workspace</span>
        <h1>Start a conversation with a branded talking guide.</h1>
        <p>
          Keep product answers in context while the avatar stays pinned beside
          the chat thread.
        </p>
      </section>
      <TalkingHeadDock />
    </main>
  );
}`,
      },
      {
        path: "vite.config.js",
        title: "Configure Vite for the SDK",
        description: "Enable React JSX transform and mark SDK as non-optimizable.",
        language: "js",
        focusTerms: ["@vitejs/plugin-react", "optimizeDeps"],
        notes: [
          {
            term: "optimizeDeps",
            label: "Exclude talky-heads-sdk from pre-bundling so Vite resolves its ESM correctly.",
          },
        ],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: ".env.example",
        title: "Environment variables",
        description: "Copy to .env.local and fill in your credentials.",
        language: "bash",
        focusTerms: ["VITE_AVATAR_ENCRYPTION_KEY", "VITE_TALKING_HEAD_PROXY_URL"],
        content: String.raw`# Passphrase to decrypt .encrypt avatar asset files
VITE_AVATAR_ENCRYPTION_KEY=your_avatar_decryption_key_here

# URL of your Talky Heads TTS backend
VITE_TALKING_HEAD_PROXY_URL=https://your-talky-heads-backend.example.com

# API key forwarded to the TTS backend
VITE_TALKING_HEAD_API_KEY=your_api_key_here`,
      },
      {
        path: "src/components/TalkingHeadDock.jsx",
        title: "Mount the SDK component",
        description: "Configure avatar identity, voice, and starter prompts.",
        language: "jsx",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir="/avatars/Kevin"',
          'assetEncryptionKey={ENCRYPTION_KEY}',
          'headRef.current?.speak',
        ],
        notes: [
          {
            term: 'avatarDir="/avatars/Kevin"',
            label: "Points to the avatar asset folder served from your public directory.",
          },
          {
            term: 'assetEncryptionKey={ENCRYPTION_KEY}',
            label: "Decrypts the .encrypt avatar files. Each client receives their own unique key.",
          },
        ],
        content: String.raw`import { useRef, useState } from "react";
import { TalkingHead, useTTS } from "talky-heads-sdk";

const ttsConfig = {
  mode: "proxy",
  proxyUrl: import.meta.env.VITE_TALKING_HEAD_PROXY_URL,
  apiKey: import.meta.env.VITE_TALKING_HEAD_API_KEY,
};

const AVATAR_DIR = "/avatars/Kevin";
const ENCRYPTION_KEY = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY;

export function TalkingHeadDock() {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS(ttsConfig);
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return (
    <aside className="support-dock">
      <header>
        <span className="status-dot" />
        Live avatar
      </header>
      <TalkingHead
        ref={headRef}
        avatarDir={AVATAR_DIR}
        assetEncryptionKey={ENCRYPTION_KEY || undefined}
        shape="square"
        blinkEnabled
        style={{ width: 280, height: 280 }}
      />
      <button
        onClick={() => handleSpeak("Hi, I am your support assistant. How can I help?")}
        disabled={loading || speaking}
      >
        {loading || speaking ? "Speaking…" : "Speak"}
      </button>
    </aside>
  );
}`,
      },
    ],
    preview: {
      title: "React support rail",
      subtitle: "Persistent help dock mounted inside a single-page application.",
      surfaceLabel: "Product page",
      widgetLabel: "Support dock",
      status: "Avatar live in dock",
      cta: "Launch onboarding prompt",
      messages: [
        { role: "assistant", text: "Hi, I'm Amy. Need help wiring the widget into your app?" },
        { role: "user", text: "Show me where to mount the component in React." },
        { role: "assistant", text: "Keep it inside your main shell so the conversation follows route changes." },
      ],
    },
  },
  {
    id: "typescript",
    label: "TypeScript",
    runtime: "Typed browser app",
    summary: "Integrate the SDK from a typed front-end shell with a small setup module and explicit config.",
    accent: "#0f766e",
    accentSoft: "rgba(15, 118, 110, 0.12)",
    previewGlow: "rgba(15, 118, 110, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHeadWithTTS } from "talky-heads-sdk";',
    initSnippet: 'root.render(React.createElement(TalkingHeadWithTTS, { avatarDir: "/avatars/Kevin", ttsConfig }));',
    placement: "Initialize in the shared support bootstrap and mount into a typed DOM host.",
    steps: [
      "Keep SDK config in a typed integration module.",
      "Initialize once after the support panel host renders.",
      "Pass DOM selectors instead of scattering imperative setup across files.",
    ],
    defaultFilePath: "src/integrations/talkyHead.ts",
    files: [
      {
        path: "package.json",
        title: "Install the dependency",
        description: "Keep the SDK with your TypeScript build pipeline.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"typescript"'],
        content: String.raw`{
  "name": "talky-browser-ts",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "vite.config.ts",
        title: "Configure Vite for React + SDK",
        description: "Enable React JSX transform and exclude the SDK from pre-bundling.",
        language: "ts",
        focusTerms: ["@vitejs/plugin-react", "optimizeDeps"],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: ".env.example",
        title: "Environment variables",
        description: "Copy to .env.local and fill in your credentials.",
        language: "bash",
        focusTerms: ["VITE_AVATAR_ENCRYPTION_KEY", "VITE_TALKING_HEAD_PROXY_URL"],
        content: String.raw`# Passphrase to decrypt .encrypt avatar asset files
VITE_AVATAR_ENCRYPTION_KEY=your_avatar_decryption_key_here

# URL of your Talky Heads TTS backend
VITE_TALKING_HEAD_PROXY_URL=https://your-talky-heads-backend.example.com

# API key forwarded to the TTS backend
VITE_TALKING_HEAD_API_KEY=your_api_key_here`,
      },
      {
        path: "src/integrations/talkyHead.ts",
        title: "Centralize SDK bootstrap",
        description: "Type-safe setup for the embedded support assistant.",
        language: "ts",
        focusTerms: [
          'import { TalkingHeadWithTTS } from "talky-heads-sdk";',
          "export function mountTalkyHead",
          'avatarDir: "/avatars/Kevin"',
          'document.getElementById("talky-head-host")',
        ],
        notes: [
          {
            term: 'document.getElementById("talky-head-host")',
            label: "Use a stable DOM mount target so the assistant can be initialized predictably.",
          },
        ],
        content: String.raw`import React from "react";
import { createRoot } from "react-dom/client";
import { TalkingHeadWithTTS } from "talky-heads-sdk";
import type { TTSConfig } from "talky-heads-sdk";

// Vite replaces import.meta.env.VITE_* at build time.
const ttsConfig: TTSConfig = {
  mode: "proxy",
  proxyUrl: import.meta.env.VITE_TALKING_HEAD_PROXY_URL as string,
  apiKey: import.meta.env.VITE_TALKING_HEAD_API_KEY as string,
};

const ENCRYPTION_KEY = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY as string | undefined;

export function mountTalkyHead() {
  const host = document.getElementById("talky-head-host");
  if (!host) return;
  const root = createRoot(host);
  root.render(
    React.createElement(TalkingHeadWithTTS, {
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: ENCRYPTION_KEY || undefined,
      ttsConfig,
      shape: "square" as const,
      style: { width: 300, height: 380 },
    })
  );
}`,
      },
      {
        path: "src/ui/support-panel.ts",
        title: "Create the host shell",
        description: "Reserve a host node for the assistant inside your support panel.",
        language: "ts",
        focusTerms: ['id="talky-head-host"', "Quick start guide"],
        content: String.raw`export function renderSupportPanel(container: HTMLElement) {
  container.innerHTML = \`
    <section class="support-panel">
      <div class="support-copy">
        <span class="eyebrow">Implementation coach</span>
        <h1>Quick start guide</h1>
        <p>Ask the assistant to explain how each file changes.</p>
      </div>
      <div id="talky-head-host"></div>
    </section>
  \`;
}`,
      },
      {
        path: "src/main.ts",
        title: "Wire the panel and integration",
        description: "Render the shell and mount the talking head once.",
        language: "ts",
        focusTerms: ["renderSupportPanel(root);", "mountTalkyHead();"],
        content: String.raw`import { mountTalkyHead } from "./integrations/talkyHead";
import { renderSupportPanel } from "./ui/support-panel";
import "./styles/app.css";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  renderSupportPanel(root);
  mountTalkyHead();
}`,
      },
    ],
    preview: {
      title: "Typed support bootstrap",
      subtitle: "A strongly typed browser integration with a dedicated mount target.",
      surfaceLabel: "Support center",
      widgetLabel: "Typed embed",
      status: "Mounted from setup module",
      cta: "Inspect config",
      messages: [
        { role: "assistant", text: "Nova is ready. I can explain each typed config option." },
        { role: "user", text: "Where should I initialize the SDK in a TypeScript app?" },
        { role: "assistant", text: "Create one setup module and call it after your host element exists." },
      ],
    },
  },
  {
    id: "nextjs",
    label: "Next.js",
    runtime: "App Router",
    summary: "Use a client component in the App Router to place the avatar beside a premium chat experience.",
    accent: "#7c3aed",
    accentSoft: "rgba(124, 58, 237, 0.12)",
    previewGlow: "rgba(124, 58, 237, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHead, useTTS } from "talky-heads-sdk";',
    initSnippet: '<TalkingHead ref={headRef} avatarDir="/avatars/Kevin" assetEncryptionKey={key} shape="square" blinkEnabled />',
    placement: "Render the client-side widget from the marketing, docs, or product support route that needs it.",
    steps: [
      "Keep the page server-rendered and isolate SDK usage inside a client component.",
      "Use a public env variable for the browser-safe key.",
      "Place the widget next to your onboarding or docs content.",
    ],
    defaultFilePath: "src/components/talking-head-widget.tsx",
    files: [
      {
        path: "package.json",
        title: "Install inside the Next.js app",
        description: "Add the SDK to the App Router codebase.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"next"'],
        content: String.raw`{
  "name": "talky-next-docs",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  }
}`,
      },
      {
        path: "next.config.mjs",
        title: "Configure Next.js for the SDK",
        description: "transpilePackages is required — without it the SDK will not compile.",
        language: "js",
        focusTerms: ["transpilePackages", '"talky-heads-sdk"'],
        notes: [
          {
            term: "transpilePackages",
            label: "The SDK ships ESM source. Next.js must transpile it — omitting this breaks the build.",
          },
        ],
        content: String.raw`/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["talky-heads-sdk"],
  images: { unoptimized: true },
};

export default nextConfig;`,
      },
      {
        path: "src/app/api/tts/route.ts",
        title: "TTS proxy API route",
        description: "Forwards synthesis requests to your backend, hiding credentials from the browser.",
        language: "ts",
        focusTerms: ["NEXT_PUBLIC_TALKING_HEAD_PROXY_URL", "X-Api-Key", "fetch(`${BACKEND_URL}/tts`)"],
        notes: [
          {
            term: "fetch(`${BACKEND_URL}/tts`)",
            label: "The SDK useTTS hook calls /api/tts on the same origin. This route proxies it to the real backend.",
          },
        ],
        content: String.raw`import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL =
  process.env.TALKING_HEAD_BACKEND_URL ||
  process.env.NEXT_PUBLIC_TALKING_HEAD_PROXY_URL ||
  "";
const API_KEY = process.env.NEXT_PUBLIC_TALKING_HEAD_API_KEY || "";

export async function POST(req: NextRequest) {
  if (!BACKEND_URL) {
    return NextResponse.json(
      { error: "TALKING_HEAD_BACKEND_URL not configured" },
      { status: 500 }
    );
  }
  const body = await req.text();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(API_KEY && { "X-Api-Key": API_KEY }),
  };
  const res = await fetch(\`\${BACKEND_URL}/tts\`, { method: "POST", headers, body });
  const data = await res.arrayBuffer();
  return new NextResponse(data, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "audio/mpeg" },
  });
}`,
      },
      {
        path: ".env.local.example",
        title: "Environment variables",
        description: "Copy to .env.local and fill in your credentials.",
        language: "bash",
        focusTerms: ["NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY", "NEXT_PUBLIC_TALKING_HEAD_PROXY_URL"],
        content: String.raw`# Passphrase to decrypt .encrypt avatar asset files
NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY=your_avatar_decryption_key_here

# URL of your Talky Heads TTS backend (used server-side by /api/tts)
NEXT_PUBLIC_TALKING_HEAD_PROXY_URL=https://your-talky-heads-backend.example.com

# API key forwarded as X-Api-Key to the TTS backend
NEXT_PUBLIC_TALKING_HEAD_API_KEY=your_api_key_here`,
      },
      {
        path: "src/app/page.tsx",
        title: "Render the docs and widget together",
        description: "Keep the page mostly server-side and compose in the interactive client widget.",
        language: "tsx",
        focusTerms: ["TalkingHeadWidget", "Integration explorer", "<TalkingHeadWidget />"],
        content: String.raw`import { TalkingHeadWidget } from "@/components/talking-head-widget";

export default function HomePage() {
  return (
    <main className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-flex rounded-full bg-violet-50 px-3 py-1 text-sm text-violet-700">
          Integration explorer
        </span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">
          Add a talking guide to your Next.js product docs.
        </h1>
      </section>
      <TalkingHeadWidget />
    </main>
  );
}`,
      },
      {
        path: "src/components/talking-head-widget.tsx",
        title: "Isolate browser-only SDK usage",
        description: "Client component that hosts the integrated assistant.",
        language: "tsx",
        focusTerms: [
          '"use client";',
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir="/avatars/Kevin"',
          'assetEncryptionKey={process.env.NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY}',
          'headRef.current?.speak',
        ],
        notes: [
          {
            term: '"use client";',
            label: "The SDK runs in the browser, so the widget stays in a client boundary.",
          },
          {
            term: 'avatarDir="/avatars/Kevin"',
            label: "Path to the avatar asset folder served from /public/avatars/.",
          },
        ],
        content: String.raw`"use client";

import { useRef, useState } from "react";
import { TalkingHead, useTTS } from "talky-heads-sdk";

// proxyUrl: same-origin /api in browser; falls back to env var during SSR pre-render.
const ttsConfig = {
  mode: "proxy" as const,
  proxyUrl:
    typeof window !== "undefined"
      ? \`\${window.location.origin}/api\`
      : process.env.NEXT_PUBLIC_TALKING_HEAD_PROXY_URL ?? "",
  apiKey: process.env.NEXT_PUBLIC_TALKING_HEAD_API_KEY ?? "",
};

export function TalkingHeadWidget() {
  const headRef = useRef<any>(null);
  const { synthesize, loading } = useTTS(ttsConfig);
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text: string) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return (
    <aside className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-xl">
      <p className="text-sm text-slate-300">Live docs companion</p>
      <div className="mt-4 overflow-hidden rounded-2xl bg-slate-900 p-3">
        <TalkingHead
          ref={headRef}
          avatarDir="/avatars/Kevin"
          assetEncryptionKey={process.env.NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY || undefined}
          shape="square"
          blinkEnabled
          style={{ width: "100%", height: 280 }}
        />
      </div>
      <button
        onClick={() => handleSpeak("Hello! I am Luna, your docs companion.")}
        disabled={loading || speaking}
        className="mt-3 w-full rounded-xl bg-violet-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading || speaking ? "Speaking…" : "Ask me anything"}
      </button>
    </aside>
  );
}`,
      },
      {
        path: "src/app/globals.css",
        title: "Support premium page styling",
        description: "Give the docs page enough polish to frame the embedded avatar.",
        language: "css",
        focusTerms: ["background:", "font-family:"],
        content: String.raw`:root {
  color-scheme: light;
}

body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(circle at top, #f5f3ff, #f8fafc 40%, #ffffff 70%);
  color: #0f172a;
  font-family: Inter, sans-serif;
}`,
      },
    ],
    preview: {
      title: "Next.js docs sidebar",
      subtitle: "Client widget nested inside a server-rendered App Router page.",
      surfaceLabel: "Docs route",
      widgetLabel: "Sidebar assistant",
      status: "Client boundary active",
      cta: "Review page placement",
      messages: [
        { role: "assistant", text: "Luna here. I can explain the client/server split for this widget." },
        { role: "user", text: "Why should the component live in a client file?" },
        { role: "assistant", text: "The SDK needs browser APIs, so it should be isolated from server-rendered code." },
      ],
    },
  },
  {
    id: "javascript",
    label: "JavaScript",
    runtime: "Vanilla JS app",
    summary: "Add the talking head to a plain JavaScript experience with one bootstrap script and a widget host.",
    accent: "#d97706",
    accentSoft: "rgba(217, 119, 6, 0.12)",
    previewGlow: "rgba(217, 119, 6, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHead, useTTS } from "talky-heads-sdk";',
    initSnippet: 'createRoot(host).render(React.createElement(TalkingHeadWidget));',
    placement: "Mount the assistant into a DOM node inside your existing JS-driven support tray.",
    steps: [
      "Create a dedicated mount node for the widget.",
      "Bootstrap the SDK after the page shell loads.",
      "Keep prompts and brand config near the entry file.",
    ],
    defaultFilePath: "src/chat-widget.js",
    files: [
      {
        path: "package.json",
        title: "Bring in the package",
        description: "Install the SDK for a simple JavaScript bundle.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"'],
        content: String.raw`{
  "name": "talky-vanilla-js",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "public/index.html",
        title: "Reserve the widget host",
        description: "Create a clear place for the support assistant to appear.",
        language: "html",
        focusTerms: ['id="talky-widget"', "Customer help desk"],
        content: String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Talky Heads JS Integration</title>
  </head>
  <body>
    <main class="page">
      <section class="hero">
        <span>Customer help desk</span>
        <h1>Embed a talking support guide in a plain JavaScript app.</h1>
      </section>
      <div id="talky-widget"></div>
    </main>
    <script type="module" src="/src/index.js"></script>
  </body>
</html>`,
      },
      {
        path: "vite.config.js",
        title: "Configure Vite",
        description: "Enable React JSX and exclude the SDK from pre-bundling.",
        language: "js",
        focusTerms: ["@vitejs/plugin-react", "optimizeDeps"],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: ".env.example",
        title: "Environment variables",
        description: "Copy to .env.local and fill in your credentials.",
        language: "bash",
        focusTerms: ["VITE_AVATAR_ENCRYPTION_KEY", "VITE_TALKING_HEAD_PROXY_URL"],
        content: String.raw`# Passphrase to decrypt .encrypt avatar asset files
VITE_AVATAR_ENCRYPTION_KEY=your_avatar_decryption_key_here

# URL of your Talky Heads TTS backend
VITE_TALKING_HEAD_PROXY_URL=https://your-talky-heads-backend.example.com

# API key forwarded to the TTS backend
VITE_TALKING_HEAD_API_KEY=your_api_key_here`,
      },
      {
        path: "src/chat-widget.js",
        title: "Initialize the SDK",
        description: "Create the talking head from your JavaScript bootstrap.",
        language: "js",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir: "/avatars/Kevin"',
          'headRef.current?.speak',
          'createRoot(host)',
        ],
        content: String.raw`import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "talky-heads-sdk";

// Vite replaces import.meta.env.VITE_* at build time.
const ttsConfig = {
  mode: "proxy",
  proxyUrl: import.meta.env.VITE_TALKING_HEAD_PROXY_URL,
  apiKey: import.meta.env.VITE_TALKING_HEAD_API_KEY,
};

const ENCRYPTION_KEY = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY;

function TalkingHeadWidget() {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS(ttsConfig);
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", { className: "widget-shell" },
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: ENCRYPTION_KEY || undefined,
      shape: "square",
      blinkEnabled: true,
      style: { width: 280, height: 280 },
    }),
    React.createElement("button", {
      onClick: () => handleSpeak("Hello! I am Kai, your support guide."),
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking…" : "Open assistant")
  );
}

export function mountChatWidget() {
  const host = document.querySelector("#talky-widget");
  if (!host) return;
  const root = createRoot(host);
  root.render(React.createElement(TalkingHeadWidget));
}`,
      },
      {
        path: "src/index.js",
        title: "Boot after the shell loads",
        description: "Ensure the host exists before the widget mounts.",
        language: "js",
        focusTerms: ["mountChatWidget();"],
        content: String.raw`import "./styles.css";
import { mountChatWidget } from "./chat-widget";

window.addEventListener("DOMContentLoaded", () => {
  mountChatWidget();
});`,
      },
    ],
    preview: {
      title: "JavaScript widget host",
      subtitle: "A minimal DOM target upgraded into a branded talking assistant.",
      surfaceLabel: "Marketing page",
      widgetLabel: "Embedded widget",
      status: "Mounted after DOM ready",
      cta: "Open launcher",
      messages: [
        { role: "assistant", text: "Kai is online. I can greet users inside your support widget." },
        { role: "user", text: "Can I add this to a plain JavaScript page?" },
        { role: "assistant", text: "Yes. Create one host div and initialize the SDK after the page loads." },
      ],
    },
  },
  {
    id: "python",
    label: "Python",
    runtime: "Flask",
    summary: "Serve a support page from Flask and inject the SDK from a focused front-end asset.",
    accent: "#059669",
    accentSoft: "rgba(5, 150, 105, 0.12)",
    previewGlow: "rgba(5, 150, 105, 0.24)",
    installCommand: "pip install flask",
    importSnippet: '<script type="module" src="{{ url_for(\'static\', filename=\'widget.js\') }}"></script>',
    initSnippet: 'createRoot(host).render(React.createElement(TalkingHeadWidget, { encKey, proxyUrl }));',
    placement: "Render the DOM host in your Flask template and load the SDK bootstrap from `static/`.",
    steps: [
      "Keep the page route simple and pass the publishable key from config.",
      "Render a host div in the HTML template.",
      "Initialize the browser SDK from `static/widget.js`.",
    ],
    defaultFilePath: "static/widget.js",
    files: [
      {
        path: "backend/app.py",
        title: "Serve the integration page",
        description: "Pass the publishable key and render a support template.",
        language: "py",
        focusTerms: ["render_template", "talky_heads_key=os.environ.get"],
        content: String.raw`import os

import httpx
from flask import Flask, render_template, request, Response

app = Flask(__name__)

TTS_BACKEND_URL = os.environ.get("TALKY_HEADS_BACKEND_URL", "")
TALKY_API_KEY = os.environ.get("TALKY_HEADS_API_KEY", "")


@app.route("/")
def index():
    return render_template(
        "index.html",
        talky_heads_key=TALKY_API_KEY,
        avatar_encryption_key=os.environ.get("AVATAR_ENCRYPTION_KEY", ""),
    )


@app.route("/api/tts", methods=["POST"])
def tts_proxy():
    """Forward TTS synthesis requests to the Talky Heads backend."""
    if not TTS_BACKEND_URL:
        return {"error": "TALKY_HEADS_BACKEND_URL not configured"}, 500
    headers = {"Content-Type": "application/json"}
    if TALKY_API_KEY:
        headers["X-Api-Key"] = TALKY_API_KEY
    resp = httpx.post(
        f"{TTS_BACKEND_URL}/tts",
        content=request.get_data(),
        headers=headers,
        timeout=30,
    )
    return Response(
        resp.content,
        status=resp.status_code,
        content_type=resp.headers.get("content-type", "audio/mpeg"),
    )


if __name__ == "__main__":
    app.run(debug=True)`,
      },
      {
        path: "templates/index.html",
        title: "Create the page shell",
        description: "Render the assistant host inside the Flask template.",
        language: "html",
        focusTerms: ['id="talky-head"', "{{ talky_heads_key }}"],
        content: String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Talky Heads + Flask</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='widget.css') }}" />
  </head>
  <body>
    <section class="shell">
      <div class="copy">
        <span>Flask support portal</span>
        <h1>Pair your docs with a talking assistant.</h1>
      </div>
      <div
        id="talky-head"
        data-api-key="{{ talky_heads_key }}"
        data-encryption-key="{{ avatar_encryption_key }}"
        data-proxy-url="/api/tts"
      ></div>
    </section>
    <script type="module" src="{{ url_for('static', filename='widget.js') }}"></script>
  </body>
</html>`,
      },
      {
        path: "package.json",
        title: "JS-side dependencies for bundling",
        description: "Install React and the SDK so Vite can bundle the browser widget.",
        language: "json",
        focusTerms: ['"react"', '"talky-heads-sdk"', '"vite"'],
        content: String.raw`{
  "name": "talky-flask-widget",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "vite.config.js",
        title: "Vite build config for the browser widget",
        description: "Builds static/widget.js as a self-contained IIFE bundle served by Flask.",
        language: "js",
        focusTerms: ["lib", "formats: [\"iife\"]", "outDir: \"static\""],
        notes: [
          {
            term: 'formats: ["iife"]',
            label: "IIFE format produces a single file Flask can serve directly from static/.",
          },
        ],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/widget.js",
      name: "TalkyWidget",
      formats: ["iife"],
      fileName: () => "widget.js",
    },
    outDir: "static",
    emptyOutDir: false,
  },
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: "static/widget.js",
        title: "Mount from a front-end asset",
        description: "Read the key from the template and initialize the widget.",
        language: "js",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir: "/avatars/Kevin"',
          'host.dataset.encryptionKey',
          'createRoot(host)',
        ],
        content: String.raw`// Source file: src/widget.js  →  run "npm run build" to produce static/widget.js
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "talky-heads-sdk";

function TalkingHeadWidget({ proxyUrl, apiKey, encryptionKey }) {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS({ mode: "proxy", proxyUrl, apiKey });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", null,
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      blinkEnabled: true,
      style: { width: 280, height: 280 },
    }),
    React.createElement("button", {
      onClick: () => handleSpeak("Hello! I am Rio, your guide."),
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking…" : "Ask me anything")
  );
}

const host = document.querySelector("#talky-head");
if (host) {
  const root = createRoot(host);
  root.render(React.createElement(TalkingHeadWidget, {
    proxyUrl: host.dataset.proxyUrl || "/api/tts",
    apiKey: host.dataset.apiKey,
    encryptionKey: host.dataset.encryptionKey,
  }));
}`,
      },
      {
        path: "requirements.txt",
        title: "Keep the backend lean",
        description: "Minimal server dependencies for a Python integration example.",
        language: "txt",
        focusTerms: ["Flask=="],
        content: String.raw`Flask==3.1.0
httpx==0.28.1`,
      },
    ],
    preview: {
      title: "Flask support page",
      subtitle: "Server-rendered template with a front-end SDK bootstrap from static assets.",
      surfaceLabel: "Template view",
      widgetLabel: "CDN-powered assistant",
      status: "Key injected from Flask config",
      cta: "Render template",
      messages: [
        { role: "assistant", text: "Rio is mounted from your Flask page and ready to guide users." },
        { role: "user", text: "How do I pass my public key from Python?" },
        { role: "assistant", text: "Inject it into the template and let the browser bootstrap read it from the host element." },
      ],
    },
  },
  {
    id: "php",
    label: "PHP",
    runtime: "PHP + Blade-style page",
    summary: "Blend a PHP-rendered support page with a modern client-side talking head widget.",
    accent: "#4f46e5",
    accentSoft: "rgba(79, 70, 229, 0.12)",
    previewGlow: "rgba(79, 70, 229, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: '<script type="module" src="/assets/talky-head.js"></script>',
    initSnippet: 'createRoot(host).render(React.createElement(TalkingHeadWidget, { encKey, proxyUrl }));',
    placement: "Output a host element from PHP and let a small module mount the client experience.",
    steps: [
      "Expose the public key through your PHP config layer.",
      "Render a mount node where your support widget should appear.",
      "Bootstrap the SDK from a front-end asset bundle or CDN module.",
    ],
    defaultFilePath: "public/assets/talky-head.js",
    files: [
      {
        path: "public/index.php",
        title: "Render a widget host from PHP",
        description: "Server-render the page and hand the key to the browser.",
        language: "php",
        focusTerms: ['$apiKey = $_ENV["TALKY_HEADS_PUBLIC_KEY"]', 'data-api-key="<?= htmlspecialchars($apiKey) ?>"'],
        content: String.raw`<?php
$apiKey        = $_ENV["TALKY_HEADS_API_KEY"]      ?? "";
$encryptionKey = $_ENV["AVATAR_ENCRYPTION_KEY"]    ?? "";
?>

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Talky Heads PHP Integration</title>
    <link rel="stylesheet" href="/assets/widget.css" />
  </head>
  <body>
    <section class="shell">
      <div class="copy">
        <span>PHP help center</span>
        <h1>Guide visitors with a talking support specialist.</h1>
      </div>
      <div
        id="talky-php"
        data-api-key="<?= htmlspecialchars($apiKey) ?>"
        data-encryption-key="<?= htmlspecialchars($encryptionKey) ?>"
        data-proxy-url="/api/tts"
      ></div>
    </section>
    <script src="/assets/talky-head.js"></script>
  </body>
</html>`,
      },
      {
        path: "public/api/tts.php",
        title: "PHP TTS proxy endpoint",
        description: "Forwards browser synthesis requests to the Talky Heads backend, keeping credentials server-side.",
        language: "php",
        focusTerms: ["TALKY_HEADS_BACKEND_URL", "X-Api-Key", "curl_exec"],
        notes: [
          {
            term: "TALKY_HEADS_BACKEND_URL",
            label: "Set this in your server environment or .env file — never expose it client-side.",
          },
        ],
        content: String.raw`<?php
$backendUrl = $_ENV["TALKY_HEADS_BACKEND_URL"] ?? "";
$apiKey     = $_ENV["TALKY_HEADS_API_KEY"]     ?? "";

if (empty($backendUrl)) {
    http_response_code(500);
    echo json_encode(["error" => "TALKY_HEADS_BACKEND_URL not configured"]);
    exit;
}

$body = file_get_contents("php://input");

$ch = curl_init("$backendUrl/tts");
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $body,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER     => array_filter([
        "Content-Type: application/json",
        $apiKey ? "X-Api-Key: $apiKey" : null,
    ]),
    CURLOPT_TIMEOUT        => 30,
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
curl_close($ch);

http_response_code($httpCode);
header("Content-Type: " . ($contentType ?: "audio/mpeg"));
echo $response;`,
      },
      {
        path: "package.json",
        title: "JS-side dependencies for bundling",
        description: "Install React and the SDK so Vite can bundle the browser widget.",
        language: "json",
        focusTerms: ['"react"', '"talky-heads-sdk"', '"vite"'],
        content: String.raw`{
  "name": "talky-php-widget",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "vite.config.js",
        title: "Vite build config for the browser widget",
        description: "Builds public/assets/talky-head.js as a self-contained IIFE bundle.",
        language: "js",
        focusTerms: ["lib", 'formats: ["iife"]', 'outDir: "public/assets"'],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/talky-head.js",
      name: "TalkyWidget",
      formats: ["iife"],
      fileName: () => "talky-head.js",
    },
    outDir: "public/assets",
    emptyOutDir: false,
  },
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: "public/assets/talky-head.js",
        title: "Bootstrap the widget",
        description: "Read config from the page and mount the assistant.",
        language: "js",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir: "/avatars/Kevin"',
          'host.dataset.encryptionKey',
          'createRoot(host)',
        ],
        content: String.raw`// Source file: src/talky-head.js  →  run "npm run build" to produce public/assets/talky-head.js
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "talky-heads-sdk";

function TalkingHeadWidget({ proxyUrl, apiKey, encryptionKey }) {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS({ mode: "proxy", proxyUrl, apiKey });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", null,
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      blinkEnabled: true,
      style: { width: 280, height: 280 },
    }),
    React.createElement("button", {
      onClick: () => handleSpeak("Hello! I am Mila, your support specialist."),
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking…" : "Ask Mila")
  );
}

const host = document.querySelector("#talky-php");
if (host) {
  const root = createRoot(host);
  root.render(React.createElement(TalkingHeadWidget, {
    proxyUrl: host.dataset.proxyUrl || "/api/tts",
    apiKey: host.dataset.apiKey,
    encryptionKey: host.dataset.encryptionKey,
  }));
}`,
      },
      {
        path: "public/assets/widget.css",
        title: "Frame the experience",
        description: "Create enough polish around the embedded talking assistant.",
        language: "css",
        focusTerms: [".shell", "background:"],
        content: String.raw`body {
  margin: 0;
  font-family: Inter, sans-serif;
  background: linear-gradient(180deg, #eef2ff 0%, #ffffff 40%);
  color: #111827;
}

.shell {
  display: grid;
  gap: 24px;
  min-height: 100vh;
  padding: 48px;
  align-items: start;
}`,
      },
      {
        path: "composer.json",
        title: "Document project metadata",
        description: "Represent the server-side integration package.",
        language: "json",
        focusTerms: ['"name": "talky-heads/php-support-demo"'],
        content: String.raw`{
  "name": "talky-heads/php-support-demo",
  "type": "project",
  "require": {
    "php": "^8.2"
  }
}`,
      },
    ],
    preview: {
      title: "PHP-rendered widget",
      subtitle: "Server-rendered page enhanced by a small browser module.",
      surfaceLabel: "Help center",
      widgetLabel: "PHP embed",
      status: "Hydrated from host data",
      cta: "Reveal assistant",
      messages: [
        { role: "assistant", text: "Mila is ready inside your PHP support page." },
        { role: "user", text: "Can I keep the page server-rendered?" },
        { role: "assistant", text: "Yes. Render the host in PHP and let a small script mount the assistant." },
      ],
    },
  },
  {
    id: "vue",
    label: "Vue",
    runtime: "Vue 3",
    summary: "Drop a polished talking head companion into a Vue 3 app with a dedicated support component.",
    accent: "#10b981",
    accentSoft: "rgba(16, 185, 129, 0.12)",
    previewGlow: "rgba(16, 185, 129, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHead, useTTS } from "talky-heads-sdk";',
    initSnippet: 'root = createRoot(hostRef.value); root.render(React.createElement(TalkingHeadWidget, { ttsConfig }));',
    placement: "Place the component in your docs or onboarding panel and let Vue manage the surrounding UI.",
    steps: [
      "Install the SDK and add a dedicated support component.",
      "Keep widget props in a small local config object.",
      "Use the component from your main page or app shell.",
    ],
    defaultFilePath: "src/components/TalkingHeadSupport.vue",
    files: [
      {
        path: "package.json",
        title: "Install for Vue 3",
        description: "Add the SDK to the Vue application dependencies.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"vue"'],
        content: String.raw`{
  "name": "talky-vue-demo",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0",
    "vue": "^3.5.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "@vitejs/plugin-vue": "^5.2.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "vite.config.js",
        title: "Vite config for Vue + React",
        description: "Both plugins are required — Vue for .vue files, React for the TalkingHead component.",
        language: "js",
        focusTerms: ["@vitejs/plugin-vue", "@vitejs/plugin-react", "optimizeDeps"],
        notes: [
          {
            term: "@vitejs/plugin-react",
            label: "TalkingHead is a React component. React plugin must run alongside Vue plugin.",
          },
        ],
        content: String.raw`import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [vue(), react()],
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: "src/components/TalkingHeadSupport.vue",
        title: "Create a focused support component",
        description: "Wrap the SDK in a reusable Vue component.",
        language: "vue",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir: "/avatars/Kevin"',
          'createRoot(hostRef.value)',
          'onMounted',
        ],
        content: String.raw`<script>
// TalkingHeadWidget is defined at module scope so React treats it as a
// stable component type — avoids remounting on every Vue re-render.
import React, { useRef, useState } from "react";
import { TalkingHead, useTTS } from "talky-heads-sdk";

export function TalkingHeadWidget({ ttsConfig, encryptionKey }) {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS(ttsConfig);
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", null,
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      blinkEnabled: true,
      style: { width: 280, height: 280 },
    }),
    React.createElement("button", {
      onClick: () => handleSpeak("Hello! I am Ivy, your guide."),
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking\u2026" : "Ask Ivy")
  );
}
</script>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { createRoot } from "react-dom/client";
import React from "react";
import { TalkingHeadWidget } from "./TalkingHeadSupport.vue";

const hostRef = ref(null);
let rootInstance = null;

const ttsConfig = {
  mode: "proxy",
  proxyUrl: import.meta.env.VITE_TALKING_HEAD_PROXY_URL,
  apiKey: import.meta.env.VITE_TALKING_HEAD_API_KEY,
};
const encryptionKey = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY;

onMounted(() => {
  if (!hostRef.value) return;
  rootInstance = createRoot(hostRef.value);
  rootInstance.render(
    React.createElement(TalkingHeadWidget, { ttsConfig, encryptionKey })
  );
});

onUnmounted(() => {
  rootInstance?.unmount();
  rootInstance = null;
});
</script>

<template>
  <aside class="support-card">
    <p class="eyebrow">Vue support guide</p>
    <div ref="hostRef" class="avatar-host"></div>
  </aside>
</template>`,
      },
      {
        path: "src/App.vue",
        title: "Compose the page around the assistant",
        description: "Pair the support component with product guidance content.",
        language: "vue",
        focusTerms: ["<TalkingHeadSupport />", "Vue storefront integration"],
        content: String.raw`<script setup>
import TalkingHeadSupport from "./components/TalkingHeadSupport.vue";
</script>

<template>
  <main class="page-shell">
    <section class="copy">
      <span>Vue storefront integration</span>
      <h1>Bring a talking specialist into the support sidebar.</h1>
    </section>
    <TalkingHeadSupport />
  </main>
</template>`,
      },
      {
        path: "src/main.js",
        title: "Mount the Vue app",
        description: "Standard Vue bootstrap with the new integration component.",
        language: "js",
        focusTerms: ["createApp(App).mount(\"#app\")"],
        content: String.raw`import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";

createApp(App).mount("#app");`,
      },
    ],
    preview: {
      title: "Vue onboarding sidebar",
      subtitle: "A component-first integration tucked neatly into a Vue support surface.",
      surfaceLabel: "Onboarding page",
      widgetLabel: "Vue component",
      status: "Mounted through Vue template",
      cta: "Open component",
      messages: [
        { role: "assistant", text: "Ivy is ready to explain your Vue install path." },
        { role: "user", text: "Where should I place the SDK in my Vue app?" },
        { role: "assistant", text: "Wrap it in one support component and reuse that component wherever guidance is needed." },
      ],
    },
  },
  {
    id: "angular",
    label: "Angular",
    runtime: "Angular 18",
    summary: "Use an Angular service to initialize the SDK and keep the component template clean.",
    accent: "#dc2626",
    accentSoft: "rgba(220, 38, 38, 0.12)",
    previewGlow: "rgba(220, 38, 38, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: 'import { TalkingHead } from "talky-heads-sdk";',
    initSnippet: 'this.talkingHeadService.mount("#talky-angular", ttsConfig);',
    placement: "Create a host element in your component template and let a service handle browser setup.",
    steps: [
      "Keep DOM-specific SDK setup in an Angular service.",
      "Call the service from `ngAfterViewInit`.",
      "Use a simple host node in your component HTML.",
    ],
    defaultFilePath: "src/app/talking-head.service.ts",
    files: [
      {
        path: "package.json",
        title: "Add the SDK to Angular",
        description: "Install the browser package alongside Angular.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"@angular/core"'],
        content: String.raw`{
  "name": "talky-angular-demo",
  "private": true,
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build"
  },
  "dependencies": {
    "@angular/core": "^18.0.0",
    "@angular/platform-browser": "^18.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@angular/cli": "^18.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0"
  }
}`,
      },
      {
        path: "tsconfig.app.json",
        title: "TypeScript config — enable JSX for React",
        description: "Angular's tsconfig must allow React.createElement types.",
        language: "json",
        focusTerms: ['"jsx": "react"', '"@types/react"'],
        notes: [
          {
            term: '"jsx": "react"',
            label: "Required so TypeScript accepts React.createElement calls inside Angular services.",
          },
        ],
        content: String.raw`{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "jsx": "react",
    "types": ["@types/react", "@types/react-dom"]
  },
  "files": ["src/main.ts"],
  "include": ["src/**/*.ts"]
}`,
      },
      {
        path: "src/app/talking-head.service.ts",
        title: "Centralize SDK setup in a service",
        description: "Keep the SDK initialization outside the component template.",
        language: "ts",
        focusTerms: [
          'import { TalkingHeadWithTTS } from "talky-heads-sdk";',
          "export class TalkingHeadService",
          'avatarDir: "/avatars/Kevin"',
          "mount(target: string)",
        ],
        notes: [
          {
            term: "TalkingHeadWithTTS",
            label: "All-in-one component: renders the avatar canvas and handles TTS synthesis internally.",
          },
        ],
        content: String.raw`import { Injectable } from "@angular/core";
import React from "react";
import { createRoot } from "react-dom/client";
import { TalkingHeadWithTTS } from "talky-heads-sdk";
import type { TTSConfig } from "talky-heads-sdk";

@Injectable({ providedIn: "root" })
export class TalkingHeadService {
  private root: any = null;

  mount(target: string) {
    const host = document.querySelector(target);
    if (!host) return;

    // Read credentials injected by the Angular environment config.
    const env = (window as any).__TALKY_ENV__ ?? {};
    const ttsConfig: TTSConfig = {
      mode: "proxy",
      proxyUrl: env.proxyUrl ?? "",
      apiKey: env.apiKey ?? "",
    };

    this.root = createRoot(host);
    this.root.render(
      React.createElement(TalkingHeadWithTTS, {
        avatarDir: "/avatars/Kevin",
        assetEncryptionKey: env.encryptionKey || undefined,
        ttsConfig,
        shape: "square" as const,
        style: { width: 300, height: 380 },
      })
    );
  }

  unmount() {
    this.root?.unmount();
    this.root = null;
  }
}`,
      },
      {
        path: "src/app/app.component.ts",
        title: "Mount after the view exists",
        description: "Use Angular lifecycle hooks to initialize once.",
        language: "ts",
        focusTerms: ["implements AfterViewInit", 'this.talkingHeadService.mount("#talky-angular")'],
        content: String.raw`import { AfterViewInit, Component, OnDestroy } from "@angular/core";
import { TalkingHeadService } from "./talking-head.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
})
export class AppComponent implements AfterViewInit, OnDestroy {
  constructor(private readonly talkingHeadService: TalkingHeadService) {}

  ngAfterViewInit(): void {
    this.talkingHeadService.mount("#talky-angular");
  }

  ngOnDestroy(): void {
    this.talkingHeadService.unmount();
  }
}`,
      },
      {
        path: "src/app/app.component.html",
        title: "Create the view host",
        description: "Template structure for the Angular support page.",
        language: "html",
        focusTerms: ['id="talky-angular"', "Angular support workspace"],
        content: String.raw`<main class="page-shell">
  <section class="copy">
    <span>Angular support workspace</span>
    <h1>Deliver implementation help with a talking avatar.</h1>
  </section>
  <div id="talky-angular"></div>
</main>`,
      },
    ],
    preview: {
      title: "Angular guided embed",
      subtitle: "Lifecycle-safe initialization through an Angular service.",
      surfaceLabel: "Workspace route",
      widgetLabel: "Service-mounted assistant",
      status: "Mounted in ngAfterViewInit",
      cta: "Inspect service",
      messages: [
        { role: "assistant", text: "Zoe is ready. I can explain the Angular lifecycle approach." },
        { role: "user", text: "Why use a service for the integration?" },
        { role: "assistant", text: "It keeps DOM setup isolated and makes the component easier to test." },
      ],
    },
  },
  {
    id: "mobile",
    label: "Mobile Application",
    runtime: "React Native + Expo",
    summary: "Demonstrate the talking head inside a mobile support sheet with React Native and Expo.",
    accent: "#db2777",
    accentSoft: "rgba(219, 39, 119, 0.12)",
    previewGlow: "rgba(219, 39, 119, 0.24)",
    installCommand: "npx expo install react-native-webview",
    importSnippet: 'import { WebView } from "react-native-webview";',
    initSnippet: '<WebView source={{ uri: AVATAR_PAGE_URL }} javaScriptEnabled mediaPlaybackRequiresUserAction={false} />',
    placement: "Mount the assistant inside a support bottom sheet or help center screen.",
    steps: [
      "Use the mobile SDK surface in a dedicated React Native component.",
      "Keep the sheet or support screen responsible for presentation only.",
      "Pass Expo public env values through your app config.",
    ],
    defaultFilePath: "src/components/TalkyAssistant.tsx",
    files: [
      {
        path: "package.json",
        title: "Prepare the mobile dependencies",
        description: "Install the SDK and the mobile runtime support package.",
        language: "json",
        focusTerms: ['"talky-heads-sdk"', '"react-native-webview"'],
        content: String.raw`{
  "name": "talky-mobile-demo",
  "private": true,
  "main": "expo-router/entry",
  "dependencies": {
    "expo": "^53.0.0",
    "react": "^19.0.0",
    "react-native": "0.78.0",
    "react-native-webview": "^13.12.0"
  }
}`,
      },
      {
        path: "src/components/TalkyAssistant.tsx",
        title: "Wrap the mobile SDK",
        description: "Keep the mobile assistant in a reusable component.",
        language: "tsx",
        focusTerms: [
          'import { WebView } from "react-native-webview";',
          'source={{ html: AVATAR_HTML }}',
          'javaScriptEnabled',
          'mediaPlaybackRequiresUserAction={false}',
        ],
        content: String.raw`import { WebView } from "react-native-webview";
import { View, Text, StyleSheet } from "react-native";

// The TalkingHead SDK is web-based. Host avatarPage.html on your web server
// and point EXPO_PUBLIC_AVATAR_PAGE_URL at it. Credentials are injected at
// runtime so they never appear in source code.
const AVATAR_PAGE_URL = process.env.EXPO_PUBLIC_AVATAR_PAGE_URL ?? "";

// Build injected script with concatenation — avoids nested template literals.
const injectedCredentials =
  "window.__AVATAR_CONFIG__ = " +
  JSON.stringify({
    encryptionKey: process.env.EXPO_PUBLIC_AVATAR_ENCRYPTION_KEY ?? "",
    proxyUrl: process.env.EXPO_PUBLIC_TALKING_HEAD_PROXY_URL ?? "",
    apiKey: process.env.EXPO_PUBLIC_TALKING_HEAD_API_KEY ?? "",
  }) +
  "; true;";

export function TalkyAssistant() {
  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>Mobile support sheet</Text>
      <WebView
        source={{ uri: AVATAR_PAGE_URL }}
        style={{ width: 280, height: 320 }}
        javaScriptEnabled
        mediaPlaybackRequiresUserAction={false}
        injectedJavaScriptBeforeContentLoaded={injectedCredentials}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  eyebrow: { fontSize: 13, color: "#be185d" },
});`,
      },
      {
        path: "web/avatarPage.html",
        title: "Hosted web page for the WebView",
        description: "Self-contained page that mounts TalkingHead and reads credentials from window.__AVATAR_CONFIG__.",
        language: "html",
        focusTerms: ["window.__AVATAR_CONFIG__", "TalkingHeadWithTTS", "createRoot"],
        notes: [
          {
            term: "window.__AVATAR_CONFIG__",
            label: "Set by injectedJavaScriptBeforeContentLoaded in TalkyAssistant.tsx before the page script runs.",
          },
        ],
        content: String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Talky Heads Avatar</title>
    <style>
      body { margin: 0; background: #000; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
      #root { width: 300px; height: 380px; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <!-- Served from your web server alongside the avatar assets. -->
    <!-- Build with: cd web && npm run build, then deploy dist/ -->
    <script type="module" src="./main.js"></script>
  </body>
</html>`,
      },
      {
        path: "web/main.js",
        title: "Web page entry — mounts TalkingHeadWithTTS",
        description: "Reads credentials injected by the WebView and renders the avatar.",
        language: "js",
        focusTerms: ["window.__AVATAR_CONFIG__", "TalkingHeadWithTTS", "createRoot"],
        content: String.raw`import React from "react";
import { createRoot } from "react-dom/client";
import { TalkingHeadWithTTS } from "talky-heads-sdk";

const cfg = window.__AVATAR_CONFIG__ ?? {};

const ttsConfig = {
  mode: "proxy",
  proxyUrl: cfg.proxyUrl ?? "",
  apiKey: cfg.apiKey ?? "",
};

const root = createRoot(document.getElementById("root"));
root.render(
  React.createElement(TalkingHeadWithTTS, {
    avatarDir: "/avatars/Kevin",
    assetEncryptionKey: cfg.encryptionKey || undefined,
    ttsConfig,
    shape: "square",
    style: { width: "100%", height: "100%" },
  })
);`,
      },
      {
        path: "App.tsx",
        title: "Place the assistant in a support screen",
        description: "Use the talking head in the screen layout or bottom sheet.",
        language: "tsx",
        focusTerms: ["<TalkyAssistant />", "In-app help"],
        content: String.raw`import { SafeAreaView, Text, View } from "react-native";
import { TalkyAssistant } from "./src/components/TalkyAssistant";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff7fb" }}>
      <View style={{ padding: 24, gap: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: "700" }}>In-app help</Text>
        <TalkyAssistant />
      </View>
    </SafeAreaView>
  );
}`,
      },
      {
        path: "app.json",
        title: "Document public env usage",
        description: "Keep the Expo app metadata and public env strategy together.",
        language: "json",
        focusTerms: ['"name": "Talky Heads Mobile Demo"'],
        content: String.raw`{
  "expo": {
    "name": "Talky Heads Mobile Demo",
    "slug": "talky-heads-mobile-demo",
    "scheme": "talkyheads"
  }
}`,
      },
    ],
    preview: {
      title: "Mobile support sheet",
      subtitle: "Compact talking head experience designed for an in-app help surface.",
      surfaceLabel: "Help screen",
      widgetLabel: "Expo assistant",
      status: "Compact mobile mode",
      cta: "Open support sheet",
      messages: [
        { role: "assistant", text: "Lex can guide users from inside your mobile app." },
        { role: "user", text: "What is the best placement on mobile?" },
        { role: "assistant", text: "A help screen or bottom sheet keeps the assistant easy to reach without blocking the main task." },
      ],
    },
  },
  {
    id: "html",
    label: "HTML",
    runtime: "Static site",
    summary: "Show the simplest possible integration path for a static website with HTML, CSS, and one module.",
    accent: "#0891b2",
    accentSoft: "rgba(8, 145, 178, 0.12)",
    previewGlow: "rgba(8, 145, 178, 0.24)",
    installCommand: "npm install talky-heads-sdk",
    importSnippet: '<script type="module" src="./scripts/talky-heads.js"></script>',
    initSnippet: 'createRoot(host).render(React.createElement(TalkingHeadWidget, { encKey, proxyUrl }));',
    placement: "Add one mount div to the page and bootstrap the assistant from a module script.",
    steps: [
      "Create a host element in your HTML.",
      "Load a small ES module for SDK setup.",
      "Style the widget container so it feels native to the page.",
    ],
    defaultFilePath: "scripts/talky-heads.js",
    files: [
      {
        path: "index.html",
        title: "Create the host markup",
        description: "Static HTML page with a dedicated assistant region.",
        language: "html",
        focusTerms: ['id="talky-static"', 'data-api-key="demo-public-key"'],
        content: String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Talky Heads Static Integration</title>
    <link rel="stylesheet" href="./styles/site.css" />
  </head>
  <body>
    <main class="shell">
      <section class="copy">
        <span>Static site integration</span>
        <h1>Add a talking guide to any help page.</h1>
      </section>
      <div
        id="talky-static"
        data-api-key="your-api-key"
        data-encryption-key="your-avatar-encryption-key"
        data-proxy-url="/api/tts"
      ></div>
    </main>
    <!-- After "npm run build" reference dist/talky-heads.js -->
    <script src="./dist/talky-heads.js"></script>
  </body>
</html>`,
      },
      {
        path: "package.json",
        title: "JS dependencies for bundling",
        description: "Install React and the SDK so Vite can produce a self-contained browser bundle.",
        language: "json",
        focusTerms: ['"react"', '"talky-heads-sdk"', '"vite"'],
        content: String.raw`{
  "name": "talky-static-html",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "talky-heads-sdk": "^1.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}`,
      },
      {
        path: "vite.config.js",
        title: "Vite build config",
        description: "Builds scripts/talky-heads.js as an IIFE usable by a plain <script> tag.",
        language: "js",
        focusTerms: ['formats: ["iife"]', "outDir", "optimizeDeps"],
        notes: [
          {
            term: 'formats: ["iife"]',
            label: "IIFE format produces a single file with no import() — safe for a plain <script> tag.",
          },
        ],
        content: String.raw`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "scripts/talky-heads.js",
      name: "TalkyWidget",
      formats: ["iife"],
      fileName: () => "talky-heads.js",
    },
    outDir: "dist",
  },
  optimizeDeps: {
    exclude: ["talky-heads-sdk"],
  },
});`,
      },
      {
        path: "scripts/talky-heads.js",
        title: "Mount the widget from a script",
        description: "Simple static-site SDK bootstrap.",
        language: "js",
        focusTerms: [
          'import { TalkingHead, useTTS } from "talky-heads-sdk";',
          'avatarDir: "/avatars/Kevin"',
          'host.dataset.encryptionKey',
          'createRoot(host)',
        ],
        content: String.raw`// Run "npm run build" to produce dist/talky-heads.js, then deploy dist/ alongside your HTML.
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "talky-heads-sdk";

function TalkingHeadWidget({ proxyUrl, apiKey, encryptionKey }) {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS({ mode: "proxy", proxyUrl, apiKey });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(text);
      headRef.current?.speak(text, audioBlob, alignment, visemeTimeline);
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", null,
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: "/avatars/Kevin",
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      blinkEnabled: true,
      style: { width: 280, height: 280 },
    }),
    React.createElement("button", {
      onClick: () => handleSpeak("Hello! I am Sora, your guide."),
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking…" : "Ask me anything")
  );
}

const host = document.querySelector("#talky-static");
if (host) {
  const root = createRoot(host);
  root.render(React.createElement(TalkingHeadWidget, {
    proxyUrl: host.dataset.proxyUrl || "/api/tts",
    apiKey: host.dataset.apiKey,
    encryptionKey: host.dataset.encryptionKey,
  }));
}`,
      },
      {
        path: "styles/site.css",
        title: "Polish the static page",
        description: "Simple static-site styling that frames the assistant cleanly.",
        language: "css",
        focusTerms: [".shell", "background:"],
        content: String.raw`body {
  margin: 0;
  min-height: 100vh;
  font-family: Inter, sans-serif;
  background: radial-gradient(circle at top, #ecfeff, #f8fafc 50%, #ffffff 80%);
  color: #0f172a;
}

.shell {
  display: grid;
  gap: 24px;
  padding: 56px;
}`,
      },
      {
        path: "README-snippet.md",
        title: "Document the quick start",
        description: "Keep a short setup handoff for a static integration.",
        language: "md",
        focusTerms: ["Mount a host element", "Load the module script"],
        content: String.raw`## Quick start

1. Mount a host element with a public API key data attribute.
2. Load the module script.
3. Initialize the talking head with your preferred avatar and voice.`,
      },
    ],
    preview: {
      title: "Static site helper",
      subtitle: "A zero-framework embed for docs, landing pages, and support microsites.",
      surfaceLabel: "Static page",
      widgetLabel: "Script embed",
      status: "Mounted from HTML host",
      cta: "Load page",
      messages: [
        { role: "assistant", text: "Sora is embedded directly into your static page." },
        { role: "user", text: "What is the fastest possible integration path?" },
        { role: "assistant", text: "One mount div, one script, and a small amount of page styling." },
      ],
    },
  },
];

export const integrationMap = new Map(
  integrations.map((integration) => [integration.id, integration]),
);
