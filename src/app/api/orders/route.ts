import { NextRequest, NextResponse } from "next/server";
import { createOrder, getOrders } from "@/lib/orders";
import { isAuthorized } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getOrders());
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body?.customer_name || !body?.email || !Array.isArray(body?.items)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (body.items.length === 0) {
    return NextResponse.json({ error: "No items in order" }, { status: 400 });
  }

  const order = createOrder(body);
  return NextResponse.json(order, { status: 201 });
}
