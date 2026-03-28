import { useRef, useState } from "react";
import { TalkingHead, useTTS } from "@talkyheadsai/talky-heads-sdk";
import { buildTTSConfig } from "../lib/tts-config";
import { useAssetKey } from "../hooks/useAssetKey";
import { useAtlasConfig } from "../hooks/useAtlasConfig";

const AVATAR_ID = "Barbara";

export function AvatarWidget() {
  const headRef = useRef<any>(null);
  const assetKey = useAssetKey();
  const atlasConfig = useAtlasConfig(AVATAR_ID, assetKey || undefined);
  const { synthesize, loading } = useTTS(buildTTSConfig(assetKey || undefined));
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak(text: string): Promise<void> {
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
    <div className="avatar-container">
      <TalkingHead
        ref={headRef}
        avatarDir={`/avatars/${AVATAR_ID}`}
        assetEncryptionKey={assetKey || undefined}
        atlasConfig={atlasConfig || undefined}
        shape="square"
        style={{ width: 240, height: 240 }}
        blinkEnabled
      />
      <button
        onClick={() => handleSpeak("Hello! I am ready to assist you.")}
        disabled={loading || speaking}
      >
        {loading || speaking ? "Speaking…" : "Speak"}
      </button>
    </div>
  );
}
