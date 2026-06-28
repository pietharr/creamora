import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronDown,
  Star,
  AlertCircle,
  Camera,
  ClipboardCheck,
  Gift,
  RefreshCw,
  Wallet,
  Ticket,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/aftersales")({
  head: () => ({
    meta: [
      { title: "After-Sales Services — Creamora" },
      { name: "description", content: "FAQ, complaint form, warranty flow, and service recovery — Creamora takes care of you after every order." },
      { property: "og:title", content: "After-Sales Services — Creamora" },
      { property: "og:description", content: "Sweet support after every Creamora order." },
    ],
    links: [{ rel: "canonical", href: "/aftersales" }],
  }),
  component: AfterSales,
});

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <span className="inline-block px-4 py-1.5 rounded-full bg-mint/70 text-foreground text-xs font-bold uppercase tracking-wider">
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

function AfterSales() {
  const { t } = useI18n();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", order: "", category: "wrong", message: "" });

  const faqs = [
    { q: t("faq_q1"), a: t("faq_a1") },
    { q: t("faq_q2"), a: t("faq_a2") },
    { q: t("faq_q3"), a: t("faq_a3") },
    { q: t("faq_q4"), a: t("faq_a4") },
    { q: t("faq_q5"), a: t("faq_a5") },
    { q: t("faq_q6"), a: t("faq_a6") },
  ];

  const warranty = [
    { icon: AlertCircle, title: t("wr_1_title"), desc: t("wr_1_desc"), tint: "bg-pink/70" },
    { icon: Camera, title: t("wr_2_title"), desc: t("wr_2_desc"), tint: "bg-peach/70" },
    { icon: ClipboardCheck, title: t("wr_3_title"), desc: t("wr_3_desc"), tint: "bg-lavender/70" },
    { icon: Gift, title: t("wr_4_title"), desc: t("wr_4_desc"), tint: "bg-mint/70" },
  ];

  const recovery = [
    { icon: Wallet, title: t("sr_1_title"), desc: t("sr_1_desc"), tint: "from-pink/70 to-pink/20", chip: "bg-pink/80" },
    { icon: RefreshCw, title: t("sr_2_title"), desc: t("sr_2_desc"), tint: "from-mint/70 to-mint/20", chip: "bg-mint/80" },
    { icon: Ticket, title: t("sr_3_title"), desc: t("sr_3_desc"), tint: "from-lavender/70 to-lavender/20", chip: "bg-lavender/80" },
  ];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="bg-canvas">
      {/* Hero */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-card/80 text-foreground text-xs font-bold uppercase tracking-wider shadow-soft">
            {t("as_kicker")}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-foreground">{t("as_title")}</h1>
          <p className="text-muted-foreground mt-5 text-lg max-w-2xl mx-auto">{t("as_sub")}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader kicker={t("faq_kicker")} title={t("faq_title")} />
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={i}
                  className={`bg-card rounded-2xl border border-border/60 shadow-soft overflow-hidden transition-all ${
                    open ? "shadow-pop" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-foreground">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-foreground/60 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-foreground/80 leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Complaint & Feedback */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader kicker={t("cf_kicker")} title={t("cf_title")} sub={t("cf_sub")} />

          {submitted ? (
            <div className="bg-gradient-to-br from-mint/50 via-cream to-pink/40 rounded-[2rem] p-10 shadow-pop border border-border/60 text-center">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-card flex items-center justify-center shadow-soft">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold mt-5 text-foreground">{t("cf_thanks_title")}</h3>
              <p className="text-foreground/80 mt-3 leading-relaxed">{t("cf_thanks_body")}</p>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="bg-card rounded-[2rem] p-6 sm:p-8 shadow-soft border border-border/60 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t("cf_name")}>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl bg-cream/60 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </Field>
                <Field label={t("cf_email")}>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl bg-cream/60 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t("cf_order")}>
                  <input
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    placeholder="CRM-XXXXXX"
                    className="w-full rounded-2xl bg-cream/60 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </Field>
                <Field label={t("cf_category")}>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-2xl bg-cream/60 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option value="wrong">{t("cf_cat_wrong")}</option>
                    <option value="melted">{t("cf_cat_melted")}</option>
                    <option value="late">{t("cf_cat_late")}</option>
                    <option value="other">{t("cf_cat_other")}</option>
                  </select>
                </Field>
              </div>
              <Field label={t("cf_rating")}>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`${n} stars`}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-7 w-7 ${n <= rating ? "fill-peach text-peach" : "text-foreground/20"}`}
                      />
                    </button>
                  ))}
                </div>
              </Field>
              <Field label={t("cf_message")}>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-2xl bg-cream/60 border border-border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                />
              </Field>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft hover:scale-105 transition-transform"
              >
                {t("cf_submit")}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </section>

      <SoftDivider />

      {/* Warranty Flow */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader kicker={t("warranty_kicker")} title={t("warranty_title")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {warranty.map((w, i) => (
              <article
                key={i}
                className="relative bg-card rounded-[1.75rem] p-6 shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all border border-border/50"
              >
                <span className="absolute -top-3 -left-3 h-9 w-9 rounded-full bg-card border border-border shadow-soft flex items-center justify-center font-display text-sm font-bold text-foreground">
                  {i + 1}
                </span>
                <div className={`h-14 w-14 rounded-2xl ${w.tint} flex items-center justify-center shadow-soft`}>
                  <w.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-lg font-bold mt-4 text-foreground">{w.title}</h3>
                <p className="text-foreground/75 text-sm leading-relaxed mt-2">{w.desc}</p>
                {i < warranty.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-5 h-5 w-5 text-foreground/30 -translate-y-1/2" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <SoftDivider />

      {/* Service Recovery */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader kicker={t("sr_kicker")} title={t("sr_title")} />
          <div className="grid sm:grid-cols-3 gap-6">
            {recovery.map((r, i) => (
              <article
                key={i}
                className="group relative bg-card rounded-[2rem] p-7 shadow-soft hover:shadow-pop hover:-translate-y-2 transition-all border border-border/50 overflow-hidden flex flex-col"
              >
                <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${r.tint} opacity-80`} />
                <div className="relative">
                  <div className={`h-16 w-16 rounded-2xl ${r.chip} flex items-center justify-center shadow-soft group-hover:rotate-[-6deg] transition-transform`}>
                    <r.icon className="h-8 w-8 text-foreground" />
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-mint" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-foreground/60">
                      Guaranteed
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold mt-2 text-foreground">{r.title}</h3>
                  <p className="text-foreground/80 mt-2 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-bold text-foreground mb-2">{label}</span>
      {children}
    </label>
  );
}
