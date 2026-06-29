"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Modal from "@/components/Modal";
import type { Product } from "@/lib/products";
import type { Order } from "@/lib/orders";
import type { Event as EventRecord } from "@/lib/events";

/* ────────────────────────────────────────── */
/*  Types                                     */
/* ────────────────────────────────────────── */

interface ProductForm {
  title: string;
  series: string;
  tome: string;
  description: string;
  price: string;
  cover_image: string;
  amazon_url: string;
  available: boolean;
  featured: boolean;
}

const EMPTY_FORM: ProductForm = {
  title: "",
  series: "",
  tome: "",
  description: "",
  price: "15",
  cover_image: "",
  amazon_url: "",
  available: true,
  featured: false,
};

interface EventForm {
  title: string;
  type: "salon" | "ulule" | "dedicace";
  date_start: string;
  date_end: string;
  location: string;
  city: string;
  country: string;
  description: string;
  url: string;
  is_active: boolean;
}

const EMPTY_EVENT_FORM: EventForm = {
  title: "",
  type: "salon",
  date_start: "",
  date_end: "",
  location: "",
  city: "",
  country: "France",
  description: "",
  url: "",
  is_active: true,
};

/* ────────────────────────────────────────── */
/*  Main component                            */
/* ────────────────────────────────────────── */

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [view, setView] = useState<"products" | "orders" | "events">("products");

  useEffect(() => {
    const t = sessionStorage.getItem("mdm_admin_token");
    if (t) setToken(t);
  }, []);

  if (!token) {
    return <LoginForm onSuccess={(t) => { setToken(t); sessionStorage.setItem("mdm_admin_token", t); }} />;
  }

  return (
    <div className="pt-24 pb-16 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b" style={{ borderColor: "var(--color-border)" }}>
          <div>
            <h1 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.6rem" }}>
              Administration
            </h1>
            <p className="text-xs mt-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Murmure des Messages
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("products")}
              className="text-sm px-4 py-2 rounded-sm transition-colors"
              style={{
                background: view === "products" ? "var(--color-primary)" : "transparent",
                color: view === "products" ? "var(--color-bg)" : "var(--color-muted)",
                fontFamily: "var(--font-dm-sans, system-ui)",
                border: "1px solid var(--color-border)",
              }}
            >
              Produits
            </button>
            <button
              onClick={() => setView("orders")}
              className="text-sm px-4 py-2 rounded-sm transition-colors"
              style={{
                background: view === "orders" ? "var(--color-primary)" : "transparent",
                color: view === "orders" ? "var(--color-bg)" : "var(--color-muted)",
                fontFamily: "var(--font-dm-sans, system-ui)",
                border: "1px solid var(--color-border)",
              }}
            >
              Commandes
            </button>
            <button
              onClick={() => setView("events")}
              className="text-sm px-4 py-2 rounded-sm transition-colors"
              style={{
                background: view === "events" ? "var(--color-primary)" : "transparent",
                color: view === "events" ? "var(--color-bg)" : "var(--color-muted)",
                fontFamily: "var(--font-dm-sans, system-ui)",
                border: "1px solid var(--color-border)",
              }}
            >
              Événements
            </button>
            <button
              onClick={() => { sessionStorage.removeItem("mdm_admin_token"); setToken(null); }}
              className="text-sm px-4 py-2"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Déconnexion
            </button>
          </div>
        </div>

        {view === "products" && <ProductsPanel token={token} />}
        {view === "orders" && <OrdersPanel token={token} />}
        {view === "events" && <EventsPanel token={token} />}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────── */
/*  Login                                     */
/* ────────────────────────────────────────── */

function LoginForm({ onSuccess }: { onSuccess: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        onSuccess(data.token);
      } else {
        setError("Mot de passe incorrect.");
      }
    } catch {
      setError("Erreur de connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <span className="font-signature block mb-2" style={{ color: "var(--color-primary)", fontSize: "3rem" }}>
            cm
          </span>
          <h1 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.6rem" }}>
            Administration
          </h1>
        </div>
        <form
          onSubmit={handleSubmit}
          className="card-season rounded-sm p-8 flex flex-col gap-4"
        >
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}>
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-season"
              required
              autoFocus
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p className="text-xs" style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary justify-center mt-2" disabled={loading}>
            {loading ? "Vérification…" : "Accéder"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

/* ────────────────────────────────────────── */
/*  Products panel                            */
/* ────────────────────────────────────────── */

function ProductsPanel({ token }: { token: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const fetchProducts = useCallback(async () => {
    const res = await fetch("/api/products", { headers: { Authorization: `Bearer ${token}` } });
    setProducts(await res.json());
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const openCreate = () => {
    setEditProduct(null);
    setForm(EMPTY_FORM);
    setSaveError(null);
    setUploadError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setSaveError(null);
    setUploadError(null);
    setForm({
      title: p.title,
      series: p.series ?? "",
      tome: p.tome?.toString() ?? "",
      description: p.description ?? "",
      price: p.price.toString(),
      cover_image: p.cover_image ?? "",
      amazon_url: p.amazon_url ?? "",
      available: !!p.available,
      featured: !!p.featured,
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploadProgress(true);
    setUploadError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((f) => ({ ...f, cover_image: data.url }));
      } else {
        setUploadError(data.error ?? `Erreur upload ${res.status}`);
      }
    } catch {
      setUploadError("Erreur réseau lors de l'upload.");
    } finally {
      setUploadProgress(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    const payload = {
      title: form.title,
      series: form.series || null,
      tome: form.tome ? Number(form.tome) : null,
      description: form.description || null,
      price: Number(form.price) || 15,
      cover_image: form.cover_image || null,
      amazon_url: form.amazon_url || null,
      available: form.available,
      featured: form.featured,
    };
    const url = editProduct ? `/api/products/${editProduct.id}` : "/api/products";
    const method = editProduct ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({})) as { error?: string };
        setSaveError(err.error ?? `Erreur ${res.status} — vérifiez la console serveur`);
        setSaving(false);
        return;
      }
      await fetchProducts();
      setModalOpen(false);
    } catch {
      setSaveError("Erreur réseau. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    await fetchProducts();
    setDeleteConfirm(null);
  };

  const handleSetFeatured = async (id: number) => {
    await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ featured: true }),
    });
    await fetchProducts();
  };

  if (loading) return <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>Chargement…</p>;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.2rem" }}>
          {products.length} produit{products.length !== 1 ? "s" : ""}
        </h2>
        <button onClick={openCreate} className="btn-primary text-xs">
          + Ajouter un produit
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {products.map((p) => (
          <motion.div
            key={p.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-season rounded-sm p-4 flex items-center gap-4"
          >
            {/* Cover mini */}
            <div
              className="w-10 h-14 rounded-sm shrink-0 flex items-center justify-center overflow-hidden"
              style={{ background: "linear-gradient(135deg, var(--color-secondary), var(--color-primary))" }}
            >
              {p.cover_image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" />
              ) : (
                <span style={{ color: "var(--color-bg)", fontSize: "0.6rem", textAlign: "center", padding: "2px" }}>{p.title.slice(0, 8)}</span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-serif italic truncate" style={{ color: "var(--color-text)", fontSize: "1rem" }}>
                {p.title}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                {p.series && `${p.series}${p.tome ? ` T${p.tome}` : ""} · `}
                {p.price.toFixed(2)} €
              </p>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: p.available ? "color-mix(in srgb, var(--color-accent) 25%, transparent)" : "color-mix(in srgb, var(--color-muted) 20%, transparent)",
                  color: p.available ? "var(--color-text)" : "var(--color-muted)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                }}
              >
                {p.available ? "Disponible" : "Indisponible"}
              </span>
              {p.featured ? (
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: "color-mix(in srgb, var(--color-primary) 20%, transparent)",
                    color: "var(--color-primary)",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                  }}
                >
                  ✦ À la une
                </span>
              ) : (
                <button
                  onClick={() => handleSetFeatured(p.id)}
                  className="text-xs px-2 py-0.5 rounded-full border transition-colors"
                  style={{
                    border: "1px solid var(--color-border)",
                    color: "var(--color-muted)",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                  }}
                >
                  Mettre en avant
                </button>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openEdit(p)}
                className="text-xs px-3 py-1.5 rounded-sm border"
                style={{ color: "var(--color-text)", border: "1px solid var(--color-border)", fontFamily: "var(--font-dm-sans, system-ui)" }}
              >
                Modifier
              </button>
              {deleteConfirm === p.id ? (
                <div className="flex items-center gap-1">
                  <button onClick={() => handleDelete(p.id)} className="text-xs px-2 py-1.5 rounded-sm" style={{ background: "#C44", color: "#fff", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                    Confirmer
                  </button>
                  <button onClick={() => setDeleteConfirm(null)} className="text-xs px-2 py-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                    Annuler
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirm(p.id)}
                  className="text-xs px-3 py-1.5 rounded-sm"
                  style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}
                >
                  Supprimer
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {products.length === 0 && (
          <div className="text-center py-16 card-season rounded-sm">
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Aucun produit. Ajoutez-en un !
            </p>
          </div>
        )}
      </div>

      {/* Product form modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editProduct ? "Modifier le produit" : "Ajouter un produit"} size="lg">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Titre *
            </label>
            <input className="input-season" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Fragments" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Série
              </label>
              <input className="input-season" value={form.series} onChange={(e) => setForm({ ...form, series: e.target.value })} placeholder="L'Ascension de l'Héritière" />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Tome
              </label>
              <input type="number" className="input-season" value={form.tome} onChange={(e) => setForm({ ...form, tome: e.target.value })} placeholder="1" />
            </div>
          </div>

          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Description
            </label>
            <textarea className="input-season resize-none" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Résumé du livre…" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Prix (€)
              </label>
              <input type="number" step="0.01" className="input-season" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="15.00" />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                URL Amazon
              </label>
              <input className="input-season" value={form.amazon_url} onChange={(e) => setForm({ ...form, amazon_url: e.target.value })} placeholder="https://amazon.fr/…" />
            </div>
          </div>

          {/* Image upload */}
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Image de couverture
            </label>
            <div className="flex gap-2">
              <input className="input-season flex-1" value={form.cover_image} onChange={(e) => setForm({ ...form, cover_image: e.target.value })} placeholder="/covers/fragment-t1.jpg" />
              <label
                className="btn-outline text-xs shrink-0 cursor-pointer"
                style={{ whiteSpace: "nowrap" }}
              >
                {uploadProgress ? "Upload…" : "Choisir"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleImageUpload(e.target.files[0]); }} />
              </label>
            </div>
            {uploadError && (
              <p className="text-xs mt-1" style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                ⚠ {uploadError}
              </p>
            )}
            {form.cover_image && !uploadError && (
              <p className="text-xs mt-1" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                ✓ {form.cover_image}
              </p>
            )}
          </div>

          {/* Toggles */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
                className="rounded"
                style={{ accentColor: "var(--color-primary)" }}
              />
              <span className="text-sm" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Disponible
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="rounded"
                style={{ accentColor: "var(--color-primary)" }}
              />
              <span className="text-sm" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Mettre en avant (un seul à la fois)
              </span>
            </label>
          </div>

          {saveError && (
            <div
              className="px-3 py-2 rounded-sm text-xs"
              style={{ background: "color-mix(in srgb, #C44 12%, var(--color-card))", color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)", border: "1px solid color-mix(in srgb, #C44 30%, transparent)" }}
            >
              ⚠ {saveError}
            </div>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => { setModalOpen(false); setSaveError(null); }} className="btn-outline text-xs">
              Annuler
            </button>
            <button onClick={handleSave} className="btn-primary text-xs" disabled={saving || !form.title}>
              {saving ? "Enregistrement…" : editProduct ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

/* ────────────────────────────────────────── */
/*  Orders panel                              */
/* ────────────────────────────────────────── */

function OrdersPanel({ token }: { token: string }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => { setOrders(data); setLoading(false); });
  }, [token]);

  const STATUS_COLORS: Record<string, string> = {
    pending: "var(--color-accent)",
    confirmed: "var(--color-primary)",
    shipped: "#4CAF50",
    cancelled: "#C44",
  };

  const STATUS_LABELS: Record<string, string> = {
    pending: "En attente",
    confirmed: "Confirmée",
    shipped: "Expédiée",
    cancelled: "Annulée",
  };

  if (loading) return <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>Chargement…</p>;

  return (
    <>
      <h2 className="font-serif italic mb-6" style={{ color: "var(--color-text)", fontSize: "1.2rem" }}>
        {orders.length} commande{orders.length !== 1 ? "s" : ""}
      </h2>

      <div className="flex flex-col gap-3">
        {orders.map((order) => {
          const items = JSON.parse(order.items) as Array<{ title: string; quantity: number; price: number }>;
          const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          const expanded = expandedId === order.id;

          return (
            <div key={order.id} className="card-season rounded-sm overflow-hidden">
              <div
                className="p-4 flex items-center gap-4 cursor-pointer"
                onClick={() => setExpandedId(expanded ? null : order.id)}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1rem" }}>
                    {order.customer_name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                    {order.email} · {new Date(order.created_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full shrink-0"
                  style={{
                    background: `color-mix(in srgb, ${STATUS_COLORS[order.status] ?? "#888"} 20%, transparent)`,
                    color: STATUS_COLORS[order.status] ?? "var(--color-muted)",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                  }}
                >
                  {STATUS_LABELS[order.status] ?? order.status}
                </span>
                <span className="font-serif italic shrink-0" style={{ color: "var(--color-text)" }}>
                  {total.toFixed(2)} €
                </span>
                <span style={{ color: "var(--color-muted)", transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>
                  ▾
                </span>
              </div>

              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div
                      className="px-4 pb-4 pt-2 border-t flex flex-col gap-3"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <div className="grid md:grid-cols-2 gap-4 text-sm" style={{ fontFamily: "var(--font-dm-sans, system-ui)" }}>
                        <div>
                          <p className="text-xs mb-1" style={{ color: "var(--color-muted)" }}>Livres commandés</p>
                          {items.map((item, i) => (
                            <p key={i} style={{ color: "var(--color-text)" }}>
                              {item.title} × {item.quantity} — {(item.price * item.quantity).toFixed(2)} €
                            </p>
                          ))}
                        </div>
                        <div>
                          <p className="text-xs mb-1" style={{ color: "var(--color-muted)" }}>Livraison</p>
                          <p style={{ color: "var(--color-text)" }}>
                            {order.pickup ? "Retrait en main propre" : order.address ?? "Non renseignée"}
                          </p>
                          {order.phone && (
                            <p className="mt-1" style={{ color: "var(--color-text)" }}>📞 {order.phone}</p>
                          )}
                          {order.message && (
                            <div className="mt-2">
                              <p className="text-xs mb-0.5" style={{ color: "var(--color-muted)" }}>Message</p>
                              <p className="italic" style={{ color: "var(--color-text)" }}>« {order.message} »</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {orders.length === 0 && (
          <div className="text-center py-16 card-season rounded-sm">
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Aucune commande pour le moment.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

/* ────────────────────────────────────────── */
/*  Events panel                              */
/* ────────────────────────────────────────── */

const EVENT_TYPE_LABELS: Record<string, string> = {
  salon: "Salon",
  ulule: "🎯 Ulule",
  dedicace: "✍ Dédicace",
};

function formatAdminDate(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function EventsPanel({ token }: { token: string }) {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editEvent, setEditEvent] = useState<EventRecord | null>(null);
  const [form, setForm] = useState<EventForm>(EMPTY_EVENT_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const fetchEvents = useCallback(async () => {
    const res = await fetch("/api/events", { headers: { Authorization: `Bearer ${token}` } });
    setEvents(await res.json());
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const openCreate = () => {
    setEditEvent(null);
    setForm(EMPTY_EVENT_FORM);
    setModalOpen(true);
  };

  const openEdit = (e: EventRecord) => {
    setEditEvent(e);
    setForm({
      title: e.title,
      type: e.type,
      date_start: e.date_start,
      date_end: e.date_end ?? "",
      location: e.location ?? "",
      city: e.city ?? "",
      country: e.country ?? "",
      description: e.description ?? "",
      url: e.url ?? "",
      is_active: !!e.is_active,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      title: form.title,
      type: form.type,
      date_start: form.date_start,
      date_end: form.date_end || null,
      location: form.location || null,
      city: form.city || null,
      country: form.country || null,
      description: form.description || null,
      url: form.url || null,
      is_active: form.is_active,
    };
    const url = editEvent ? `/api/events/${editEvent.id}` : "/api/events";
    const method = editEvent ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    await fetchEvents();
    setSaving(false);
    setModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/events/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    await fetchEvents();
    setDeleteConfirm(null);
  };

  if (loading) return <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>Chargement…</p>;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.2rem" }}>
          {events.length} événement{events.length !== 1 ? "s" : ""}
        </h2>
        <button onClick={openCreate} className="btn-primary text-xs">
          + Ajouter un événement
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {events.map((ev) => (
          <motion.div
            key={ev.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-season rounded-sm p-4 flex items-center gap-4"
            style={{ opacity: ev.is_past ? 0.65 : 1 }}
          >
            {/* Type icon */}
            <div
              className="w-10 h-10 rounded-sm shrink-0 flex items-center justify-center text-lg"
              style={{ background: "color-mix(in srgb, var(--color-primary) 12%, var(--color-card))" }}
            >
              {ev.type === "ulule" ? "🎯" : ev.type === "dedicace" ? "✍" : "📚"}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-serif italic truncate" style={{ color: "var(--color-text)", fontSize: "1rem" }}>
                {ev.title}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                {formatAdminDate(ev.date_start)}
                {ev.city ? ` · ${ev.city}` : ""}
                {ev.country && ev.country !== "France" ? `, ${ev.country}` : ""}
              </p>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: ev.type === "ulule"
                    ? "color-mix(in srgb, var(--color-accent) 25%, transparent)"
                    : "color-mix(in srgb, var(--color-primary) 15%, transparent)",
                  color: "var(--color-text)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                }}
              >
                {EVENT_TYPE_LABELS[ev.type] ?? ev.type}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: ev.is_past
                    ? "color-mix(in srgb, var(--color-muted) 15%, transparent)"
                    : "color-mix(in srgb, var(--color-accent) 20%, transparent)",
                  color: ev.is_past ? "var(--color-muted)" : "var(--color-text)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                }}
              >
                {ev.is_past ? "Passé" : "À venir"}
              </span>
              {!ev.is_active && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: "color-mix(in srgb, #C44 15%, transparent)",
                    color: "#C44",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                  }}
                >
                  Inactif
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openEdit(ev)}
                className="text-xs px-3 py-1.5 rounded-sm border"
                style={{ color: "var(--color-text)", border: "1px solid var(--color-border)", fontFamily: "var(--font-dm-sans, system-ui)" }}
              >
                Modifier
              </button>
              {deleteConfirm === ev.id ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleDelete(ev.id)}
                    className="text-xs px-2 py-1.5 rounded-sm"
                    style={{ background: "#C44", color: "#fff", fontFamily: "var(--font-dm-sans, system-ui)" }}
                  >
                    Confirmer
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="text-xs px-2 py-1.5"
                    style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
                  >
                    Annuler
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirm(ev.id)}
                  className="text-xs px-3 py-1.5 rounded-sm"
                  style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}
                >
                  Supprimer
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {events.length === 0 && (
          <div className="text-center py-16 card-season rounded-sm">
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Aucun événement. Ajoutez-en un !
            </p>
          </div>
        )}
      </div>

      {/* Event form modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editEvent ? "Modifier l'événement" : "Ajouter un événement"}
        size="lg"
      >
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Titre *
            </label>
            <input
              className="input-season"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Salon du Livre de Paris"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Type
              </label>
              <select
                className="input-season"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as EventForm["type"] })}
              >
                <option value="salon">Salon</option>
                <option value="ulule">Ulule (campagne)</option>
                <option value="dedicace">Dédicace</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Lieu (salle / stand)
              </label>
              <input
                className="input-season"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Grand Palais Éphémère"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Date de début *
              </label>
              <input
                type="date"
                className="input-season"
                required
                value={form.date_start}
                onChange={(e) => setForm({ ...form, date_start: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Date de fin (optionnelle)
              </label>
              <input
                type="date"
                className="input-season"
                value={form.date_end}
                onChange={(e) => setForm({ ...form, date_end: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Ville
              </label>
              <input
                className="input-season"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Paris"
              />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                Pays
              </label>
              <input
                className="input-season"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="France"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Description
            </label>
            <textarea
              className="input-season resize-none"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Dédicaces, rencontres, ateliers…"
            />
          </div>

          <div>
            <label className="block text-xs mb-1.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              URL (lien externe, optionnel)
            </label>
            <input
              className="input-season"
              type="url"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://salondulivre.fr"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
              style={{ accentColor: "var(--color-primary)" }}
            />
            <span className="text-sm" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
              Visible sur le site
            </span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="btn-outline text-xs">
              Annuler
            </button>
            <button
              onClick={handleSave}
              className="btn-primary text-xs"
              disabled={saving || !form.title || !form.date_start}
            >
              {saving ? "Enregistrement…" : editEvent ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
