import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import logoIconAsset from "@/assets/logo-icon.png.asset.json";
import logoPrimaryAsset from "@/assets/logo-primary.png.asset.json";
const logoIcon = logoIconAsset.url;
const logoPrimary = logoPrimaryAsset.url;

export function SiteNav() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: t("nav_home") },
    { to: "/about", label: t("nav_about") },
    { to: "/innovation", label: t("nav_innovation") },
    { to: "/production", label: t("nav_production") },
    { to: "/opportunity", label: t("nav_opportunity") },
    { to: "/validation", label: t("nav_validation") },
    { to: "/marketing", label: t("nav_marketing") },
    { to: "/aftersales", label: t("nav_aftersales") },
    { to: "/team", label: t("nav_team") },
  ] as const;


  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-[4.5rem] py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Creamora home">
          <img src={logoIcon} alt="" width={44} height={44} className="h-11 w-11 animate-wiggle" />
          <img src={logoPrimary} alt="Creamora" className="hidden sm:block h-9 w-auto" />
          <span className="sm:hidden font-display text-2xl font-bold text-primary">Creamora</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "bg-pink/60 text-foreground" }}
              className="px-3 py-2 rounded-full text-sm font-semibold text-foreground/80 hover:bg-pink/40 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-card rounded-full border border-border p-1 shadow-soft">
            <Globe className="h-4 w-4 text-muted-foreground ml-2" aria-hidden />
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              onClick={() => setLang("id")}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${lang === "id" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              aria-pressed={lang === "id"}
            >
              ID
            </button>
          </div>

          <Link
            to="/about"
            className="hidden xl:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-soft hover:scale-105 transition-transform"
          >
            {t("nav_cta")}
          </Link>

          <button
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "bg-pink/60" }}
                className="px-4 py-3 rounded-2xl font-semibold hover:bg-pink/40"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setLang("en")}
                className={`flex-1 px-3 py-2 text-sm font-bold rounded-full ${lang === "en" ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("id")}
                className={`flex-1 px-3 py-2 text-sm font-bold rounded-full ${lang === "id" ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}
              >
                ID
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
