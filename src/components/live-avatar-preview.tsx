"use client"

import { useRef, useState, useEffect } from "react"
import React from "react"
import { createRoot } from "react-dom/client"
import { TalkingHead, useTTS } from "talky-heads-sdk"
import { talkyHeadsTTSConfig, assetEncryptionKey } from "@/lib/talky-heads-config"

const TEST_SENTENCE = "Hello! I am a talking head avatar with real time lip synchronization."
const AVATAR_DIR = "/avatars/Kevin"

// ─────────────────────────────────────────────────────────────────────────────
// Shared inner widget — used by all createRoot-based previews so they each
// get their own React root with fully working useTTS + headRef.
// Defined at module level so React sees a stable component identity.
// ─────────────────────────────────────────────────────────────────────────────
function AvatarWidget() {
  const headRef = useRef<any>(null)
  const { synthesize, loading } = useTTS(talkyHeadsTTSConfig)
  const [speaking, setSpeaking] = useState(false)

  async function handleTest() {
    if (loading || speaking) return
    setSpeaking(true)
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(TEST_SENTENCE)
      headRef.current?.speak(
        TEST_SENTENCE,
        audioBlob,
        alignment ?? undefined,
        visemeTimeline ?? undefined,
      )
    } catch {
      // TTS unavailable — avatar still renders
    } finally {
      setSpeaking(false)
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 200,
          height: 200,
          borderRadius: 16,
          overflow: "hidden",
          background: "#0f172a",
        }}
        // eslint-disable-next-line react/no-unknown-property
        className="[&_canvas]:!h-full [&_canvas]:!w-full"
      >
        <TalkingHead
          ref={headRef}
          avatarDir={AVATAR_DIR}
          assetEncryptionKey={assetEncryptionKey || undefined}
          shape="square"
          style={{ width: "100%", height: "100%" }}
          blinkEnabled
        />
        <span
          style={{
            position: "absolute",
            bottom: -2,
            right: -2,
            display: "block",
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#10b981",
            border: "2px solid white",
          }}
        />
      </div>
      <button
        onClick={handleTest}
        disabled={loading || speaking}
        style={{
          borderRadius: 9999,
          background: "#1e293b",
          color: "white",
          padding: "6px 16px",
          fontSize: 12,
          fontWeight: 600,
          cursor: loading || speaking ? "not-allowed" : "pointer",
          opacity: loading || speaking ? 0.5 : 1,
          border: "none",
        }}
      >
        {loading || speaking ? "Speaking…" : "Test"}
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Direct React rendering — React / TypeScript / Next.js
//    Standard JSX component with useTTS + TalkingHead ref. This is exactly
//    the pattern shown in those framework code snippets.
// ─────────────────────────────────────────────────────────────────────────────
function DirectReactPreview({ accent }: { accent: string }) {
  const headRef = useRef<any>(null)
  const { synthesize, loading } = useTTS(talkyHeadsTTSConfig)
  const [speaking, setSpeaking] = useState(false)

  async function handleTest() {
    if (loading || speaking) return
    setSpeaking(true)
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(TEST_SENTENCE)
      headRef.current?.speak(
        TEST_SENTENCE,
        audioBlob,
        alignment ?? undefined,
        visemeTimeline ?? undefined,
      )
    } catch {
      // TTS unavailable — avatar still renders
    } finally {
      setSpeaking(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative overflow-hidden rounded-2xl [&_canvas]:!h-full [&_canvas]:!w-full"
        style={{
          width: 200,
          height: 200,
          background: "#0f172a",
          outline: `2px solid ${accent}50`,
          outlineOffset: 2,
        }}
      >
        <TalkingHead
          ref={headRef}
          avatarDir={AVATAR_DIR}
          assetEncryptionKey={assetEncryptionKey || undefined}
          shape="square"
          style={{ width: "100%", height: "100%" }}
          blinkEnabled
        />
        <div className="absolute -bottom-1 -right-1 size-4 rounded-full border-2 border-white bg-emerald-500" />
      </div>
      <button
        onClick={handleTest}
        disabled={loading || speaking}
        className="rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        style={{ backgroundColor: accent }}
      >
        {loading || speaking ? "Speaking…" : "Test"}
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. ReactDOM.createRoot mounting — JavaScript / Python / PHP / HTML / Vue / Angular
//    Mirrors the real integration pattern: a host element is created, then
//    the React tree is mounted into it imperatively via createRoot inside a
//    lifecycle callback (useEffect here, onMounted/ngAfterViewInit in reality).
// ─────────────────────────────────────────────────────────────────────────────
function CreateRootPreview({ accent, mountLabel }: { accent: string; mountLabel: string }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    // Mirror exactly what the framework integration does at runtime.
    const root = createRoot(host)
    root.render(React.createElement(AvatarWidget))
    return () => {
      root.unmount()
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-2">
      <span
        className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide"
        style={{ color: accent, backgroundColor: `${accent}20` }}
      >
        {mountLabel}
      </span>
      {/* Host node — createRoot mounts AvatarWidget here */}
      <div ref={hostRef} />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Mobile device frame — React Native + Expo
//    The SDK runs in a WebView hosted on a web server. Here we show Kevin
//    inside a phone silhouette so the preview matches the mobile context.
// ─────────────────────────────────────────────────────────────────────────────
function MobilePreview({ accent }: { accent: string }) {
  const headRef = useRef<any>(null)
  const { synthesize, loading } = useTTS(talkyHeadsTTSConfig)
  const [speaking, setSpeaking] = useState(false)

  async function handleTest() {
    if (loading || speaking) return
    setSpeaking(true)
    try {
      const { audioBlob, alignment, visemeTimeline } = await synthesize(TEST_SENTENCE)
      headRef.current?.speak(
        TEST_SENTENCE,
        audioBlob,
        alignment ?? undefined,
        visemeTimeline ?? undefined,
      )
    } catch {
      // TTS unavailable — avatar still renders
    } finally {
      setSpeaking(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Phone shell */}
      <div
        className="relative rounded-[28px] p-2"
        style={{
          border: `2px solid ${accent}60`,
          background: "#0f172a",
          width: 216,
          boxShadow: `0 0 32px -8px ${accent}40`,
        }}
      >
        {/* Camera notch */}
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-700" />
        {/* Screen area */}
        <div
          className="overflow-hidden rounded-[20px] [&_canvas]:!h-full [&_canvas]:!w-full"
          style={{ height: 216 }}
        >
          <TalkingHead
            ref={headRef}
            avatarDir={AVATAR_DIR}
            assetEncryptionKey={assetEncryptionKey || undefined}
            shape="square"
            style={{ width: "100%", height: "100%" }}
            blinkEnabled
          />
        </div>
        {/* Home indicator */}
        <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-slate-700" />
      </div>
      <button
        onClick={handleTest}
        disabled={loading || speaking}
        className="rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        style={{ backgroundColor: accent }}
      >
        {loading || speaking ? "Speaking…" : "Test"}
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Mount-label map — describes the lifecycle hook used in each framework.
// ─────────────────────────────────────────────────────────────────────────────
const MOUNT_LABELS: Record<string, string> = {
  javascript: "createRoot",
  python:     "createRoot · data-attrs",
  php:        "createRoot · data-attrs",
  html:       "createRoot · data-attrs",
  vue:        "onMounted → createRoot",
  angular:    "ngAfterViewInit → createRoot",
}

// ─────────────────────────────────────────────────────────────────────────────
// Public export — dispatches to the correct variant based on integrationId.
// ─────────────────────────────────────────────────────────────────────────────
export function LiveAvatarPreview({
  integrationId,
  accent,
}: {
  integrationId: string
  accent: string
}) {
  if (integrationId === "mobile") {
    return <MobilePreview accent={accent} />
  }

  const mountLabel = MOUNT_LABELS[integrationId]
  if (mountLabel) {
    return <CreateRootPreview accent={accent} mountLabel={mountLabel} />
  }

  // react · typescript · nextjs — and any unknown future id
  return <DirectReactPreview accent={accent} />
}
