"use client";

import dynamic from "next/dynamic";

const AvatarWidget = dynamic(
  () => import("@/components/AvatarWidget").then((m) => ({ default: m.AvatarWidget })),
  {
    ssr: false,
    loading: () => (
      <div
        className="animate-pulse rounded-2xl bg-muted"
        style={{ width: 240, height: 240 }}
      />
    ),
  },
);

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <AvatarWidget />
    </main>
  );
}
