import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Package,
  SlidersHorizontal,
  MapPin,
  Quote,
  Camera,
  Frown,
  Ruler,
  Users,
  ImageOff,
  Layers,
  Hand,
  Heart,
  Wallet,
  TrendingUp,
  Star,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import marketGrowth from "@/assets/market-growth.png.asset.json";
import marketSocial from "@/assets/market-social.png.asset.json";
import marketGap from "@/assets/market-gap.png.asset.json";
import personaNadia from "@/assets/persona-nadia.png.asset.json";
import personaRini from "@/assets/persona-rini.png.asset.json";
import personaDito from "@/assets/persona-dito.png.asset.json";

export const Route = createFileRoute("/opportunity")({
  head: () => ({
    meta: [
      { title: "Opportunity & Insight — Creamora" },
      { name: "description", content: "Market opportunity, trends, customer personas, pain points and needs that Creamora addresses." },
      { property: "og:title", content: "Opportunity & Insight — Creamora" },
      { property: "og:description", content: "Why Creamora — market opportunity and deep customer insight." },
    ],
    links: [{ rel: "canonical", href: "/opportunity" }],
  }),
  component: Opportunity,
});

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <span className="inline-block px-4 py-1.5 rounded-full bg-pink/60 text-foreground text-xs font-bold uppercase tracking-wider">
        {kicker}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-4 text-foreground">{title}</h2>
      {sub && <p className="text-muted-foreground mt-4 text-lg">{sub}</p>}
    </div>
  );
}

function SoftDivider() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
    </div>
  );
}

function Opportunity() {
  const { t } = useI18n();

  const marketCards = [
    {
      img: marketGrowth.url,
      heading: t("market_h1"),
      text: t("market_1"),
      tint: "from-pink/40 to-pink/10",
      chip: "bg-pink/70",
      chipLabel: "01",
    },
    {
      img: marketSocial.url,
      heading: t("market_h2"),
      text: t("market_2"),
      tint: "from-peach/40 to-peach/10",
      chip: "bg-peach/70",
      chipLabel: "02",
    },
    {
      img: marketGap.url,
      heading: t("market_h3"),
      text: t("market_3"),
      tint: "from-lavender/40 to-lavender/10",
      chip: "bg-lavender/70",
      chipLabel: "03",
    },
  ];

  const trends = [
    {
      icon: Camera,
      text: t("trend_1"),
      tag: "#Instagrammable",
      stat: "+72%",
      statLabel: t("trends_kicker"),
      tint: "from-pink/60 to-pink/20",
      chip: "bg-pink/80",
      accent: "text-foreground",
    },
    {
      icon: Package,
      text: t("trend_2"),
      tag: "Variety Pack",
      stat: "1 cup · 6",
      statLabel: "flavors",
      tint: "from-peach/60 to-peach/20",
      chip: "bg-peach/80",
      accent: "text-foreground",
    },
    {
      icon: SlidersHorizontal,
      text: t("trend_3"),
      tag: "Personalization",
      stat: "Pick · Mix",
      statLabel: "your own",
      tint: "from-lavender/60 to-lavender/20",
      chip: "bg-lavender/80",
      accent: "text-foreground",
    },
  ];

  const personas = [
    {
      label: t("persona_1_label"),
      name: t("persona_1_name"),
      loc: t("persona_1_loc"),
      habit: t("persona_1_habit"),
      quote: t("persona_1_quote"),
      avatar: personaNadia.url,
      bg: "bg-pink/50",
      ring: "ring-pink",
    },
    {
      label: t("persona_2_label"),
      name: t("persona_2_name"),
      loc: t("persona_2_loc"),
      habit: t("persona_2_habit"),
      quote: t("persona_2_quote"),
      avatar: personaRini.url,
      bg: "bg-peach/50",
      ring: "ring-peach",
    },
    {
      label: t("persona_3_label"),
      name: t("persona_3_name"),
      loc: t("persona_3_loc"),
      habit: t("persona_3_habit"),
      quote: t("persona_3_quote"),
      avatar: personaDito.url,
      bg: "bg-lavender/50",
      ring: "ring-lavender",
    },
  ];

  const pains = [
    {
      text: t("pain_1"),
      icon: Frown,
      bubble: "Bosen, rasanya itu-itu aja…",
      bg: "bg-pink/40",
      chip: "bg-pink/80",
      emoji: "😴",
    },
    {
      text: t("pain_2"),
      icon: Ruler,
      bubble: "Porsinya kebanyakan / kekecilan!",
      bg: "bg-peach/40",
      chip: "bg-peach/80",
      emoji: "🥄",
    },
    {
      text: t("pain_3"),
      icon: Users,
      bubble: "Susah dibagi bareng temen…",
      bg: "bg-lavender/40",
      chip: "bg-lavender/80",
      emoji: "🤝",
    },
    {
      text: t("pain_4"),
      icon: ImageOff,
      bubble: "Kurang worth to post 📱",
      bg: "bg-mint/40",
      chip: "bg-mint/80",
      emoji: "📸",
    },
  ];

  const needs = [
    { text: t("need_1"), icon: Layers, badge: "Variety", tint: "from-pink/70 to-pink/20", chip: "bg-pink/80" },
    { text: t("need_2"), icon: Hand, badge: "One-bite", tint: "from-peach/70 to-peach/20", chip: "bg-peach/80" },
    { text: t("need_3"), icon: Heart, badge: "Shareable", tint: "from-lavender/70 to-lavender/20", chip: "bg-lavender/80" },
    { text: t("need_4"), icon: Wallet, badge: "Premium · Local", tint: "from-mint/70 to-mint/20", chip: "bg-mint/80" },
  ];


  return (
    <main className="bg-canvas">
      {/* Hero */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-card/80 text-foreground text-xs font-bold uppercase tracking-wider shadow-soft">
            {t("opp_kicker")}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-foreground">{t("opp_title")}</h1>
          <p className="text-muted-foreground mt-5 text-lg max-w-2xl mx-auto">{t("opp_sub")}</p>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("market_kicker")} title={t("market_title")} />
          <div className="grid md:grid-cols-3 gap-7 lg:gap-8">
            {marketCards.map((c, i) => (
              <article
                key={i}
                className="group bg-card rounded-[2rem] shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all duration-500 border border-border/50 overflow-hidden flex flex-col"
              >
                <div className={`relative bg-gradient-to-br ${c.tint} aspect-[4/3] overflow-hidden`}>
                  <span className={`absolute top-4 left-4 z-10 ${c.chip} text-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-soft`}>
                    {c.chipLabel}
                  </span>
                  <img
                    src={c.img}
                    alt={c.heading}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col gap-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-tight">
                    {c.heading}
                  </h3>
                  <p className="text-foreground/75 text-sm sm:text-base leading-relaxed">
                    {c.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Market Trends */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("trends_kicker")} title={t("trends_title")} />
          <div className="grid md:grid-cols-3 gap-7">
            {trends.map((tr, i) => (
              <article
                key={i}
                className="group relative bg-card rounded-[2rem] p-7 shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all duration-500 border border-border/50 overflow-hidden"
              >
                <div className={`absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${tr.tint} blur-2xl opacity-80 group-hover:scale-110 transition-transform duration-700`} />
                <div className="absolute top-5 right-5 text-3xl opacity-70 animate-float-slow" aria-hidden>
                  <Sparkles className="h-5 w-5 text-foreground/40" />
                </div>
                <div className="relative">
                  <span className={`inline-flex items-center gap-1.5 ${tr.chip} text-foreground text-[11px] font-bold px-3 py-1 rounded-full shadow-soft`}>
                    <TrendingUp className="h-3.5 w-3.5" />
                    {tr.tag}
                  </span>
                  <div className={`mt-6 h-14 w-14 rounded-2xl bg-gradient-to-br ${tr.tint} flex items-center justify-center shadow-soft`}>
                    <tr.icon className="h-7 w-7 text-foreground/80" />
                  </div>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight">{tr.stat}</span>
                    <span className="text-xs text-foreground/55 uppercase tracking-wider font-semibold">{tr.statLabel}</span>
                  </div>
                  <p className="mt-4 text-foreground/80 leading-relaxed text-[15px]">{tr.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <SoftDivider />

      {/* Customer Persona */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("persona_kicker")} title={t("persona_title")} />
          <div className="grid md:grid-cols-3 gap-6">
            {personas.map((p, i) => (
              <article
                key={i}
                className={`${p.bg} rounded-3xl p-7 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all border border-border/60 flex flex-col`}
              >
                <div className={`h-16 w-16 rounded-full bg-card overflow-hidden mb-4 ring-4 ${p.ring}`}>
                  <img
                    src={p.avatar}
                    alt={p.name}
                    width={512}
                    height={512}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground/60">{p.label}</span>
                <h3 className="font-display text-2xl font-bold mt-1 text-foreground">{p.name}</h3>
                <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{p.loc}</span>
                </div>
                <p className="mt-4 text-foreground/80 text-sm leading-relaxed">{p.habit}</p>
                <div className="mt-5 pt-5 border-t border-foreground/10 flex gap-3 items-start">
                  <Quote className="h-5 w-5 text-foreground/40 shrink-0" />
                  <p className="italic text-foreground/80 text-sm leading-relaxed">"{p.quote}"</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Pain Points */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader kicker={t("pain_kicker")} title={t("pain_title")} />
          <div className="grid sm:grid-cols-2 gap-6">
            {pains.map((p, i) => {
              // Vary layout per index so cards don't feel identical
              const isOffset = i % 2 === 1;
              return (
                <article
                  key={i}
                  className={`${p.bg} rounded-3xl p-7 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all border border-border/50 relative overflow-hidden ${
                    isOffset ? "sm:translate-y-6" : ""
                  }`}
                >
                  <div className="absolute -bottom-10 -right-8 text-7xl opacity-15 select-none" aria-hidden>
                    {p.emoji}
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className={`shrink-0 h-12 w-12 rounded-2xl ${p.chip} flex items-center justify-center shadow-soft`}>
                      <p.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur rounded-2xl rounded-bl-sm px-3.5 py-2 shadow-soft border border-border/40 text-xs sm:text-sm text-foreground/80 italic">
                        <span aria-hidden>{p.emoji}</span>
                        <span>"{p.bubble}"</span>
                      </div>
                      <p className="mt-3 text-foreground/85 leading-relaxed text-[15px]">{p.text}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Customer Needs */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("needs_kicker")} title={t("needs_title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {needs.map((n, i) => (
              <article
                key={i}
                className="group relative bg-card rounded-[1.75rem] p-6 shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all duration-500 border border-border/50 overflow-hidden flex flex-col"
              >
                <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${n.tint} opacity-80 group-hover:scale-105 transition-transform duration-500`} />
                <div className="relative">
                  <div className={`h-16 w-16 rounded-2xl ${n.chip} flex items-center justify-center shadow-soft group-hover:rotate-[-6deg] transition-transform`}>
                    <n.icon className="h-8 w-8 text-foreground" />
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50">0{i + 1}</span>
                    <span className={`inline-flex items-center gap-1 ${n.chip} text-foreground text-[11px] font-bold px-2.5 py-1 rounded-full`}>
                      <Star className="h-3 w-3 fill-foreground/70 text-foreground/70" />
                      {n.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-foreground/85 leading-relaxed text-[15px]">{n.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
