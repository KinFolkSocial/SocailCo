import { brand } from "@/content/brand";
import type { Project } from "@/content/projects";
import type { Faq } from "@/content/faqs";
import type { Service } from "@/content/services";
import type { JournalPost } from "@/content/journal";

export const siteUrl = `https://${brand.domain}`;

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

/**
 * Sitewide Organization + LocalBusiness + ProfessionalService node.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": organizationId,
    name: brand.name,
    legalName: brand.legalName,
    url: siteUrl,
    description: `${brand.tagline} ${brand.name} is an Atlanta-based event planning and production studio specializing in ${brand.eventTypes.join(", ").toLowerCase()}.`,
    email: brand.contact.email,
    telephone: brand.contact.phone,
    founder: {
      "@type": "Person",
      name: brand.founder.name,
      jobTitle: brand.founder.title,
    },
    areaServed: [
      { "@type": "City", name: "Atlanta", containedInPlace: { "@type": "State", name: "Georgia" } },
      { "@type": "Country", name: "United States" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Atlanta",
      addressRegion: "GA",
      addressCountry: "US",
    },
    knowsAbout: brand.eventTypes,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: brand.contact.email,
      telephone: brand.contact.phone,
      areaServed: "US",
      availableLanguage: "English",
    },
    sameAs: [brand.social.instagram, brand.social.pinterest, brand.social.tiktok],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: brand.name,
    url: siteUrl,
    description: brand.tagline,
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function servicesCatalogJsonLd(items: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Event Planning & Production",
    provider: { "@id": organizationId },
    areaServed: "Atlanta, GA and Nationwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${brand.name} Services`,
      itemListElement: items.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: absoluteUrl(`/services#${service.slug}`),
        },
      })),
    },
  };
}

export function collectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: opts.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function caseStudyJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.eventType} — ${project.resultLine}`,
    description: project.narrative[0],
    image: absoluteUrl(project.cover),
    url: absoluteUrl(`/work/${project.slug}`),
    datePublished: String(project.year),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    about: project.eventType,
    locationCreated: project.location,
  };
}

export function articleJsonLd(post: JournalPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.cover),
    datePublished: post.date,
    mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    articleSection: post.category,
  };
}

export function faqPageJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
