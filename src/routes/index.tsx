import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, IceCream, Cookie, Camera, Heart, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import heroCupAsset from "@/assets/hero-cup.png.asset.json";
import strawberryAsset from "@/assets/flavor-strawberry.png.asset.json";
import vanillaAsset from "@/assets/flavor-vanilla.png.asset.json";
import mangoAsset from "@/assets/flavor-mango.png.asset.json";
import matchaAsset from "@/assets/flavor-matcha.png.asset.json";
import chocolateAsset from "@/assets/flavor-chocolate.png.asset.json";
import blueberryAsset from "@/assets/flavor-blueberry.png.asset.json";

const heroCup = heroCupAsset.url;
const strawberry = strawberryAsset.url;
const vanilla = vanillaAsset.url;
const mango = mangoAsset.url;
const matcha = matchaAsset.url;
const chocolate = chocolateAsset.url;
const blueberry = blueberryAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creamora — A Cup Full of Sweet Surprises" },
      { name: "description", content: "Mini one-bite ice cream treats on crispy biscuit sticks. Don't pick a flavor — pick all of them." },
      { property: "og:title", content: "Creamora — A Cup Full of Sweet Surprises" },
      { property: "og:description", content: "Don't pick a flavor. Pick all of them." },
      { property: "og:image", content: heroCup },
      { name: "twitter:image", content: heroCup },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

type FlavorKey = "strawberry" | "vanilla" | "mango" | "matcha" | "chocolate" | "blueberry";
const flavors: {
  key: FlavorKey;
  img: string;
  accent: string;
  ring: string;
  chip: string;
}[] = [
  { key: "strawberry", img: strawberry, accent: "bg-pink/50", ring: "ring-pink", chip: "bg-pink" },
  { key: "vanilla", img: vanilla, accent: "bg-cream", ring: "ring-peach", chip: "bg-peach/70" },
  { key: "mango", img: mango, accent: "bg-peach/60", ring: "ring-peach", chip: "bg-peach" },
  { key: "matcha", img: matcha, accent: "bg-mint/60", ring: "ring-mint", chip: "bg-mint" },
  { key: "chocolate", img: chocolate, accent: "bg-peach/30", ring: "ring-peach", chip: "bg-[oklch(0.55_0.08_50)]" },
  { key: "blueberry", img: blueberry, accent: "bg-lavender/60", ring: "ring-lavender", chip: "bg-lavender" },
];

function Home() {
  const { t, lang } = useI18n();
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <span aria-hidden className="absolute top-20 left-[8%] h-3 w-3 rounded-full bg-pink animate-float" />
        <span aria-hidden className="absolute top-40 right-[12%] h-4 w-4 rounded-full bg-lavender animate-float-slow" />
        <span aria-hidden className="absolute bottom-24 left-[20%] h-2.5 w-2.5 rounded-full bg-mint animate-float-slow" />
        <span aria-hidden className="absolute top-60 left-[55%] h-2 w-2 rounded-full bg-peach animate-float" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-20 pb-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {t("hero_tag")}
            </span>
            <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              {t("hero_title_a")}{" "}
              <span className="text-primary">{t("hero_title_b")}</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="#flavors" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop hover:scale-105 transition-transform">
                {t("hero_cta_primary")} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-6 py-3 font-bold text-foreground hover:bg-pink/30 transition-colors">
                {t("hero_cta_secondary")}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-pink/40 blur-3xl" />
            <img
              src={heroCup}
              alt="A pastel Creamora cup filled with seven mini scoops on biscuit sticks"
              className="w-full max-w-md mx-auto animate-float drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("features_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("features_title")}</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: IceCream, title: t("feat_1_title"), desc: t("feat_1_desc"), bg: "bg-pink/50" },
            { icon: Cookie, title: t("feat_2_title"), desc: t("feat_2_desc"), bg: "bg-peach/50" },
            { icon: Sparkles, title: t("feat_3_title"), desc: t("feat_3_desc"), bg: "bg-mint/60" },
            { icon: Camera, title: t("feat_4_title"), desc: t("feat_4_desc"), bg: "bg-lavender/60" },
          ].map((f, i) => (
            <div key={i} className="group bg-card rounded-3xl p-6 border border-border shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all">
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${f.bg} group-hover:rotate-6 transition-transform`}>
                <f.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FLAVORS */}
      <section id="flavors" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("flavors_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("flavors_title")}</h2>
          <p className="mt-3 text-muted-foreground">{t("flavors_sub")}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flavors.map((f) => {
            const nameEn = t(`fl_${f.key}_name` as never);
            const nameId = t(`fl_${f.key}_id` as never);
            const desc = t(`fl_${f.key}_desc` as never);
            const primaryName = lang === "en" ? nameEn : nameId;
            const secondaryName = lang === "en" ? nameId : nameEn;
            return (
              <article
                key={f.key}
                className={`${f.accent} rounded-4xl p-5 sm:p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all ring-1 ${f.ring}/40 border border-white/40`}
              >
                <div className="aspect-square overflow-hidden rounded-3xl bg-white/50 grid place-items-center">
                  <img
                    src={f.img}
                    alt={`${nameEn} Creamora scoop on a biscuit stick`}
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className={`inline-block h-3 w-3 rounded-full ${f.chip}`} aria-hidden />
                  <h3 className="font-display text-2xl font-bold">{primaryName}</h3>
                  <span className="text-sm text-muted-foreground">/ {secondaryName}</span>
                </div>
                <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* LOVE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="rounded-4xl bg-card border border-border shadow-pop p-8 sm:p-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("love_kicker")}</span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("love_title")}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t("love_sub")}</p>
            <ul className="mt-6 space-y-3">
              {[t("love_1"), t("love_2"), t("love_3"), t("love_4")].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <span className="text-foreground/90 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-[-4deg]">
                <img src={strawberry} alt="Strawberry" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-[3deg] mt-6">
                <img src={matcha} alt="Matcha" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-[5deg]">
                <img src={blueberry} alt="Blueberry" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-[-3deg] mt-6">
                <img src={mango} alt="Mango" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
            <Heart className="absolute -top-6 -right-2 h-12 w-12 text-pink fill-pink animate-float" />
          </div>
        </div>
      </section>
    </>
  );
}
