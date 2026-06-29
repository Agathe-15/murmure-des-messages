// Brevo (ex-Sendinblue) — inscription à la newsletter
// 1. Va sur app.brevo.com
// 2. Mon compte → SMTP & API → Clés API → Crée une clé
// 3. Copie la clé dans .env.local sous BREVO_API_KEY
// 4. Dans Contacts → Listes, note l'ID de ta liste → BREVO_LIST_ID

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = (body?.email ?? "").trim().toLowerCase();
  const prenom = (body?.prenom ?? "").trim();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Email invalide" }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("[newsletter/subscribe] BREVO_API_KEY manquante dans .env.local");
    return NextResponse.json({ error: "Service d'inscription non configuré" }, { status: 503 });
  }

  const listId = parseInt(process.env.BREVO_LIST_ID ?? "1", 10);

  try {
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email,
        attributes: { PRENOM: prenom },
        listIds: [listId],
        updateEnabled: true,
      }),
      cache: "no-store",
    });

    if (res.status === 204 || res.ok) {
      return NextResponse.json({ success: true });
    }

    const err = await res.json().catch(() => ({})) as { code?: string; message?: string };

    // Contact déjà inscrit → on le considère comme un succès
    if (err.code === "duplicate_parameter") {
      return NextResponse.json({ success: true, alreadySubscribed: true });
    }

    console.error("[newsletter/subscribe] Brevo error:", err);
    return NextResponse.json(
      { error: err.message ?? `Erreur Brevo ${res.status}` },
      { status: res.status }
    );
  } catch (e) {
    console.error("[newsletter/subscribe] Erreur réseau:", e);
    return NextResponse.json({ error: "Erreur réseau" }, { status: 500 });
  }
}
