import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Star,
  Quote,
  Check,
  ClipboardCheck,
  Sparkles,
  BadgeCheck,
  Heart,
  MessageCircle,
  Users,
  ThumbsUp,
  TrendingUp,
  Lightbulb,
  Package,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/validation")({
  head: () => ({
    meta: [
      { title: "Concept Validation — Creamora" },
      { name: "description", content: "Survey results, testimonials, and concept testing feedback validating Creamora's market readiness." },
      { property: "og:title", content: "Concept Validation — Creamora" },
      { property: "og:description", content: "Early proof of demand and positive reception for Creamora." },
    ],
    links: [{ rel: "canonical", href: "/validation" }],
  }),
  component: Validation,
});

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <span className="inline-block px-4 py-1.5 rounded-full bg-lavender/70 text-foreground text-xs font-bold uppercase tracking-wider">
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

/** Animated circular progress ring with percent label */
function ProgressRing({ value, color, label }: { value: number; color: string; label: string }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setPct(value));
    return () => cancelAnimationFrame(id);
  }, [value]);
  const r = 52;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return (
    <div className="relative h-32 w-32" aria-label={`${value} percent`}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-foreground/10" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          style={{ transition: "stroke-dasharray 1.4s cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold text-foreground leading-none">{label}</span>
      </div>
    </div>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < count ? "fill-peach text-peach" : "text-foreground/20"}`}
        />
      ))}
    </div>
  );
}

/** Illustrated avatar — colored gradient circle with initial + tiny accessory */
function AvatarBadge({ initial, gradient, ring }: { initial: string; gradient: string; ring: string }) {
  return (
    <div className={`relative h-14 w-14 rounded-full ring-4 ${ring} shadow-soft`}>
      <div className={`h-full w-full rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-display text-xl font-bold text-foreground`}>
        {initial}
      </div>
      <span className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-card flex items-center justify-center shadow-soft border border-border/60">
        <BadgeCheck className="h-4 w-4 text-primary" />
      </span>
    </div>
  );
}

function Validation() {
  const { t } = useI18n();

  const stats = [
    {
      n: t("survey_1_n"),
      d: t("survey_1_d"),
      ring: "#F8C8DC",
      tint: "from-pink/50 to-pink/10",
      icon: Heart,
      trend: "+12% MoM",
    },
    {
      n: t("survey_2_n"),
      d: t("survey_2_d"),
      ring: "#FFD2B0",
      tint: "from-peach/50 to-peach/10",
      icon: ThumbsUp,
      trend: "Top rated",
    },
    {
      n: t("survey_3_n"),
      d: t("survey_3_d"),
      ring: "#C6E8C9",
      tint: "from-mint/50 to-mint/10",
      icon: TrendingUp,
      trend: "Age 18–30",
    },
    {
      n: t("survey_4_n"),
      d: t("survey_4_d"),
      ring: "#D8C8F0",
      tint: "from-lavender/50 to-lavender/10",
      icon: Users,
      trend: "Word of mouth",
    },
  ];

  const testimonials = [
    {
      text: t("testi_1_text"),
      name: t("testi_1_name"),
      stars: Number(t("testi_1_stars")),
      bg: "bg-pink/40",
      ring: "ring-pink",
      avatarGrad: "from-pink to-pink/40",
      initial: "S",
      reaction: "❤️",
      reactCount: 142,
    },
    {
      text: t("testi_2_text"),
      name: t("testi_2_name"),
      stars: Number(t("testi_2_stars")),
      bg: "bg-peach/40",
      ring: "ring-peach",
      avatarGrad: "from-peach to-peach/40",
      initial: "B",
      reaction: "🧡",
      reactCount: 89,
    },
    {
      text: t("testi_3_text"),
      name: t("testi_3_name"),
      stars: Number(t("testi_3_stars")),
      bg: "bg-mint/40",
      ring: "ring-mint",
      avatarGrad: "from-mint to-mint/40",
      initial: "K",
      reaction: "💚",
      reactCount: 211,
    },
    {
      text: t("testi_4_text"),
      name: t("testi_4_name"),
      stars: Number(t("testi_4_stars")),
      bg: "bg-lavender/40",
      ring: "ring-lavender",
      avatarGrad: "from-lavender to-lavender/40",
      initial: "R",
      reaction: "💜",
      reactCount: 167,
    },
  ];

  // Concept testing as insight cards
  const insights = [
    { text: t("ct_1"), icon: Users, badge: "30 FGD", tint: "from-pink/60 to-pink/15", chip: "bg-pink/80" },
    { text: t("ct_2"), icon: ThumbsUp, badge: "93%", tint: "from-mint/60 to-mint/15", chip: "bg-mint/80" },
    { text: t("ct_3"), icon: Lightbulb, badge: "Local flavors", tint: "from-peach/60 to-peach/15", chip: "bg-peach/80" },
    { text: t("ct_4"), icon: Package, badge: "Transparent pack", tint: "from-lavender/60 to-lavender/15", chip: "bg-lavender/80" },
  ];

  // Validation timeline
  const flow = [
    { label: "Focus Group", icon: Users, tint: "bg-pink/70" },
    { label: "Consumer Feedback", icon: MessageCircle, tint: "bg-peach/70" },
    { label: "Key Insights", icon: Lightbulb, tint: "bg-mint/70" },
  ];

  return (
    <main className="bg-canvas">
      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-card/80 text-foreground text-xs font-bold uppercase tracking-wider shadow-soft">
            {t("val_kicker")}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-foreground">{t("val_title")}</h1>
          <p className="text-muted-foreground mt-5 text-lg max-w-2xl mx-auto">{t("val_sub")}</p>
        </div>
      </section>

      {/* Survey Results — premium stat cards with rings */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("survey_kicker")} title={t("survey_title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => {
              const pct = Number(String(s.n).replace("%", ""));
              return (
                <article
                  key={i}
                  className="group relative bg-card rounded-[2rem] p-7 shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all duration-500 border border-border/50 overflow-hidden"
                >
                  <div className={`absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${s.tint} blur-2xl opacity-80 group-hover:scale-110 transition-transform duration-700`} />
                  <Sparkles className="absolute top-4 right-4 h-4 w-4 text-foreground/30 animate-float-slow" aria-hidden />
                  <div className="relative flex flex-col items-center text-center">
                    <ProgressRing value={pct} color={s.ring} label={s.n} />
                    <div className={`mt-5 inline-flex items-center gap-1.5 ${s.tint} bg-gradient-to-r text-foreground text-[11px] font-bold px-3 py-1 rounded-full shadow-soft`}>
                      <s.icon className="h-3.5 w-3.5" />
                      {s.trend}
                    </div>
                    <p className="text-foreground/80 mt-4 text-sm leading-relaxed">{s.d}</p>
                    {/* mini progress bar */}
                    <div className="mt-5 w-full h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%`, background: s.ring }}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Testimonials — varied layouts, avatars, badges, reactions */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("testi_kicker")} title={t("testi_title")} />
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((tm, i) => {
              const offset = i % 2 === 1 ? "md:translate-y-6" : "";
              return (
                <article
                  key={i}
                  className={`${tm.bg} ${offset} rounded-[2rem] p-7 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all border border-border/60 relative overflow-hidden`}
                >
                  {/* watermark quote */}
                  <Quote className="absolute -top-2 -right-2 h-24 w-24 text-foreground/5" aria-hidden />
                  {/* speech bubble for first card variant */}
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <AvatarBadge initial={tm.initial} gradient={tm.avatarGrad} ring={tm.ring} />
                      <Stars count={tm.stars} />
                    </div>
                    <div className="bg-card/80 backdrop-blur rounded-2xl rounded-tl-sm p-5 shadow-soft border border-border/40">
                      <p className="text-foreground/85 leading-relaxed italic text-[15px]">"{tm.text}"</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        {tm.name}
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary px-2 py-0.5 rounded-full">
                          <BadgeCheck className="h-3 w-3" /> Verified
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/60 text-xs">
                        <span className="inline-flex items-center gap-1">
                          <span aria-hidden>{tm.reaction}</span>
                          {tm.reactCount}
                        </span>
                        <MessageCircle className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Concept Testing — insight cards + timeline */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader kicker={t("ct_kicker")} title={t("ct_title")} />

          {/* Process flow */}
          <div className="bg-card/80 backdrop-blur rounded-[2rem] p-6 sm:p-8 shadow-soft border border-border/60 mb-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-2">
              {flow.map((f, i) => (
                <div key={i} className="flex items-center gap-3 sm:gap-2 w-full sm:w-auto">
                  <div className="flex items-center gap-3">
                    <div className={`h-12 w-12 rounded-2xl ${f.tint} flex items-center justify-center shadow-soft shrink-0`}>
                      <f.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <span className="font-display text-lg font-bold text-foreground whitespace-nowrap">{f.label}</span>
                  </div>
                  {i < flow.length - 1 && (
                    <ArrowRight className="hidden sm:block h-5 w-5 text-foreground/40 mx-2 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Insight cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {insights.map((it, i) => (
              <article
                key={i}
                className="group relative bg-card rounded-[1.75rem] p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all border border-border/50 overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${it.tint} opacity-80`} />
                <div className="relative flex items-start gap-4">
                  <div className={`shrink-0 h-14 w-14 rounded-2xl ${it.chip} flex items-center justify-center shadow-soft`}>
                    <it.icon className="h-7 w-7 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <span className={`inline-flex items-center gap-1 ${it.chip} text-foreground text-[11px] font-bold px-2.5 py-1 rounded-full mb-2`}>
                      <Check className="h-3 w-3" />
                      {it.badge}
                    </span>
                    <p className="text-foreground/85 leading-relaxed text-[15px]">{it.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Summary callout */}
          <div className="mt-10 bg-gradient-to-r from-mint/60 via-pink/40 to-lavender/50 rounded-[2rem] p-8 sm:p-10 shadow-pop border border-border/60 flex items-center gap-6 flex-col sm:flex-row">
            <div className="h-16 w-16 rounded-2xl bg-card flex items-center justify-center shadow-soft shrink-0">
              <ClipboardCheck className="h-8 w-8 text-foreground" />
            </div>
            <p className="text-foreground/85 text-center sm:text-left leading-relaxed">
              <span className="font-display text-2xl font-bold text-foreground">Concept Validated.</span>{" "}
              Real customers responded positively across surveys, testimonials, and focus groups — Creamora is ready to scoop.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
