import { getDb } from "./db";

export type EventType = "salon" | "ulule" | "dedicace";

export interface Event {
  id: number;
  title: string;
  type: EventType;
  date_start: string;
  date_end: string | null;
  location: string | null;
  city: string | null;
  country: string | null;
  description: string | null;
  url: string | null;
  is_active: number;
  is_past: boolean;
  created_at: string;
}

export interface EventInput {
  title: string;
  type?: EventType;
  date_start: string;
  date_end?: string;
  location?: string;
  city?: string;
  country?: string;
  description?: string;
  url?: string;
  is_active?: boolean;
}

type RawEvent = Omit<Event, "is_past">;

function withIsPast(rows: RawEvent[]): Event[] {
  const today = new Date().toISOString().slice(0, 10);
  return rows.map((e) => ({ ...e, is_past: e.date_start < today }));
}

export function getEvents(): Event[] {
  const rows = getDb()
    .prepare("SELECT * FROM events ORDER BY date_start ASC")
    .all() as RawEvent[];
  return withIsPast(rows);
}

export function getUpcomingEvents(limit?: number): Event[] {
  const today = new Date().toISOString().slice(0, 10);
  const sql = limit
    ? "SELECT * FROM events WHERE date_start >= ? AND is_active = 1 ORDER BY date_start ASC LIMIT ?"
    : "SELECT * FROM events WHERE date_start >= ? AND is_active = 1 ORDER BY date_start ASC";
  const rows = (
    limit
      ? getDb().prepare(sql).all(today, limit)
      : getDb().prepare(sql).all(today)
  ) as RawEvent[];
  return withIsPast(rows);
}

export function getPastEvents(limit?: number): Event[] {
  const today = new Date().toISOString().slice(0, 10);
  const sql = limit
    ? "SELECT * FROM events WHERE date_start < ? ORDER BY date_start DESC LIMIT ?"
    : "SELECT * FROM events WHERE date_start < ? ORDER BY date_start DESC";
  const rows = (
    limit
      ? getDb().prepare(sql).all(today, limit)
      : getDb().prepare(sql).all(today)
  ) as RawEvent[];
  return withIsPast(rows);
}

export function getEventById(id: number): Event | undefined {
  const row = getDb()
    .prepare("SELECT * FROM events WHERE id = ?")
    .get(id) as RawEvent | undefined;
  if (!row) return undefined;
  const today = new Date().toISOString().slice(0, 10);
  return { ...row, is_past: row.date_start < today };
}

export function createEvent(input: EventInput): Event {
  const result = getDb()
    .prepare(
      `INSERT INTO events (title, type, date_start, date_end, location, city, country, description, url, is_active)
       VALUES (@title, @type, @date_start, @date_end, @location, @city, @country, @description, @url, @is_active)`
    )
    .run({
      title: input.title,
      type: input.type ?? "salon",
      date_start: input.date_start,
      date_end: input.date_end ?? null,
      location: input.location ?? null,
      city: input.city ?? null,
      country: input.country ?? null,
      description: input.description ?? null,
      url: input.url ?? null,
      is_active: input.is_active !== false ? 1 : 0,
    });
  return getEventById(result.lastInsertRowid as number)!;
}

export function updateEvent(id: number, input: Partial<EventInput>): Event | undefined {
  const values: Record<string, unknown> = { id };
  const setClauses: string[] = [];
  for (const [k, v] of Object.entries(input)) {
    setClauses.push(`${k} = @${k}`);
    if (k === "is_active") values[k] = v ? 1 : 0;
    else values[k] = v ?? null;
  }
  if (!setClauses.length) return getEventById(id);
  getDb()
    .prepare(`UPDATE events SET ${setClauses.join(", ")} WHERE id = @id`)
    .run(values);
  return getEventById(id);
}

export function deleteEvent(id: number): void {
  getDb().prepare("DELETE FROM events WHERE id = ?").run(id);
}
