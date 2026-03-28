import { useRef, useState, useEffect } from "react";
import { TalkingHead, useTTS, decryptJson } from "@talkyheadsai/talky-heads-sdk";

const AVATAR_ID = "Barbara";
const AVATAR_DIR = `/avatars/${AVATAR_ID}`;

function useAssetKey() {
  const envKey = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY ?? "";
  const [key, setKey] = useState(envKey);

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

function useAvatarAtlasConfig(avatarId, decryptionKey) {
  const [atlasConfig, setAtlasConfig] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(`/api/avatar-runtime-config?avatar_id=${encodeURIComponent(avatarId)}`);
        const payload = await res.json();
        if (cancelled) return;

        if (payload?.encrypted_payload && decryptionKey) {
          const decrypted = await decryptJson(payload.encrypted_payload, decryptionKey);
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
  const headRef = useRef(null);
  const assetKey = useAssetKey();
  const atlasConfig = useAvatarAtlasConfig(AVATAR_ID, assetKey || undefined);
  const { synthesize, loading } = useTTS({
    mode: "proxy",
    proxyUrl: `${window.location.origin}/api`,
    apiKey: "",
    provider: "elevenlabs",
    responseEncryptionKey: assetKey || undefined,
  });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text) {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline, atlasConfig: responseAtlasConfig } =
        await synthesize(text);
      headRef.current?.speak(
        text,
        audioBlob,
        alignment ?? undefined,
        visemeTimeline ?? undefined,
        responseAtlasConfig ?? atlasConfig ?? null,
      );
    } finally {
      setSpeaking(false);
    }
  }

  return (
    <aside className="avatar-dock">
      <TalkingHead
        ref={headRef}
        avatarDir={AVATAR_DIR}
        assetEncryptionKey={assetKey || undefined}
        atlasConfig={atlasConfig || undefined}
        shape="square"
        style={{ width: 240, height: 240 }}
        blinkEnabled
      />
      <button
        onClick={() => handleSpeak("Hello! I am ready to help your visitors.")}
        disabled={loading || speaking}
      >
        {loading || speaking ? "Speaking\u2026" : "Speak"}
      </button>
    </aside>
  );
}
