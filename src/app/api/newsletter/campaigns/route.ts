import { NextResponse } from "next/server";

interface BrevoRawCampaign {
  id: number;
  subject: string;
  sentDate?: string;
  previewText?: string;
  htmlContent?: string;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function GET() {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return NextResponse.json([], { status: 200 });
  }

  try {
    const res = await fetch(
      "https://api.brevo.com/v3/emailCampaigns?status=sent&limit=20&sort=desc",
      {
        headers: { "api-key": apiKey },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.error("[newsletter/campaigns] Brevo error:", res.status);
      return NextResponse.json([], { status: 200 });
    }

    const data = await res.json() as { campaigns?: BrevoRawCampaign[] };
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const campaigns = (data.campaigns ?? [])
      .filter((c) => {
        if (!c.sentDate) return false;
        return new Date(c.sentDate) <= sevenDaysAgo;
      })
      .map((c) => ({
        id: c.id,
        subject: c.subject,
        sentDate: c.sentDate,
        previewText:
          c.previewText ||
          (c.htmlContent ? stripHtml(c.htmlContent).slice(0, 150) : ""),
      }));

    return NextResponse.json(campaigns);
  } catch (e) {
    console.error("[newsletter/campaigns] Erreur:", e);
    return NextResponse.json([], { status: 200 });
  }
}
