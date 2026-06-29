import { NextRequest, NextResponse } from "next/server";
import { checkPassword, createSessionToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { password } = body;

  if (!password || !checkPassword(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = createSessionToken();

  return NextResponse.json({ token }, {
    status: 200,
    headers: {
      "Set-Cookie": `mdm_admin=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=86400`,
    },
  });
}
