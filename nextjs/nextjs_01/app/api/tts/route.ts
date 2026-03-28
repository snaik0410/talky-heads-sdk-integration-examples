import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "";
const API_KEY = process.env.TALKING_HEAD_API_KEY || "";

export async function POST(req: NextRequest) {
  const body = await req.arrayBuffer();

  const res = await fetch(`${BACKEND}/api/tts`, {
    method: "POST",
    headers: {
      "Content-Type": req.headers.get("content-type") ?? "application/json",
      ...(API_KEY && { "X-API-Key": API_KEY }),
    },
    body,
  });

  const payload = await res.arrayBuffer();

  return new NextResponse(payload, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "application/json",
    },
  });
}
