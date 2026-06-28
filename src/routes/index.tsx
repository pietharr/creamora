import { useState, ChangeEvent, FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  IceCream,
  Cookie,
  Camera,
  Heart,
  Check,
  MapPin,
  Clock3,
  Mail,
  Phone,
  Send,
  Instagram,
  Music2,
  Youtube,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import heroCup from "@/assets/hero-cup.png";
import strawberry from "@/assets/strawberry.jpg";
import vanilla from "@/assets/vanilla.jpg";
import mango from "@/assets/mango.jpg";
import matcha from "@/assets/matcha.jpg";
import chocolate from "@/assets/chocolate.jpg";
import blueberry from "@/assets/blueberry.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creamora — A Cup Full of Sweet Surprises" },
      {
        name: "description",
        content: "Mini one-bite ice cream treats on crispy biscuit sticks. Don't pick a flavor — pick all of them.",
      },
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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const [following, setFollowing] = useState({
    instagram: false,
    tiktok: false,
    twitter: false,
    youtube: false,
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      message: "",
    };

    let valid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      setSubmitted(true);
    }
  };

  const handleFollow = (platform: keyof typeof following) => {
    setFollowing((prev) => ({
      ...prev,
      [platform]: true,
    }));
  };
  const socialPlatforms = [
    {
      key: "instagram",
      name: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
    },
    {
      key: "tiktok",
      name: "TikTok",
      icon: <Music2 className="w-6 h-6" />,
    },
    {
      key: "twitter",
      name: "Twitter / X",
      icon: <span className="text-xl font-bold">𝕏</span>,
    },
    {
      key: "youtube",
      name: "YouTube",
      icon: <Youtube className="w-6 h-6" />,
    },
  ] as const;
  const ctaButtons = [
    {
      title: "🛒 Order Now",
      color: "bg-peach hover:brightness-95",
    },
    {
      title: "💌 Join Our Community",
      color: "bg-pink hover:brightness-95",
    },
    {
      title: "🍦 Try Our Product",
      color: "bg-mint hover:brightness-95",
    },
  ];
  const businessInfo = [
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      text: "Jl. Es Krim No. 12, Kebayoran Baru, Jakarta Selatan 12110",
    },
    {
      icon: <Clock3 className="w-5 h-5 text-primary" />,
      text: "Senin – Minggu, 09.00 – 21.00 WIB",
    },
    {
      icon: <Mail className="w-5 h-5 text-primary" />,
      text: "hello@creamora.id",
    },
    {
      icon: <Phone className="w-5 h-5 text-primary" />,
      text: "+62 812-3456-7890",
    },
  ];
  const pricingPlans = [
    {
      title: "1 Cup",
      price: "Rp18.000",
      badge: "",
      featured: false,
    },
    {
      title: "3 Cups",
      price: "Rp50.000",
      badge: "Save Rp4.000",
      featured: true,
    },
  ];
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <span aria-hidden className="absolute top-20 left-[8%] h-3 w-3 rounded-full bg-pink animate-float" />
        <span aria-hidden className="absolute top-40 right-[12%] h-4 w-4 rounded-full bg-lavender animate-float-slow" />
        <span
          aria-hidden
          className="absolute bottom-24 left-[20%] h-2.5 w-2.5 rounded-full bg-mint animate-float-slow"
        />
        <span aria-hidden className="absolute top-60 left-[55%] h-2 w-2 rounded-full bg-peach animate-float" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-20 pb-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {t("hero_tag")}
            </span>
            <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              {t("hero_title_a")} <span className="text-primary">{t("hero_title_b")}</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#flavors"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop hover:scale-105 transition-transform"
              >
                {t("hero_cta_primary")}{" "}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-6 py-3 font-bold text-foreground hover:bg-pink/30 transition-colors"
              >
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
          <span className="inline-block bg-pink px-4 py-2 rounded-full text-sm font-semibold mb-4">{t("features_kicker")}</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">{t("features_title")}</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: IceCream, title: t("feat_1_title"), desc: t("feat_1_desc"), bg: "bg-pink/50" },
            { icon: Cookie, title: t("feat_2_title"), desc: t("feat_2_desc"), bg: "bg-peach/50" },
            { icon: Sparkles, title: t("feat_3_title"), desc: t("feat_3_desc"), bg: "bg-mint/60" },
            { icon: Camera, title: t("feat_4_title"), desc: t("feat_4_desc"), bg: "bg-lavender/60" },
          ].map((f, i) => (
            <div
              key={i}
              className="group bg-card rounded-3xl p-6 border border-border shadow-soft hover:shadow-pop hover:-translate-y-1 transition-all"
            >
              <div
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${f.bg} group-hover:rotate-6 transition-transform`}
              >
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
          <span className="inline-block bg-pink px-4 py-2 rounded-full text-sm font-semibold mb-4">{t("flavors_kicker")}</span>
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

      {/* ================= PRICING ================= */}

      <section id="pricing" className="py-24">

        <div className="container mx-auto px-6">

          <div className="text-center mb-14">

            <span className="inline-block bg-pink px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Price
            </span>

            <h2 className="mt-6 text-5xl font-display font-bold">
              Sweet Deals For Everyone 🍦
            </h2>

            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Enjoy your favorite Creamora flavors at delightful prices.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            {pricingPlans.map((plan) => (

              <div
                key={plan.title}
                className={`
            rounded-4xl
            shadow-soft
            p-10
            transition-all
            duration-300
            hover:-translate-y-2
            ${plan.featured
                    ? "bg-primary text-primary-foreground scale-105"
                    : "bg-card"
                  }
          `}
              >

                {plan.badge && (

                  <span className="inline-block mb-6 rounded-full bg-peach px-4 py-1 text-sm font-bold text-primary">

                    {plan.badge}

                  </span>

                )}

                <h3 className="text-3xl font-bold mb-4">

                  {plan.title}

                </h3>

                <p className="text-5xl font-display font-bold mb-6">

                  {plan.price}

                </p>

                <p
                  className={
                    plan.featured
                      ? "text-primary-foreground/90"
                      : "text-muted-foreground"
                  }
                >
                  Perfect for sharing sweet moments with friends and family.
                </p>

              </div>

            ))}

          </div>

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
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-3deg mt-6">
                <img src={matcha} alt="Matcha" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft rotate-[5deg]">
                <img src={blueberry} alt="Blueberry" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-soft -rotate-3 mt-6">
                <img src={mango} alt="Mango" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
            <Heart className="absolute -top-6 -right-2 h-12 w-12 text-pink fill-pink animate-float" />
          </div>
        </div>
      </section>
      
      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 bg-linear-to-b from-background to-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <span className="inline-block bg-pink px-4 py-2 rounded-full text-sm font-semibold mb-4">Contact Us</span>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">We'd Love to Hear From You 🍦</h2>

            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have questions, suggestions, or just want to say hello? Send us a message and our team will get back to
              you soon.
            </p>
          </div>

          {submitted ? (
            /* SUCCESS CARD (Tahap 5 nanti) */
            <div className="max-w-2xl mx-auto bg-card rounded-4xl shadow-soft p-10 text-center">
              <div className="w-24 h-24 rounded-full bg-mint flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-green-700" />
              </div>

              <h3 className="text-3xl font-bold mb-4">Thanks, {formData.name}! 🍦</h3>

              <p className="text-lg text-muted-foreground">We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-card rounded-4xl shadow-soft p-8 space-y-6">
              {/* Full Name */}

              <div>
                <label className="block font-semibold mb-2">Full Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
              </div>

              {/* Email */}

              <div>
                <label className="block font-semibold mb-2">Email</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
              </div>

              {/* Phone */}

              <div>
                <label className="block font-semibold mb-2">Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+62..."
                  className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone}</p>}
              </div>

              {/* Message */}

              <div>
                <label className="block font-semibold mb-2">Message</label>

                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-primary"
                />

                {errors.message && <p className="text-red-500 text-sm mt-2">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:brightness-95 text-white font-semibold py-4 rounded-2xl transition-all duration-300"
              >
                Send Message 🍦
              </button>
            </form>
          )}
          {/* Social Media */}

          <div className="mt-20">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold mb-3">Stay Connected 🍨</h3>

              <p className="text-muted-foreground">Follow Creamora and never miss our newest flavors.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {socialPlatforms.map((social) => (
                <div
                  key={social.key}
                  className="bg-card rounded-4xl shadow-soft p-6 text-center transition-all duration-300 hover:scale-105"
                >
                  <div className="flex justify-center mb-4 text-primary">{social.icon}</div>

                  <h4 className="font-bold text-lg">{social.name}</h4>

                  <p className="text-muted-foreground mb-6">@creamora.id</p>

                  <button
                    onClick={() => handleFollow(social.key)}
                    className={`w-full rounded-xl py-3 font-semibold transition-all duration-300 ${following[social.key] ? "bg-green-500 text-white" : "bg-primary text-white hover:brightness-95"
                      }`}
                  >
                    {following[social.key] ? "Following ✓" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          </div>
          {/* CTA Section */}

          <div className="mt-20">
            <div className="bg-linear-to-r from-pink via-peach to-mint rounded-4xl shadow-soft p-10">
              <h3 className="text-3xl md:text-4xl font-bold text-center mb-8">Ready to fall in love with ice cream?</h3>

              <div className="flex flex-col md:flex-row gap-5 justify-center">
                {ctaButtons.map((button) => (
                  <a
                    key={button.title}
                    href="#"
                    className={`
            ${button.color}
            flex-1
            text-center
            text-white
            font-semibold
            py-4
            px-6
            rounded-2xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-xl
            shadow-lg
          `}
                  >
                    {button.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* ================= BUSINESS INFO ================= */}

          <div className="mt-20">
            <div className="grid lg:grid-cols-2 gap-10">
              {/* Info Card */}

              <div className="bg-card rounded-4xl shadow-soft p-8">
                <h3 className="text-3xl font-bold mb-8">Visit Creamora 🍦</h3>

                <div className="space-y-6">
                  {businessInfo.map((item, index) => (
                    <div key={index} className="flex items-center gap-5">
                      <div className="bg-pink rounded-full w-14 h-14 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>

                      <p className="text-lg leading-none">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fake Map */}

              <div
                className="
        rounded-4xl
        shadow-soft
        bg-muted
        min-h-350px
        flex
        items-center
        justify-center
        border-2
        border-dashed
        border-primary/30
      "
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">📍</div>

                  <h4 className="text-2xl font-bold mb-2">Temukan Kami di Sini</h4>

                  <p className="text-muted-foreground">Static Map Placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
