import { NextRequest, NextResponse } from "next/server";
import { getEvents, createEvent } from "@/lib/events";
import { isAuthorized } from "@/lib/auth";

export async function GET() {
  return NextResponse.json(getEvents());
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body?.title || !body?.date_start) {
    return NextResponse.json({ error: "title and date_start required" }, { status: 400 });
  }
  const event = createEvent(body);
  return NextResponse.json(event, { status: 201 });
}
