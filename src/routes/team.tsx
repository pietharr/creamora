import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Creamora" },
      { name: "description", content: "Meet the people behind Creamora — coming soon." },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  const { lang, t } = useI18n();
  const title = lang === "en" ? "Our Team is coming soon" : "Tim Kami Segera Hadir";
  const body =
    lang === "en"
      ? "We're putting the finishing sprinkles on this page. Come back soon to meet the humans behind every scoop."
      : "Kami sedang menambahkan taburan terakhir di halaman ini. Mampir lagi nanti untuk mengenal orang-orang di balik tiap scoop.";

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
        <Sparkles className="h-3.5 w-3.5" /> {t("nav_team")}
      </span>
      <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold">{title}</h1>
      <p className="mt-5 text-lg text-muted-foreground">{body}</p>
      <Link to="/" className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop hover:scale-105 transition-transform">
        {t("nav_home")}
      </Link>
    </section>
  );
}
