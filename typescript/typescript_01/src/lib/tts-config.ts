type TTSConfig = {
  mode: "proxy";
  proxyUrl: string;
  apiKey: string;
  provider: "elevenlabs";
  responseEncryptionKey?: string;
};

export function buildTTSConfig(encryptionKey?: string): TTSConfig {
  return {
    mode: "proxy",
    proxyUrl: `${window.location.origin}/api`,
    apiKey: "",
    provider: "elevenlabs",
    responseEncryptionKey: encryptionKey,
  };
}
