import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ShoppingBag,
  Globe,
  Store,
  Truck,
  Search,
  Megaphone,
  Users,
  Sparkles,
  ArrowRight,
  Eye,
  Heart,
  Smile,
  Bike,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/marketing")({
  head: () => ({
    meta: [
      { title: "Marketing, Sales & Delivery — Creamora" },
      { name: "description", content: "How Creamora reaches and delights customers: journey, sales channels, delivery info, and digital marketing playbook." },
      { property: "og:title", content: "Marketing, Sales & Delivery — Creamora" },
      { property: "og:description", content: "From discovery to delivery — Creamora's sweet go-to-market." },
    ],
    links: [{ rel: "canonical", href: "/marketing" }],
  }),
  component: Marketing,
});

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <span className="inline-block px-4 py-1.5 rounded-full bg-peach/70 text-foreground text-xs font-bold uppercase tracking-wider">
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

function Marketing() {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [city, setCity] = useState("");
  const [estimate, setEstimate] = useState<string | null>(null);
  const [tab, setTab] = useState<"social" | "seo" | "ads" | "inf">("social");

  const steps = [
    { icon: Eye, title: t("jr_1_title"), emoji: t("jr_1_emoji"), desc: t("jr_1_desc"), tint: "bg-pink/70" },
    { icon: Heart, title: t("jr_2_title"), emoji: t("jr_2_emoji"), desc: t("jr_2_desc"), tint: "bg-peach/70" },
    { icon: ShoppingBag, title: t("jr_3_title"), emoji: t("jr_3_emoji"), desc: t("jr_3_desc"), tint: "bg-lavender/70" },
    { icon: Bike, title: t("jr_4_title"), emoji: t("jr_4_emoji"), desc: t("jr_4_desc"), tint: "bg-mint/70" },
    { icon: Smile, title: t("jr_5_title"), emoji: t("jr_5_emoji"), desc: t("jr_5_desc"), tint: "bg-pink/70" },
  ];

  const channels = [
    { name: "Shopee", tag: t("buy_shopee_tag"), icon: ShoppingBag, tint: "bg-pink/50", color: "text-[#EE4D2D]" },
    { name: "Tokopedia", tag: t("buy_tokopedia_tag"), icon: ShoppingBag, tint: "bg-mint/50", color: "text-[#03AC0E]" },
    { name: t("nav_home") === "Beranda" ? "Website Resmi" : "Official Website", tag: t("buy_website_tag"), icon: Globe, tint: "bg-lavender/50", color: "text-primary" },
    { name: t("nav_home") === "Beranda" ? "Toko Offline" : "Offline Store", tag: t("buy_offline_tag"), icon: Store, tint: "bg-peach/50", color: "text-foreground" },
  ];

  const couriers = [
    { name: "GoSend Instant", eta: "30–60 min", price: "Rp 15k–30k" },
    { name: "GrabExpress", eta: "30–90 min", price: "Rp 15k–35k" },
    { name: "AnterAja Same Day", eta: "4–6 hours", price: "Rp 20k–40k" },
    { name: "JNE YES (Cold)", eta: "1 day", price: "Rp 35k–60k" },
  ];

  const tabs: Array<{ id: "social" | "seo" | "ads" | "inf"; label: string }> = [
    { id: "social", label: t("digital_tab_social") },
    { id: "seo", label: t("digital_tab_seo") },
    { id: "ads", label: t("digital_tab_ads") },
    { id: "inf", label: t("digital_tab_inf") },
  ];

  const tabContent = useMemo(() => {
    const map = {
      social: { icon: Megaphone, bullets: [t("digital_social_1"), t("digital_social_2"), t("digital_social_3")] },
      seo: { icon: Search, bullets: [t("digital_seo_1"), t("digital_seo_2"), t("digital_seo_3")] },
      ads: { icon: Sparkles, bullets: [t("digital_ads_1"), t("digital_ads_2"), t("digital_ads_3")] },
      inf: { icon: Users, bullets: [t("digital_inf_1"), t("digital_inf_2"), t("digital_inf_3")] },
    };
    return map[tab];
  }, [tab, t]);

  function estimateDelivery() {
    const c = city.trim().toLowerCase();
    if (!c) {
      setEstimate(t("delivery_estimate_default"));
      return;
    }
    const cities: Record<string, string> = {
      jakarta: "30–60 minutes via GoSend / GrabExpress",
      bandung: "1–2 hours via instant courier · same day",
      surabaya: "2–3 hours via instant courier · same day",
      yogyakarta: "Same day via AnterAja Same Day",
      semarang: "Same day delivery available",
      bali: "1 day via JNE YES Cold",
      medan: "1–2 days via JNE YES Cold",
    };
    const key = Object.keys(cities).find((k) => c.includes(k));
    setEstimate(
      key
        ? `${city.trim()}: ${cities[key]}`
        : `${city.trim()}: 1–2 day cold-chain delivery (JNE YES). We're expanding coverage soon!`,
    );
  }

  return (
    <main className="bg-canvas">
      {/* Hero */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-card/80 text-foreground text-xs font-bold uppercase tracking-wider shadow-soft">
            {t("mkt_kicker")}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-foreground">{t("mkt_title")}</h1>
          <p className="text-muted-foreground mt-5 text-lg max-w-2xl mx-auto">{t("mkt_sub")}</p>
        </div>
      </section>

      {/* Customer Journey Stepper */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("journey_kicker")} title={t("journey_title")} sub={t("journey_sub")} />

          {/* Stepper */}
          <div className="relative bg-card/80 backdrop-blur rounded-[2rem] p-6 sm:p-8 shadow-soft border border-border/60">
            <div className="grid grid-cols-5 gap-2 sm:gap-4 relative">
              {/* track */}
              <div className="hidden sm:block absolute top-8 left-[10%] right-[10%] h-1 bg-foreground/10 rounded-full" />
              <div
                className="hidden sm:block absolute top-8 left-[10%] h-1 bg-gradient-to-r from-pink via-peach to-mint rounded-full transition-all duration-500"
                style={{ width: `${(step / (steps.length - 1)) * 80}%` }}
              />
              {steps.map((s, i) => {
                const active = i === step;
                return (
                  <button
                    key={i}
                    onClick={() => setStep(i)}
                    className="relative flex flex-col items-center gap-2 group focus:outline-none"
                    aria-pressed={active}
                  >
                    <div
                      className={`relative h-16 w-16 rounded-2xl ${s.tint} flex items-center justify-center shadow-soft transition-all ${
                        active ? "scale-110 shadow-pop -rotate-3" : "group-hover:scale-105"
                      }`}
                    >
                      <s.icon className="h-7 w-7 text-foreground" />
                      <span className="absolute -top-2 -right-2 text-xl" aria-hidden>
                        {s.emoji}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] sm:text-sm font-bold ${active ? "text-foreground" : "text-foreground/60"}`}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active step description */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-cream to-card border border-border/50">
              <div className="flex items-start gap-4">
                <span className="text-3xl" aria-hidden>
                  {steps[step].emoji}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">{steps[step].title}</h3>
                  <p className="text-foreground/80 mt-2 leading-relaxed">{steps[step].desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Where to Buy */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("buy_kicker")} title={t("buy_title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map((c, i) => (
              <article
                key={i}
                className="group bg-card rounded-[1.75rem] p-6 shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all border border-border/50 flex flex-col"
              >
                <div className={`h-16 w-16 rounded-2xl ${c.tint} flex items-center justify-center shadow-soft group-hover:rotate-[-6deg] transition-transform`}>
                  <c.icon className={`h-8 w-8 ${c.color}`} />
                </div>
                <h3 className="font-display text-xl font-bold mt-5 text-foreground">{c.name}</h3>
                <p className="text-foreground/75 text-sm leading-relaxed mt-2 flex-1">{c.tag}</p>
                <button
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-soft hover:scale-105 transition-transform"
                  type="button"
                >
                  {t("buy_cta")}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Delivery Info */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeader kicker={t("delivery_kicker")} title={t("delivery_title")} />

          <div className="bg-card rounded-[2rem] p-2 shadow-soft border border-border/50 overflow-hidden">
            <div className="rounded-[1.75rem] overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-pink/40">
                  <tr>
                    <th className="px-5 py-4 font-display text-sm font-bold text-foreground">{t("delivery_courier")}</th>
                    <th className="px-5 py-4 font-display text-sm font-bold text-foreground">{t("delivery_eta")}</th>
                    <th className="px-5 py-4 font-display text-sm font-bold text-foreground">{t("delivery_price")}</th>
                  </tr>
                </thead>
                <tbody>
                  {couriers.map((c, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-cream/40"}>
                      <td className="px-5 py-4 text-foreground font-semibold flex items-center gap-2">
                        <Truck className="h-4 w-4 text-foreground/60" />
                        {c.name}
                      </td>
                      <td className="px-5 py-4 text-foreground/80">{c.eta}</td>
                      <td className="px-5 py-4 text-foreground/80">{c.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* City estimator */}
          <div className="mt-8 bg-gradient-to-br from-mint/40 via-cream to-peach/40 rounded-[2rem] p-6 sm:p-8 shadow-soft border border-border/50">
            <label className="block font-bold text-foreground mb-3" htmlFor="city-input">
              {t("delivery_estimate_label")}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="city-input"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && estimateDelivery()}
                placeholder={t("delivery_estimate_placeholder")}
                className="flex-1 rounded-full bg-card border border-border px-5 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                onClick={estimateDelivery}
                type="button"
                className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft hover:scale-105 transition-transform"
              >
                {t("delivery_estimate_button")}
              </button>
            </div>
            <p className="mt-4 text-foreground/80 text-sm leading-relaxed min-h-6">
              {estimate ?? t("delivery_estimate_default")}
            </p>
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Digital Marketing Tabs */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader kicker={t("digital_kicker")} title={t("digital_title")} />

          <div className="flex flex-wrap gap-2 justify-center mb-8" role="tablist">
            {tabs.map((tb) => {
              const active = tab === tb.id;
              return (
                <button
                  key={tb.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(tb.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-pop scale-105"
                      : "bg-card text-foreground/70 hover:bg-pink/40 border border-border/60"
                  }`}
                >
                  {tb.label}
                </button>
              );
            })}
          </div>

          <div className="bg-card rounded-[2rem] p-8 sm:p-10 shadow-soft border border-border/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-pink/70 to-peach/40 flex items-center justify-center shadow-soft">
                <tabContent.icon className="h-7 w-7 text-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                {tabs.find((x) => x.id === tab)?.label}
              </h3>
            </div>
            <ul className="grid sm:grid-cols-3 gap-4">
              {tabContent.bullets.map((b, i) => (
                <li
                  key={i}
                  className="bg-cream/60 rounded-2xl p-5 border border-border/50 flex items-start gap-3"
                >
                  <span className="shrink-0 h-7 w-7 rounded-full bg-mint/80 text-foreground font-bold text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-foreground/85 text-sm leading-relaxed">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
