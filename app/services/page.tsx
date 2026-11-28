import type { Metadata } from "next";
import { services } from "@/content/services";
import { faqs } from "@/content/faqs";
import { ServiceSection } from "@/components/services/ServiceSection";
import { Process } from "@/components/sections/Process";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, servicesCatalogJsonLd } from "@/lib/seo";

const servicesTitle = "Services";
const servicesDescription =
  "Full planning, month-of coordination, corporate activations, milestone celebrations, and design-only styling in Atlanta and nationwide.";

export const metadata: Metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: { canonical: "/services" },
  openGraph: { title: servicesTitle, description: servicesDescription, url: "/services" },
  twitter: { title: servicesTitle, description: servicesDescription },
};

export default function ServicesPage() {
  return (
    <div>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={servicesCatalogJsonLd(services)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <div className="px-6 pt-32 pb-16 sm:px-10 lg:px-16">
        <h1 className="font-display text-display-1 uppercase leading-[0.85]">Services</h1>
        <p className="mt-6 max-w-[62ch] font-body text-body-lg text-smoke">
          Five ways to work with us, from full planning to design-only styling. Every engagement
          starts with the same discovery conversation — see the process below.
        </p>
      </div>

      <div>
        {services.map((service, index) => (
          <ServiceSection key={service.slug} service={service} index={index} />
        ))}
      </div>

      <section className="border-t border-smoke/20 px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <h2 className="font-display text-display-2 uppercase">Questions</h2>
        <div className="mt-12 max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </section>

      <Process />
    </div>
  );
}
