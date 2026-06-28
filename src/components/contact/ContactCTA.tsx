import ContactForm from "./ContactForm";
import SocialBlock from "./SocialBlock";
import CTAButtons from "./CTAButtons";
import BusinessInfo from "./BusinessInfo";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 sm:px-6 py-20"
    >
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-sm font-bold uppercase tracking-wider text-primary">
          Contact & Community
        </span>

        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">
          We'd Love to Hear From You 🍦
        </h2>

        <p className="mt-4 text-muted-foreground">
          Have a question, feedback, or just craving some delicious ice cream?
          Reach out to us anytime!
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <BusinessInfo />
      </div>

      <div className="mt-14">
        <SocialBlock />
      </div>

      <div className="mt-14">
        <CTAButtons />
      </div>
    </section>
  );
}