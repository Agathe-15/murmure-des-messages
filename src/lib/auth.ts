import crypto from "crypto";

const SECRET = process.env.SESSION_SECRET ?? "murmure-default-secret-change-in-prod";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

export function checkPassword(input: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  return input === ADMIN_PASSWORD;
}

export function createSessionToken(): string {
  const random = crypto.randomBytes(16).toString("hex");
  const timestamp = Date.now().toString();
  const data = `${timestamp}.${random}`;
  const hmac = crypto.createHmac("sha256", SECRET);
  hmac.update(data);
  return `${data}.${hmac.digest("hex")}`;
}

export function verifySessionToken(token: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [timestamp, random, signature] = parts;
  const data = `${timestamp}.${random}`;
  const hmac = crypto.createHmac("sha256", SECRET);
  hmac.update(data);
  const expected = hmac.digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get("Authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  const cookie = request.headers.get("cookie");
  if (cookie) {
    const match = cookie.match(/mdm_admin=([^;]+)/);
    if (match) return match[1];
  }
  return null;
}

export function isAuthorized(request: Request): boolean {
  const token = getTokenFromRequest(request);
  if (!token) return false;
  return verifySessionToken(token);
}
