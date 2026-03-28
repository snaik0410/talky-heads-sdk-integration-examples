import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "";
const CLIENT_ID = process.env.ASSET_TOKEN_CLIENT_ID || "";

export async function POST(req: NextRequest) {
  const res = await fetch(`${BACKEND}/api/asset-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: CLIENT_ID }),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
