import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getProducts } from "@/lib/products";
import { getEvents } from "@/lib/events";

const SEED_DATA = [
  {
    title: "Fragments",
    series: "L'Ascension de l'Héritière",
    tome: 1,
    description:
      "Tout commence par des fragments — de mémoire, de vérité, d'un désir que l'on ne devrait pas ressentir. Lorsque Eléa découvre son héritage, tout ce qu'elle croyait savoir s'effondre. Dark romance intense.",
    price: 15,
    cover_image: null,
    amazon_url: null,
    available: 1,
    featured: 1,
  },
  {
    title: "Héritage",
    series: "L'Ascension de l'Héritière",
    tome: 2,
    description:
      "Le pouvoir corrompt. L'amour interdit consume. Eléa doit choisir entre son sang et son cœur, alors que les secrets de sa lignée refont surface.",
    price: 15,
    cover_image: null,
    amazon_url: null,
    available: 1,
    featured: 0,
  },
  {
    title: "Pouvoir",
    series: "L'Ascension de l'Héritière",
    tome: 3,
    description:
      "Le tome final. Les masques tombent, les alliances brisées révèlent leurs vraies couleurs. La dark romance atteint son apogée dans ce dénouement haletant.",
    price: 15,
    cover_image: null,
    amazon_url: null,
    available: 1,
    featured: 0,
  },
  {
    title: "L'Académie Heredes",
    series: "L'Académie Heredes",
    tome: 1,
    description:
      "Une académie secrète, des héritiers de pouvoir, et une romance qui défie les lois de la magie. La nouvelle série de romantasy de Murmure des Messages.",
    price: 15,
    cover_image: null,
    amazon_url: null,
    available: 0,
    featured: 0,
  },
];

const EVENT_SEED_DATA = [
  {
    title: "Salon du Livre de Paris",
    type: "salon",
    date_start: "2025-06-14",
    date_end: "2025-06-16",
    location: "Grand Palais Éphémère",
    city: "Paris",
    country: "France",
    description: "Première participation au Salon du Livre de Paris — dédicaces et rencontres avec les lecteurs sur le stand auteur.",
    url: null,
    is_active: 1,
  },
  {
    title: "Campagne Ulule — L'Académie Heredes",
    type: "ulule",
    date_start: "2026-10-01",
    date_end: "2026-10-31",
    location: null,
    city: "En ligne",
    country: null,
    description: "Campagne de financement participatif pour la publication du Tome 1 de L'Académie Heredes. Éditions dédicacées, contreparties exclusives, accès avant-première.",
    url: null,
    is_active: 1,
  },
];

export async function POST() {
  const existing = getProducts();
  const existingEvents = getEvents();
  const db = getDb();

  let seededProducts = 0;
  let seededEvents = 0;

  if (existing.length === 0) {
    const stmt = db.prepare(`
      INSERT INTO products (title, series, tome, description, price, cover_image, amazon_url, available, featured)
      VALUES (@title, @series, @tome, @description, @price, @cover_image, @amazon_url, @available, @featured)
    `);
    db.transaction(() => { for (const item of SEED_DATA) stmt.run(item); })();
    seededProducts = SEED_DATA.length;
  }

  if (existingEvents.length === 0) {
    const stmt = db.prepare(`
      INSERT INTO events (title, type, date_start, date_end, location, city, country, description, url, is_active)
      VALUES (@title, @type, @date_start, @date_end, @location, @city, @country, @description, @url, @is_active)
    `);
    db.transaction(() => { for (const item of EVENT_SEED_DATA) stmt.run(item); })();
    seededEvents = EVENT_SEED_DATA.length;
  }

  if (seededProducts === 0 && seededEvents === 0) {
    return NextResponse.json({ message: "Already seeded", products: existing.length, events: existingEvents.length });
  }

  return NextResponse.json({ message: "Seeded", products: seededProducts, events: seededEvents });
}

export async function GET() {
  return NextResponse.json({ message: "Use POST /api/seed to seed the database." });
}
