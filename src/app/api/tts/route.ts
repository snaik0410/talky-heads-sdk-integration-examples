import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.NEXT_PUBLIC_TALKING_HEAD_PROXY_URL || ""
const API_KEY = process.env.NEXT_PUBLIC_TALKING_HEAD_API_KEY || ""

export async function POST(req: NextRequest) {
  if (!BACKEND_URL) {
    return NextResponse.json({ error: "NEXT_PUBLIC_TALKING_HEAD_PROXY_URL not configured" }, { status: 500 })
  }
  try {
    const body = await req.text()
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(API_KEY && { "X-Api-Key": API_KEY }),
    }
    const res = await fetch(`${BACKEND_URL}/tts`, {
      method: "POST",
      headers,
      body,
    })
    const data = await res.arrayBuffer()
    const contentType = res.headers.get("content-type") ?? "audio/mpeg"
    return new NextResponse(data, {
      status: res.status,
      headers: {
        "Content-Type": contentType,
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (err) {
    console.error("[TTS proxy] /tts failed:", err)
    return NextResponse.json({ error: "TTS proxy failed" }, { status: 502 })
  }
}
