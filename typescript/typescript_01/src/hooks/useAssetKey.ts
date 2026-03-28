import { useEffect, useState } from "react";

export function useAssetKey(): string {
  const envKey = import.meta.env.VITE_AVATAR_ENCRYPTION_KEY ?? "";
  const [key, setKey] = useState<string>(envKey);

  useEffect(() => {
    if (key) return;

    fetch("/api/asset-token", { method: "POST" })
      .then((res) => res.json())
      .then((data: { decryption_key?: string }) => {
        if (typeof data?.decryption_key === "string") {
          setKey(data.decryption_key);
        }
      })
      .catch(() => {});
  }, [key]);

  return key;
}
