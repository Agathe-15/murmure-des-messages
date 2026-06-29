import { NextRequest, NextResponse } from "next/server";
import { getUpcomingEvents } from "@/lib/events";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limitParam = searchParams.get("limit");
  const limit = limitParam ? parseInt(limitParam, 10) : undefined;
  return NextResponse.json(getUpcomingEvents(limit));
}
