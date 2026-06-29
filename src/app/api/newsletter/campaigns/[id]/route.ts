import { NextRequest, NextResponse } from "next/server";

interface Ctx {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, ctx: Ctx) {
  const { id } = await ctx.params;
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Non configuré" }, { status: 503 });
  }

  try {
    const res = await fetch(`https://api.brevo.com/v3/emailCampaigns/${id}`, {
      headers: { "api-key": apiKey },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: `Brevo ${res.status}` }, { status: res.status });
    }

    const data = await res.json() as {
      id: number;
      subject: string;
      sentDate?: string;
      previewText?: string;
      htmlContent?: string;
    };

    return NextResponse.json({
      id: data.id,
      subject: data.subject,
      sentDate: data.sentDate,
      previewText: data.previewText,
      htmlContent: data.htmlContent ?? "",
    });
  } catch (e) {
    console.error("[newsletter/campaigns/[id]]", e);
    return NextResponse.json({ error: "Erreur réseau" }, { status: 500 });
  }
}
