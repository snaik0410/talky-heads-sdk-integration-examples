import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "@talkyheadsai/talky-heads-sdk";

function AvatarWidget({ avatarId, encryptionKey, proxyUrl }) {
  const headRef = useRef(null);
  const { synthesize, loading } = useTTS({
    mode: "proxy",
    proxyUrl: proxyUrl || `${window.location.origin}/api`,
    apiKey: "",
    provider: "elevenlabs",
    responseEncryptionKey: encryptionKey || undefined,
  });
  const [speaking, setSpeaking] = useState(false);

  async function handleSpeak() {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline, atlasConfig } =
        await synthesize("Hello! I am your avatar assistant.");
      headRef.current?.speak(
        "Hello! I am your avatar assistant.",
        audioBlob,
        alignment ?? undefined,
        visemeTimeline ?? undefined,
        atlasConfig ?? null,
      );
    } finally {
      setSpeaking(false);
    }
  }

  return React.createElement("div", { style: { textAlign: "center" } },
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: `/avatars/${avatarId}`,
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      style: { width: 240, height: 240 },
      blinkEnabled: true,
    }),
    React.createElement("button", {
      onClick: handleSpeak,
      disabled: loading || speaking,
    }, loading || speaking ? "Speaking…" : "Speak"),
  );
}

const host = document.getElementById("avatar-host");
if (host) {
  const { avatarId, encryptionKey, proxyUrl } = host.dataset;
  const root = createRoot(host);
  root.render(
    React.createElement(AvatarWidget, {
      avatarId: avatarId || "Barbara",
      encryptionKey: encryptionKey || "",
      proxyUrl: proxyUrl || "",
    }),
  );
}
