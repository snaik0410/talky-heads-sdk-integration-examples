<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import React, { useRef as useReactRef, useState as useReactState } from "react";
import { createRoot } from "react-dom/client";
import { TalkingHead, useTTS } from "@talkyheadsai/talky-heads-sdk";

const hostRef = ref(null);
let reactRoot = null;

const props = defineProps({
  avatarId: { type: String, default: "Barbara" },
  encryptionKey: { type: String, default: "" },
});

function AvatarWidget({ avatarId, encryptionKey }) {
  const headRef = useReactRef(null);
  const { synthesize, loading } = useTTS({
    mode: "proxy",
    proxyUrl: `${window.location.origin}/api`,
    apiKey: "",
    provider: "elevenlabs",
    responseEncryptionKey: encryptionKey || undefined,
  });
  const [speaking, setSpeaking] = useReactState(false);

  async function handleSpeak() {
    if (loading || speaking) return;
    setSpeaking(true);
    try {
      const { audioBlob, alignment, visemeTimeline, atlasConfig } =
        await synthesize("Hello from your Vue-powered avatar!");
      headRef.current?.speak(
        "Hello from your Vue-powered avatar!",
        audioBlob, alignment ?? undefined,
        visemeTimeline ?? undefined, atlasConfig ?? null,
      );
    } finally { setSpeaking(false); }
  }

  return React.createElement("div", null,
    React.createElement(TalkingHead, {
      ref: headRef,
      avatarDir: `/avatars/${avatarId}`,
      assetEncryptionKey: encryptionKey || undefined,
      shape: "square",
      style: { width: 240, height: 240 },
      blinkEnabled: true,
    }),
    React.createElement("button", { onClick: handleSpeak, disabled: loading || speaking },
      loading || speaking ? "Speaking…" : "Speak"),
  );
}

onMounted(() => {
  if (hostRef.value) {
    reactRoot = createRoot(hostRef.value);
    reactRoot.render(
      React.createElement(AvatarWidget, {
        avatarId: props.avatarId,
        encryptionKey: props.encryptionKey,
      }),
    );
  }
});

onUnmounted(() => {
  reactRoot?.unmount();
});
</script>

<template>
  <div ref="hostRef" class="talky-head-host" />
</template>
