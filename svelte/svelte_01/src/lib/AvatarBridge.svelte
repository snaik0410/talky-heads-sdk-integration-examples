<script>
  import { onMount, onDestroy } from "svelte";
  import React, { useRef, useState } from "react";
  import { createRoot } from "react-dom/client";
  import { TalkingHead, useTTS } from "@talkyheadsai/talky-heads-sdk";

  export let avatarId = "Barbara";
  export let encryptionKey = "";

  let hostEl;
  let reactRoot;

  function AvatarWidget({ avatarId, encryptionKey }) {
    const headRef = useRef(null);
    const { synthesize, loading } = useTTS({
      mode: "proxy",
      proxyUrl: `${window.location.origin}/api`,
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
          await synthesize("Hello from your Svelte-powered avatar!");
        headRef.current?.speak(
          "Hello from your Svelte-powered avatar!",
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

  onMount(() => {
    reactRoot = createRoot(hostEl);
    reactRoot.render(
      React.createElement(AvatarWidget, { avatarId, encryptionKey }),
    );
  });

  onDestroy(() => {
    reactRoot?.unmount();
  });
</script>

<div bind:this={hostEl} class="avatar-host"></div>
