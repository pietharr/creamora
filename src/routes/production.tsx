import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Wheat,
  IceCream,
  Droplets,
  Cookie,
  Layers,
  Snowflake,
  Package,
  ShieldCheck,
  BadgeCheck,
  Thermometer,
  ClipboardCheck,
  CalendarDays,
  Check,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/production")({
  head: () => ({
    meta: [
      { title: "Production & Operation — Creamora" },
      { name: "description", content: "How every Creamora cup is made — workflow, quality standards, timeline, and checklist." },
      { property: "og:title", content: "Production & Operation — Creamora" },
      { property: "og:description", content: "Inside Creamora's careful, food-safe production process." },
    ],
    links: [{ rel: "canonical", href: "/production" }],
  }),
  component: Production,
});

function Production() {
  const { t } = useI18n();

  const steps = [
    { icon: Wheat, title: t("wf_1_title"), desc: t("wf_1_desc"), bg: "bg-peach/60" },
    { icon: IceCream, title: t("wf_2_title"), desc: t("wf_2_desc"), bg: "bg-pink/60" },
    { icon: Droplets, title: t("wf_3_title"), desc: t("wf_3_desc"), bg: "bg-lavender/60" },
    { icon: Cookie, title: t("wf_4_title"), desc: t("wf_4_desc"), bg: "bg-peach/60" },
    { icon: Layers, title: t("wf_5_title"), desc: t("wf_5_desc"), bg: "bg-mint/60" },
    { icon: Snowflake, title: t("wf_6_title"), desc: t("wf_6_desc"), bg: "bg-lavender/60" },
    { icon: Package, title: t("wf_7_title"), desc: t("wf_7_desc"), bg: "bg-pink/60" },
  ];

  const badges = [
    { icon: ShieldCheck, label: t("quality_1"), bg: "bg-pink/60" },
    { icon: BadgeCheck, label: t("quality_2"), bg: "bg-mint/60" },
    { icon: ClipboardCheck, label: t("quality_3"), bg: "bg-peach/60" },
    { icon: Thermometer, label: t("quality_4"), bg: "bg-lavender/60" },
  ];

  const timeline = [
    { week: t("ptl_1_week"), body: t("ptl_1_body"), bg: "bg-pink/60" },
    { week: t("ptl_2_week"), body: t("ptl_2_body"), bg: "bg-peach/60" },
    { week: t("ptl_3_week"), body: t("ptl_3_body"), bg: "bg-lavender/60" },
    { week: t("ptl_4_week"), body: t("ptl_4_body"), bg: "bg-mint/60" },
    { week: t("ptl_5_week"), body: t("ptl_5_body"), bg: "bg-pink/60" },
  ];

  const checklist = [t("qc_1"), t("qc_2"), t("qc_3"), t("qc_4"), t("qc_5"), t("qc_6")];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <span aria-hidden className="absolute top-16 left-[10%] h-3 w-3 rounded-full bg-mint animate-float" />
        <span aria-hidden className="absolute top-32 right-[14%] h-4 w-4 rounded-full bg-peach animate-float-slow" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 pb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> {t("prod_kicker")}
          </span>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[1.05] max-w-3xl mx-auto">
            {t("prod_title")}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{t("prod_sub")}</p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("workflow_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("workflow_title")}</h2>
        </div>

        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <li
              key={i}
              className="bg-card border border-border rounded-3xl p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all flex items-start gap-4"
            >
              <div className="flex flex-col items-center gap-2 shrink-0">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  0{i + 1}
                </span>
                <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${s.bg}`}>
                  <s.icon className="h-7 w-7 text-primary" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* QUALITY BADGES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("quality_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("quality_title")}</h2>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {badges.map((b, i) => (
            <div
              key={i}
              className="group bg-card border border-border rounded-3xl p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all flex items-center gap-4"
            >
              <span className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${b.bg} group-hover:rotate-6 transition-transform`}>
                <b.icon className="h-7 w-7 text-primary" />
              </span>
              <div className="font-display text-base font-bold leading-tight">{b.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("ptl_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("ptl_title")}</h2>
        </div>

        <ol className="mt-12 relative grid gap-5 md:grid-cols-5">
          {timeline.map((tl, i) => (
            <li
              key={i}
              className="bg-card border border-border rounded-3xl p-5 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all"
            >
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${tl.bg}`}>
                <CalendarDays className="h-5 w-5 text-primary" />
              </span>
              <div className="mt-3 text-xs font-bold uppercase tracking-wider text-primary">{tl.week}</div>
              <p className="mt-1 text-sm text-foreground/80 leading-relaxed">{tl.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CHECKLIST */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("qc_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("qc_title")}</h2>
        </div>

        <div className="mt-10 rounded-4xl bg-card border border-border shadow-pop p-6 sm:p-10 max-w-4xl mx-auto">
          <ul className="grid sm:grid-cols-2 gap-4">
            {checklist.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-2xl bg-cream/60 p-4 hover:bg-cream transition-colors"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint">
                  <Check className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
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
