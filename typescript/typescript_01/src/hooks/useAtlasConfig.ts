import { useEffect, useState } from "react";
import { decryptJson } from "@talkyheadsai/talky-heads-sdk";

export function useAtlasConfig(
  avatarId: string,
  decryptionKey?: string,
): Record<string, unknown> | null {
  const [config, setConfig] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(
          `/api/avatar-runtime-config?avatar_id=${encodeURIComponent(avatarId)}`,
        );
        const payload = await res.json();
        if (cancelled) return;

        if (payload?.encrypted_payload && decryptionKey) {
          const decrypted = await decryptJson<Record<string, unknown>>(
            payload.encrypted_payload,
            decryptionKey,
          );
          if (!cancelled) setConfig(decrypted);
          return;
        }

        setConfig(payload ?? null);
      } catch {
        // keep previous config
      }
    }

    void load();
    return () => { cancelled = true; };
  }, [avatarId, decryptionKey]);

  return config;
}
