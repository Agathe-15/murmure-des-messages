import { NextResponse } from "next/server";

interface BrevoScheduled {
  id: number;
  subject: string;
  scheduledAt?: string;
  sentDate?: string;
}

export async function GET() {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return NextResponse.json(null);
  }

  try {
    const res = await fetch(
      "https://api.brevo.com/v3/emailCampaigns?status=scheduled&limit=10&sort=asc",
      {
        headers: { "api-key": apiKey },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return NextResponse.json(null);

    const data = await res.json() as { campaigns?: BrevoScheduled[] };
    const now = new Date();
    const fourteenDaysLater = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    const next = (data.campaigns ?? []).find((c) => {
      const date = new Date(c.scheduledAt ?? c.sentDate ?? "");
      return date >= now && date <= fourteenDaysLater;
    });

    if (!next) return NextResponse.json(null);

    return NextResponse.json({
      id: next.id,
      subject: next.subject,
      scheduledAt: next.scheduledAt ?? next.sentDate,
    });
  } catch {
    return NextResponse.json(null);
  }
}
