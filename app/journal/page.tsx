import type { Metadata } from "next";
import { JournalIndexGrid } from "@/components/journal/JournalIndexGrid";
import { journalPosts } from "@/content/journal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

const journalTitle = "Journal";
const journalDescription = "Notes from the field — event planning process, vendor sourcing, and craft.";

export const metadata: Metadata = {
  title: journalTitle,
  description: journalDescription,
  alternates: { canonical: "/journal" },
  openGraph: { title: journalTitle, description: journalDescription, url: "/journal" },
  twitter: { title: journalTitle, description: journalDescription },
};

export default function JournalPage() {
  return (
    <div className="px-6 pt-32 pb-24 sm:px-10 lg:px-16 lg:pb-32">
      <JsonLd
        data={collectionPageJsonLd({
          name: journalTitle,
          description: journalDescription,
          path: "/journal",
          items: journalPosts.map((post) => ({
            name: post.title,
            path: `/journal/${post.slug}`,
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
        ])}
      />
      <h1 className="font-display text-display-1 uppercase leading-[0.85]">Journal</h1>
      <p className="mt-6 max-w-[62ch] font-body text-body-lg text-smoke">
        Notes from the field — how we plan, who we work with, and why we do it the way we do.
      </p>

      <div className="mt-16">
        <JournalIndexGrid />
      </div>
    </div>
  );
}
