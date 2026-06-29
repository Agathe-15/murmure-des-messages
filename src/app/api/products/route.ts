import { NextRequest, NextResponse } from "next/server";
import { getProducts, createProduct } from "@/lib/products";
import { isAuthorized } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const availableParam = searchParams.get("available");

  const opts = availableParam !== null
    ? { available: availableParam === "true" }
    : undefined;

  return NextResponse.json(getProducts(opts));
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    console.log("[POST /api/products] Unauthorized — token invalide ou absent");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch((e: unknown) => {
    console.log("[POST /api/products] Erreur parsing JSON:", e);
    return null;
  });
  console.log("[POST /api/products] Body reçu:", body);

  if (!body?.title) {
    console.log("[POST /api/products] Titre manquant");
    return NextResponse.json({ error: "Title required" }, { status: 400 });
  }

  try {
    const product = createProduct(body);
    console.log("[POST /api/products] Produit créé:", product.id, product.title);
    return NextResponse.json(product, { status: 201 });
  } catch (e) {
    console.log("[POST /api/products] Erreur DB:", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
