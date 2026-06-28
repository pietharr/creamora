import { Link } from "@tanstack/react-router";
import { Instagram, Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import logoPrimaryAsset from "@/assets/logo-primary.png.asset.json";
const logoPrimary = logoPrimaryAsset.url;

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border/60 bg-cream/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 items-start">
        <div>
          <img src={logoPrimary} alt="Creamora" className="h-12 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">{t("footer_tag")}</p>
        </div>
        <div className="text-sm">
          <h4 className="font-bold mb-3">Menu</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">{t("nav_home")}</Link></li>
            <li><Link to="/about" className="hover:text-primary">{t("nav_about")}</Link></li>
            <li><Link to="/team" className="hover:text-primary">{t("nav_team")}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <h4 className="font-bold mb-3">Follow</h4>
          <a href="#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
            <Instagram className="h-4 w-4" /> @creamora
          </a>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
        © {new Date().getFullYear()} Creamora. {t("footer_rights")} <Heart className="h-3 w-3 fill-primary text-primary" />
      </div>
    </footer>
  );
}
