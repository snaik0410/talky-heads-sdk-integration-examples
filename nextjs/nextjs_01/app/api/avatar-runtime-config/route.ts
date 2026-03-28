import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "";

export async function GET(req: NextRequest) {
  const avatarId = req.nextUrl.searchParams.get("avatar_id") ?? "";

  const res = await fetch(
    `${BACKEND}/api/avatar-runtime-config?avatar_id=${encodeURIComponent(avatarId)}`,
  );

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
