import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="mt-24 border-t"
      style={{
        borderColor: "var(--color-border)",
        background: "color-mix(in srgb, var(--color-primary) 5%, var(--color-bg))",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <p
              className="font-serif font-light tracking-widest uppercase mb-1"
              style={{ color: "var(--color-muted)", fontSize: "0.7rem", letterSpacing: "0.3em" }}
            >
              Murmure
            </p>
            <p
              className="font-serif italic mb-4"
              style={{ color: "var(--color-primary)", fontSize: "1.4rem" }}
            >
              des Messages
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Des histoires de dark romance et de romantasy<br />
              qui murmurent à votre âme.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="font-serif italic mb-4"
              style={{ color: "var(--color-text)", fontSize: "0.85rem" }}
            >
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {[
                ["Accueil", "/"],
                ["Livres", "/livres"],
                ["Commander", "/commander"],
                ["Salons & Ulule", "/salons"],
                ["À propos", "/apropos"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm transition-opacity hover:opacity-100"
                  style={{
                    color: "var(--color-muted)",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                    opacity: 0.75,
                  }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p
              className="font-serif italic mb-4"
              style={{ color: "var(--color-text)", fontSize: "0.85rem" }}
            >
              Commander directement
            </p>
            <p
              className="text-sm mb-4"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Commande directe avec envoi en France et au Canada.<br />
              Dédicace sur demande.
            </p>
            <Link href="/commander" className="btn-primary text-xs">
              Passer commande
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p
            className="text-xs"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            © {new Date().getFullYear()} Murmure des Messages — Tous droits réservés
          </p>
          <span
            className="font-signature"
            style={{ color: "var(--color-primary)", fontSize: "2rem" }}
          >
            cm
          </span>
        </div>
      </div>
    </footer>
  );
}
