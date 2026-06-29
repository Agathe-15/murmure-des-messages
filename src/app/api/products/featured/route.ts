import { NextResponse } from "next/server";
import { getFeaturedProduct } from "@/lib/products";

export async function GET() {
  const product = getFeaturedProduct();
  if (!product) {
    return NextResponse.json({ error: "No featured product" }, { status: 404 });
  }
  return NextResponse.json(product);
}
