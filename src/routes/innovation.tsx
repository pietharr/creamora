import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  IceCream,
  Cookie,
  Layers,
  Shuffle,
  Gift,
  Tag,
  FlaskConical,
  TestTube,
  PartyPopper,
  Check,
  X,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import heroCupAsset from "@/assets/hero-cup.png.asset.json";
const heroCup = heroCupAsset.url;

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Product Innovation — Creamora" },
      { name: "description", content: "What makes Creamora different — anatomy, benefits, and how the cup came to life." },
      { property: "og:title", content: "Product Innovation — Creamora" },
      { property: "og:description", content: "Anatomy, benefits, and the prototype story behind the Creamora cup." },
    ],
    links: [{ rel: "canonical", href: "/innovation" }],
  }),
  component: Innovation,
});

function Innovation() {
  const { t } = useI18n();

  const anatomy = [
    { icon: IceCream, title: t("anatomy_1_title"), desc: t("anatomy_1_desc"), bg: "bg-pink/60" },
    { icon: Cookie, title: t("anatomy_2_title"), desc: t("anatomy_2_desc"), bg: "bg-peach/60" },
    { icon: Layers, title: t("anatomy_3_title"), desc: t("anatomy_3_desc"), bg: "bg-mint/60" },
  ];

  const benefits = [
    { icon: Shuffle, title: t("benefit_1_title"), desc: t("benefit_1_desc"), bg: "bg-pink/50" },
    { icon: Cookie, title: t("benefit_2_title"), desc: t("benefit_2_desc"), bg: "bg-peach/50" },
    { icon: Gift, title: t("benefit_3_title"), desc: t("benefit_3_desc"), bg: "bg-mint/60" },
    { icon: Tag, title: t("benefit_4_title"), desc: t("benefit_4_desc"), bg: "bg-lavender/60" },
  ];

  const rows = [
    { f: t("vs_row_1_f"), a: t("vs_row_1_a"), b: t("vs_row_1_b") },
    { f: t("vs_row_2_f"), a: t("vs_row_2_a"), b: t("vs_row_2_b") },
    { f: t("vs_row_3_f"), a: t("vs_row_3_a"), b: t("vs_row_3_b") },
    { f: t("vs_row_4_f"), a: t("vs_row_4_a"), b: t("vs_row_4_b") },
    { f: t("vs_row_5_f"), a: t("vs_row_5_a"), b: t("vs_row_5_b") },
    { f: t("vs_row_6_f"), a: t("vs_row_6_a"), b: t("vs_row_6_b") },
  ];

  const proto = [
    { icon: FlaskConical, label: t("proto_1_label"), title: t("proto_1_title"), desc: t("proto_1_desc"), bg: "bg-pink/60", chip: "bg-pink" },
    { icon: TestTube, label: t("proto_2_label"), title: t("proto_2_title"), desc: t("proto_2_desc"), bg: "bg-peach/60", chip: "bg-peach" },
    { icon: PartyPopper, label: t("proto_3_label"), title: t("proto_3_title"), desc: t("proto_3_desc"), bg: "bg-mint/70", chip: "bg-mint" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <span aria-hidden className="absolute top-16 left-[10%] h-3 w-3 rounded-full bg-pink animate-float" />
        <span aria-hidden className="absolute top-32 right-[14%] h-4 w-4 rounded-full bg-mint animate-float-slow" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 pb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> {t("inno_kicker")}
          </span>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[1.05] max-w-3xl mx-auto">
            {t("inno_title")}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{t("inno_sub")}</p>
        </div>
      </section>

      {/* ANATOMY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("anatomy_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("anatomy_title")}</h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-pink/40 blur-3xl" />
            <img src={heroCup} alt="" className="w-full max-w-md mx-auto animate-float-slow" />
          </div>

          <ol className="space-y-5">
            {anatomy.map((a, i) => (
              <li
                key={i}
                className="bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all flex items-center gap-5"
              >
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    0{i + 1}
                  </span>
                  <span
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${a.bg}`}
                  >
                    <a.icon className="h-7 w-7 text-primary" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-bold">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("benefits_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("benefits_title")}</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="group bg-card rounded-3xl p-6 border border-border shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${b.bg} group-hover:rotate-6 transition-transform`}>
                <b.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("vs_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("vs_title")}</h2>
        </div>

        <div className="mt-10 rounded-4xl bg-card border border-border shadow-pop overflow-hidden">
          {/* Header (desktop only) */}
          <div className="hidden md:grid grid-cols-3 bg-cream px-6 py-4 text-sm font-bold uppercase tracking-wider">
            <div className="text-foreground/70">{t("vs_col_feature")}</div>
            <div className="text-foreground/60 flex items-center gap-2"><X className="h-4 w-4" />{t("vs_col_conv")}</div>
            <div className="text-primary flex items-center gap-2"><Check className="h-4 w-4" />{t("vs_col_cream")}</div>
          </div>

          <ul className="divide-y divide-border">
            {rows.map((r, i) => (
              <li
                key={i}
                className={`grid md:grid-cols-3 gap-3 md:gap-6 px-5 sm:px-6 py-5 ${i % 2 === 0 ? "bg-background" : "bg-pink/10"}`}
              >
                <div className="font-display font-bold text-lg">{r.f}</div>
                <div className="flex items-start gap-2 text-foreground/70">
                  <span className="md:hidden text-xs font-bold uppercase tracking-wider text-foreground/50 shrink-0 mt-1">{t("vs_col_conv")}:</span>
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted mt-0.5">
                    <X className="h-3 w-3 text-muted-foreground" />
                  </span>
                  <span>{r.a}</span>
                </div>
                <div className="flex items-start gap-2 text-foreground">
                  <span className="md:hidden text-xs font-bold uppercase tracking-wider text-primary shrink-0 mt-1">{t("vs_col_cream")}:</span>
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pink mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  <span className="font-medium">{r.b}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROTOTYPE STORY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("proto_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("proto_title")}</h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {proto.map((p, i) => (
            <div
              key={i}
              className={`relative ${p.bg} rounded-4xl p-7 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all`}
            >
              <span className={`absolute -top-4 left-7 inline-flex items-center gap-1.5 rounded-full ${p.chip} px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-soft`}>
                {p.label}
              </span>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-soft">
                <p.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 text-foreground/80 leading-relaxed">{p.desc}</p>
              <div className="mt-5 font-display text-6xl font-bold text-primary/20">0{i + 1}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop hover:scale-105 transition-transform"
          >
            {t("hero_cta_secondary")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
