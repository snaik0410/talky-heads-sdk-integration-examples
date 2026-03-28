"use client";

import { useEffect, useRef, useState } from "react";
import { TalkingHead, useTTS, decryptJson } from "@talkyheadsai/talky-heads-sdk";

const AVATAR_ID = "Barbara";

function useAssetKey() {
  const [key, setKey] = useState(process.env.NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY ?? "");

  useEffect(() => {
    if (key) return;
    fetch("/api/asset-token", { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.decryption_key === "string") setKey(data.decryption_key);
      })
      .catch(() => {});
  }, [key]);

  return key;
}

function useAvatarAtlasConfig(avatarId: string, decryptionKey?: string) {
  const [atlasConfig, setAtlasConfig] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(`/api/avatar-runtime-config?avatar_id=${encodeURIComponent(avatarId)}`);
        const payload = await res.json();
        if (cancelled) return;

        if (payload?.encrypted_payload && decryptionKey) {
          const decrypted = await decryptJson<Record<string, unknown>>(
            payload.encrypted_payload,
            decryptionKey,
          );
          if (!cancelled) setAtlasConfig(decrypted);
          return;
        }
        setAtlasConfig(payload ?? null);
      } catch {}
    }

    void load();
    return () => { cancelled = true; };
  }, [avatarId, decryptionKey]);

  return atlasConfig;
}

export function AvatarWidget() {
  const headRef = useRef<any>(null);
  const assetKey = useAssetKey();
  const atlasConfig = useAvatarAtlasConfig(AVATAR_ID, assetKey || undefined);
  const { synthesize, loading } = useTTS({
    mode: "proxy",
    proxyUrl: typeof window !== "undefined" ? `${window.location.origin}/api` : "",
    apiKey: "",
    provider: "elevenlabs",
    responseEncryptionKey: assetKey || undefined,
  });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak() {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const result = await synthesize("Hello! I am ready to help your visitors.");
      headRef.current?.speak(
        "Hello! I am ready to help your visitors.",
        result.audioBlob,
        result.alignment ?? undefined,
        result.visemeTimeline ?? undefined,
        result.atlasConfig ?? atlasConfig ?? null,
      );
    } finally {
      setSpeaking(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <TalkingHead
        ref={headRef}
        avatarDir={`/avatars/${AVATAR_ID}`}
        assetEncryptionKey={assetKey || undefined}
        atlasConfig={atlasConfig || undefined}
        shape="square"
        style={{ width: 240, height: 240 }}
        blinkEnabled
      />
      <button onClick={handleSpeak} disabled={loading || speaking}>
        {loading || speaking ? "Speaking…" : "Speak"}
      </button>
    </div>
  );
}
