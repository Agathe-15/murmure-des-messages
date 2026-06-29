"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

interface CartItem {
  product: Product;
  quantity: number;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function CommanderPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [pickup, setPickup] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    country: "France",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetch("/api/products?available=true")
      .then((r) => r.json())
      .then((data: Product[]) => setProducts(data.filter((p) => p.available)))
      .catch(() => {});
  }, []);

  const updateQty = (product: Product, qty: number) => {
    if (qty <= 0) {
      setCart((c) => c.filter((i) => i.product.id !== product.id));
    } else {
      setCart((c) => {
        const existing = c.find((i) => i.product.id === product.id);
        if (existing) return c.map((i) => (i.product.id === product.id ? { ...i, quantity: qty } : i));
        return [...c, { product, quantity: qty }];
      });
    }
  };

  const getQty = (productId: number) =>
    cart.find((i) => i.product.id === productId)?.quantity ?? 0;

  const total = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) { setErrorMsg("Sélectionnez au moins un livre."); return; }
    if (!pickup && !form.address) { setErrorMsg("Renseignez une adresse de livraison."); return; }

    setStatus("loading");
    setErrorMsg("");

    const payload = {
      customer_name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email,
      phone: form.phone,
      items: cart.map((i) => ({
        productId: i.product.id,
        title: i.product.title,
        quantity: i.quantity,
        price: i.product.price,
      })),
      address: pickup ? null : `${form.address}, ${form.zip} ${form.city}, ${form.country}`,
      pickup,
      message: form.message,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("success");
        // mailto de confirmation
        const subject = encodeURIComponent(`Commande Murmure des Messages — ${payload.customer_name}`);
        const body = encodeURIComponent(
          `Bonjour,\n\nMerci pour votre commande !\n\nLivres : ${cart.map((i) => `${i.product.title} x${i.quantity}`).join(", ")}\nTotal : ${total.toFixed(2)} €\n\nJe vous recontacte sous 48h pour le règlement (SumUp ou virement).\n\nBien cordialement,\nMurmure des Messages`
        );
        window.location.href = `mailto:${payload.email}?subject=${subject}&body=${body}`;
      } else {
        setStatus("error");
        setErrorMsg("Une erreur est survenue. Réessayez.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Connexion impossible. Réessayez.");
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md text-center"
        >
          <span className="font-signature block mb-6" style={{ color: "var(--color-primary)", fontSize: "4rem" }}>
            cm
          </span>
          <h1 className="font-serif font-light mb-4" style={{ color: "var(--color-text)", fontSize: "2rem" }}>
            Merci pour votre commande !
          </h1>
          <p style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", fontSize: "0.95rem", lineHeight: 1.7 }}>
            Je vous recontacte sous <strong>48h</strong> pour le paiement via SumUp ou virement bancaire.
            <br /><br />
            Un email de confirmation a été préparé dans votre messagerie.
          </p>
          <a href="/" className="btn-primary mt-8 inline-block">
            Retour à l&apos;accueil
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            Commande directe
          </p>
          <h1 className="font-serif font-light" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}>
            Commander
          </h1>
          <p className="mt-4 text-sm" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            Pas de paiement en ligne. Je vous recontacte sous 48h pour le règlement (SumUp ou virement).
          </p>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-10">
          {/* LEFT — livre selection */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="flex flex-col gap-6">
            <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.3rem" }}>
              Choisissez vos livres
            </h2>

            {products.length === 0 ? (
              <p style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", fontSize: "0.9rem" }}>
                Chargement du catalogue…
              </p>
            ) : (
              products.map((p) => (
                <div
                  key={p.id}
                  className="card-season rounded-sm p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    {p.series && (
                      <p className="text-xs mb-0.5" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                        {p.series}{p.tome ? ` · T${p.tome}` : ""}
                      </p>
                    )}
                    <p className="font-serif italic truncate" style={{ color: "var(--color-text)", fontSize: "1rem" }}>
                      {p.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                      {p.price.toFixed(2)} €
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQty(p, getQty(p.id) - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full border transition-colors"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-sm" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                      {getQty(p.id)}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(p, getQty(p.id) + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full border transition-colors"
                      style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}

            {cart.length > 0 && (
              <div className="card-season rounded-sm p-4">
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                  Récapitulatif
                </p>
                {cart.map((i) => (
                  <div key={i.product.id} className="flex justify-between text-sm py-1" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                    <span>{i.product.title} × {i.quantity}</span>
                    <span>{(i.product.price * i.quantity).toFixed(2)} €</span>
                  </div>
                ))}
                <div className="border-t mt-2 pt-2 flex justify-between font-serif italic" style={{ borderColor: "var(--color-border)", color: "var(--color-text)", fontSize: "1.1rem" }}>
                  <span>Total</span>
                  <span>{total.toFixed(2)} €</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* RIGHT — contact + delivery */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="flex flex-col gap-5">
            <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.3rem" }}>
              Vos coordonnées
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                  Prénom *
                </label>
                <input className="input-season" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="Marie" />
              </div>
              <div>
                <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                  Nom *
                </label>
                <input className="input-season" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Dupont" />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                Email *
              </label>
              <input type="email" className="input-season" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="marie@email.com" />
            </div>

            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                Téléphone
              </label>
              <input type="tel" className="input-season" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+33 6 12 34 56 78" />
            </div>

            {/* Delivery option */}
            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                Mode de réception *
              </label>
              <div className="flex gap-3">
                {[
                  { val: false, label: "Livraison" },
                  { val: true, label: "Retrait en main propre" },
                ].map(({ val, label }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setPickup(val)}
                    className="flex-1 py-2 text-sm rounded-sm border transition-all"
                    style={{
                      border: pickup === val ? "1px solid var(--color-primary)" : "1px solid var(--color-border)",
                      background: pickup === val ? "color-mix(in srgb, var(--color-primary) 10%, transparent)" : "transparent",
                      color: pickup === val ? "var(--color-primary)" : "var(--color-muted)",
                      fontFamily: "var(--font-dm-sans, system-ui)",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {!pickup && (
              <>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                    Adresse *
                  </label>
                  <input className="input-season" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="12 rue des Fleurs" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                      Code postal
                    </label>
                    <input className="input-season" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} placeholder="75001" />
                  </div>
                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                      Ville
                    </label>
                    <input className="input-season" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Paris" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                    Pays
                  </label>
                  <select className="input-season" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                    <option>France</option>
                    <option>Canada</option>
                    <option>Belgique</option>
                    <option>Suisse</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
                Message (dédicace, précision…)
              </label>
              <textarea
                className="input-season resize-none"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Dédicace souhaitée, informations complémentaires…"
              />
            </div>

            {errorMsg && (
              <p className="text-xs" style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                {errorMsg}
              </p>
            )}

            <button type="submit" className="btn-primary justify-center mt-2" disabled={status === "loading"}>
              {status === "loading" ? "Envoi en cours…" : "Envoyer ma commande"}
            </button>

            <p className="text-xs text-center" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Paiement par SumUp ou virement, après confirmation sous 48h.
            </p>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
