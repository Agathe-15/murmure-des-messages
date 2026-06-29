import { getDb } from "./db";

export interface OrderItem {
  productId: number;
  title: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customer_name: string;
  email: string;
  phone: string | null;
  items: string;
  address: string | null;
  pickup: number;
  message: string | null;
  status: string;
  created_at: string;
}

export interface OrderInput {
  customer_name: string;
  email: string;
  phone?: string;
  items: OrderItem[];
  address?: string;
  pickup?: boolean;
  message?: string;
}

export function createOrder(input: OrderInput): Order {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO orders (customer_name, email, phone, items, address, pickup, message)
    VALUES (@customer_name, @email, @phone, @items, @address, @pickup, @message)
  `);
  const result = stmt.run({
    customer_name: input.customer_name,
    email: input.email,
    phone: input.phone ?? null,
    items: JSON.stringify(input.items),
    address: input.address ?? null,
    pickup: input.pickup ? 1 : 0,
    message: input.message ?? null,
  });
  return getOrderById(result.lastInsertRowid as number)!;
}

export function getOrders(): Order[] {
  return getDb()
    .prepare("SELECT * FROM orders ORDER BY created_at DESC")
    .all() as Order[];
}

export function getOrderById(id: number): Order | undefined {
  return getDb().prepare("SELECT * FROM orders WHERE id = ?").get(id) as Order | undefined;
}

export function updateOrderStatus(id: number, status: string): void {
  getDb().prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);
}
