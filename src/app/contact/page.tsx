import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ContactForm } from "./contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with ADMARA STUDIO. Share your vision and let's create together.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Tell us about your project, your vision, and what you'd like to explore together."
      />

      <section className="py-24 px-6 bg-admara-black min-h-[80vh]">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <ScrollReveal>
              <div>
                <h2 className="font-display text-3xl font-light italic mb-8">
                  Let's talk
                </h2>
                <div className="space-y-8">
                  <div>
                    <p className="eyebrow text-admara-champagne mb-2">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-body text-lg text-admara-ivory hover:text-admara-champagne transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <div>
                    <p className="eyebrow text-admara-champagne mb-2">Location</p>
                    <p className="font-body text-admara-ivory/80">{siteConfig.location}</p>
                    <p className="font-body text-admara-ivory/60 text-sm">
                      {siteConfig.operatingScope}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
