import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import rafidahImg from "@/assets/team/rafidah.jpeg";
import naylaImg from "@/assets/team/nayla.jpeg";
import marishaImg from "@/assets/team/marisha.jpeg";
import nailaImg from "@/assets/team/naila.jpeg";
import bellaImg from "@/assets/team/bella.jpeg";
import nisahImg from "@/assets/team/nisah.jpeg";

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
  const teamMembers = [
    {
      image: rafidahImg,
      name: "Rafidah Gadina Hafshoh",
      position: "CEO (Chief Executive Officer)",
      description:
        "Leads Creamora's vision and long-term strategy while ensuring every scoop reflects our commitment to quality, creativity, and customer happiness.",
    },
    {
      image: naylaImg,
      name: "Nayla Rmandhani",
      position: "CIO (Chief Information Officer)",
      description:
        "Manages information systems and digital innovation to support efficient business operations and enhance customer experiences.",
    },
    {
      image: marishaImg,
      name: "Marisha Ulfa",
      position: "COO (Chief Operating Officer)",
      description:
        "Oversees daily operations, ensuring every Creamora product is prepared and delivered with consistency, care, and excellence.",
    },
    {
      image: nailaImg,
      name: "Naila Syabilla",
      position: "CFO (Chief Financial Officer)",
      description:
        "Handles financial planning and budgeting to support sustainable growth while maintaining Creamora's premium quality.",
    },
    {
      image: bellaImg,
      name: "Bella Rahma Putri",
      position: "CMO (Chief Marketing Officer)",
      description:
        "Builds creative marketing campaigns and strengthens the Creamora brand through engaging storytelling and customer engagement.",
    },
    {
      image: nisahImg,
      name: "Nisah Awalia",
      position: "CTO (Chief Transformation Officer)",
      description:
        "Drives business transformation and innovation by improving processes, adopting new technologies, and supporting continuous growth.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-linear-to-b from-background via-pink/10 to-background">
      <div className="container mx-auto max-w-7xl">

        {/* Header */}

        <div className="text-center mb-16">

          <span className="inline-flex items-center gap-2 rounded-full bg-pink/60 px-5 py-2 text-sm font-bold text-primary">
            <Sparkles className="w-4 h-4" />
            {t("nav_team")}
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-display font-bold">
            Meet Our Sweet Team 🍦
          </h1>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-muted-foreground">
            Behind every scoop of Creamora is a passionate team dedicated to
            creating memorable moments through delicious flavors, thoughtful
            innovation, and exceptional customer experiences.
          </p>

        </div>

        {/* Team Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {teamMembers.map((member) => (

            <div
              key={member.name}
              className="
              group
              relative
              overflow-hidden
              rounded-4xl
              bg-linear-to-br
             from-white
             via-pink/10
             to-peach/20
             p-8
             text-center
             shadow-soft
             border
             border-pink/20
             transition-all
             duration-500
             hover:-translate-y-3
             hover:shadow-2xl
             hover:border-primary/40"
            >

              {/* Decorative Blur */}

              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-pink/20 blur-3xl opacity-60 group-hover:scale-125 transition-transform duration-500" />

              <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-mint/20 blur-3xl opacity-60 group-hover:scale-125 transition-transform duration-500" />

              <div className="relative z-10">

                <div className="mx-auto w-44 h-44 rounded-full bg-linear-to-r from-pink via-peach to-mint p-1 shadow-xl">

                  <img
                    src={member.image}
                    alt={member.name}
                    className="
                    w-full
                    h-full
                    rounded-full
                    object-cover
                    border-4
                   border-white
                   transition-all
                   duration-500
                   group-hover:scale-105"
                  />

                </div>

              </div>

              <h3 className="relative z-10 mt-7 text-2xl font-display font-bold">
                {member.name}
              </h3>

              <p className="relative z-10 mt-2 inline-block rounded-full bg-pink/40 px-4 py-1 text-sm font-bold text-primary">
                {member.position}
              </p>

              <p className="relative z-10 mt-6 leading-7 text-muted-foreground">
                {member.description}
              </p>

            </div>

          ))}

        </div>

        {/* Closing */}

        <div className="mt-24 max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Together We Create Sweet Surprises
          </h2>

          <p className="text-lg text-muted-foreground leading-8">
            At Creamora, every scoop is the result of collaboration across every
            part of our team. From innovation and daily operations to marketing,
            finance, technology, and customer experience, each member contributes
            their expertise to deliver premium ice cream, memorable moments, and
            continuous innovation that brings joy to every customer.
          </p>

        </div>
      </div>
    </section>
  );
}
