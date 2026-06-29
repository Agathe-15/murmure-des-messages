import { getFeaturedProduct, getProducts } from "@/lib/products";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featured = null;
  let books: ReturnType<typeof getProducts> = [];

  try {
    featured = getFeaturedProduct() ?? null;
    books = getProducts({ available: true });
  } catch {
    // DB not yet seeded
  }

  return <HomeClient featured={featured} books={books} />;
}
