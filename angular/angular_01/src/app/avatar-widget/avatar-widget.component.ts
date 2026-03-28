import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
} from "@angular/core";
import React, { useRef, useState } from "react";
import { createRoot, Root } from "react-dom/client";
import { TalkingHead, useTTS } from "@talkyheadsai/talky-heads-sdk";

function AvatarWidget({ avatarId, encryptionKey }: { avatarId: string; encryptionKey: string }) {
  const headRef = useRef<any>(null);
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
        await synthesize("Hello from your Angular-powered avatar!");
      headRef.current?.speak(
        "Hello from your Angular-powered avatar!",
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

@Component({
  selector: "app-avatar-widget",
  standalone: true,
  template: `<div #avatarHost></div>`,
})
export class AvatarWidgetComponent implements AfterViewInit, OnDestroy {
  @ViewChild("avatarHost") hostRef!: ElementRef<HTMLDivElement>;
  @Input() avatarId = "Barbara";
  @Input() encryptionKey = "";

  private reactRoot: Root | null = null;

  ngAfterViewInit(): void {
    this.reactRoot = createRoot(this.hostRef.nativeElement);
    this.reactRoot.render(
      React.createElement(AvatarWidget, {
        avatarId: this.avatarId,
        encryptionKey: this.encryptionKey,
      }),
    );
  }

  ngOnDestroy(): void {
    this.reactRoot?.unmount();
  }
}
