import { getDb } from "./db";

export interface Product {
  id: number;
  title: string;
  series: string | null;
  tome: number | null;
  description: string | null;
  price: number;
  cover_image: string | null;
  amazon_url: string | null;
  available: number;
  featured: number;
  created_at: string;
}

export interface ProductInput {
  title: string;
  series?: string;
  tome?: number;
  description?: string;
  price?: number;
  cover_image?: string;
  amazon_url?: string;
  available?: boolean;
  featured?: boolean;
}

export function getProducts(opts?: { available?: boolean }): Product[] {
  const db = getDb();
  if (opts?.available !== undefined) {
    return db
      .prepare("SELECT * FROM products WHERE available = ? ORDER BY series, tome")
      .all(opts.available ? 1 : 0) as Product[];
  }
  return db.prepare("SELECT * FROM products ORDER BY series, tome").all() as Product[];
}

export function getProductById(id: number): Product | undefined {
  const db = getDb();
  return db.prepare("SELECT * FROM products WHERE id = ?").get(id) as Product | undefined;
}

export function getFeaturedProduct(): Product | undefined {
  const db = getDb();
  return db
    .prepare("SELECT * FROM products WHERE featured = 1 AND available = 1 LIMIT 1")
    .get() as Product | undefined;
}

export function createProduct(input: ProductInput): Product {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO products (title, series, tome, description, price, cover_image, amazon_url, available, featured)
    VALUES (@title, @series, @tome, @description, @price, @cover_image, @amazon_url, @available, @featured)
  `);
  const result = stmt.run({
    title: input.title,
    series: input.series ?? null,
    tome: input.tome ?? null,
    description: input.description ?? null,
    price: input.price ?? 15,
    cover_image: input.cover_image ?? null,
    amazon_url: input.amazon_url ?? null,
    available: input.available !== false ? 1 : 0,
    featured: input.featured ? 1 : 0,
  });
  return getProductById(result.lastInsertRowid as number)!;
}

export function updateProduct(id: number, input: Partial<ProductInput>): Product | undefined {
  const db = getDb();
  const fields = Object.keys(input)
    .filter((k) => k !== "id")
    .map((k) => `${k} = @${k}`)
    .join(", ");
  if (!fields) return getProductById(id);

  const values: Record<string, unknown> = { id };
  for (const [k, v] of Object.entries(input)) {
    if (k === "available") values[k] = v ? 1 : 0;
    else if (k === "featured") values[k] = v ? 1 : 0;
    else values[k] = v ?? null;
  }

  db.prepare(`UPDATE products SET ${fields} WHERE id = @id`).run(values);
  return getProductById(id);
}

export function deleteProduct(id: number): void {
  getDb().prepare("DELETE FROM products WHERE id = ?").run(id);
}

export function setFeatured(id: number): void {
  const db = getDb();
  db.prepare("UPDATE products SET featured = 0").run();
  db.prepare("UPDATE products SET featured = 1 WHERE id = ?").run(id);
}
