/** Central TTS config. Uses same-origin /api in browser to avoid CORS. */
export const talkyHeadsTTSConfig = {
  mode: "proxy" as const,
  proxyUrl:
    typeof window !== "undefined"
      ? `${window.location.origin}/api`
      : process.env.NEXT_PUBLIC_TALKING_HEAD_PROXY_URL ?? "",
  apiKey: process.env.NEXT_PUBLIC_TALKING_HEAD_API_KEY ?? "",
}

/** Passphrase for decrypting .encrypt avatar assets. Set via NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY. */
export const assetEncryptionKey = process.env.NEXT_PUBLIC_AVATAR_ENCRYPTION_KEY ?? ""
