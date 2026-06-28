import { createFileRoute, Link } from "@tanstack/react-router";
import { Frown, Repeat, Layers, Share2, Target, Eye, Users, Sparkles, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import heroCupAsset from "@/assets/hero-cup.png.asset.json";
const heroCup = heroCupAsset.url;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Creamora — Our Sweet Little Story" },
      { name: "description", content: "How Creamora turned a tiny rebellion at the ice cream counter into a six-flavor cup." },
      { property: "og:title", content: "About Creamora" },
      { property: "og:description", content: "We were tired of picking just one flavor." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const { t } = useI18n();

  const problems = [
    { icon: Frown, title: t("problem_1"), bg: "bg-pink/50" },
    { icon: Repeat, title: t("problem_2"), bg: "bg-peach/50" },
    { icon: Layers, title: t("problem_3"), bg: "bg-mint/60" },
    { icon: Share2, title: t("problem_4"), bg: "bg-lavender/60" },
  ];

  const timeline = [
    { year: t("t_1_year"), title: t("t_1_title"), body: t("t_1_body"), color: "bg-pink" },
    { year: t("t_2_year"), title: t("t_2_title"), body: t("t_2_body"), color: "bg-peach" },
    { year: t("t_3_year"), title: t("t_3_title"), body: t("t_3_body"), color: "bg-mint" },
    { year: t("t_4_year"), title: t("t_4_title"), body: t("t_4_body"), color: "bg-lavender" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 pb-12 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {t("about_kicker")}
            </span>
            <h1 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[1.05]">
              {t("about_title")}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">{t("about_intro")}</p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-lavender/50 blur-3xl" />
            <img src={heroCup} alt="" width={1024} height={1024} loading="lazy" className="w-full max-w-sm mx-auto animate-float-slow" />
          </div>
        </div>

        {/* STATS */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-4">
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {[
              { n: t("stat_1_n"), l: t("stat_1_l"), bg: "bg-pink/60" },
              { n: t("stat_2_n"), l: t("stat_2_l"), bg: "bg-peach/60" },
              { n: t("stat_3_n"), l: t("stat_3_l"), bg: "bg-mint/70" },
            ].map((s, i) => (
              <div key={i} className={`${s.bg} rounded-3xl p-5 sm:p-8 text-center shadow-soft`}>
                <div className="font-display text-4xl sm:text-6xl font-bold text-primary">{s.n}</div>
                <div className="mt-1 text-xs sm:text-sm font-semibold text-foreground/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("problems_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("problems_title")}</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((p, i) => (
            <div key={i} className="bg-card border border-border rounded-3xl p-6 shadow-soft hover:-translate-y-1 hover:shadow-pop transition-all">
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.bg}`}>
                <p.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-display font-bold text-lg leading-snug">{p.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION / VISION / TARGET */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Target, title: t("mission_title"), body: t("mission_body"), bg: "bg-pink/40" },
            { icon: Eye, title: t("vision_title"), body: t("vision_body"), bg: "bg-mint/50" },
            { icon: Users, title: t("target_title"), body: t("target_body"), bg: "bg-lavender/50" },
          ].map((c, i) => (
            <div key={i} className={`${c.bg} rounded-4xl p-8 shadow-soft`}>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-soft">
                <c.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 text-foreground/80 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">{t("timeline_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("timeline_title")}</h2>
        </div>

        <div className="relative mt-12">
          {/* vertical line */}
          <div aria-hidden className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 bg-pink/60 rounded-full" />
          <ul className="space-y-10">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <li key={i} className="relative sm:grid sm:grid-cols-2 sm:gap-8 items-center">
                  {/* dot */}
                  <span aria-hidden className={`absolute left-4 sm:left-1/2 sm:-translate-x-1/2 -translate-x-1/2 top-4 h-5 w-5 rounded-full ${item.color} ring-4 ring-background`} />
                  <div className={`pl-12 sm:pl-0 ${left ? "sm:text-right sm:pr-10" : "sm:col-start-2 sm:pl-10"}`}>
                    <div className="inline-block bg-card border border-border rounded-3xl p-5 shadow-soft">
                      <div className="text-xs font-bold uppercase tracking-wider text-primary">{item.year}</div>
                      <h3 className="mt-1 font-display text-xl font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="rounded-4xl bg-primary p-10 sm:p-16 text-center text-primary-foreground shadow-pop relative overflow-hidden">
          <span aria-hidden className="absolute top-6 left-6 h-6 w-6 rounded-full bg-pink/70 animate-float" />
          <span aria-hidden className="absolute bottom-8 right-10 h-4 w-4 rounded-full bg-peach/80 animate-float-slow" />
          <span aria-hidden className="absolute top-12 right-1/4 h-3 w-3 rounded-full bg-mint animate-float" />
          <h2 className="font-display text-4xl sm:text-5xl font-bold">{t("about_cta_title")}</h2>
          <p className="mt-4 max-w-xl mx-auto opacity-90">{t("about_cta_body")}</p>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-primary hover:scale-105 transition-transform">
            {t("nav_home")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
