import type { Metadata } from "next";
import { WorkIndexGrid } from "@/components/work/WorkIndexGrid";
import { projects } from "@/content/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

const workTitle = "Work";
const workDescription =
  "Case studies across luxury weddings, corporate galas, milestone celebrations, and brand activations.";

export const metadata: Metadata = {
  title: workTitle,
  description: workDescription,
  alternates: { canonical: "/work" },
  openGraph: { title: workTitle, description: workDescription, url: "/work" },
  twitter: { title: workTitle, description: workDescription },
};

export default function WorkPage() {
  return (
    <div className="px-6 pt-32 pb-24 sm:px-10 lg:px-16 lg:pb-32">
      <JsonLd
        data={collectionPageJsonLd({
          name: workTitle,
          description: workDescription,
          path: "/work",
          items: projects.map((p) => ({
            name: `${p.eventType} — ${p.resultLine}`,
            path: `/work/${p.slug}`,
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <h1 className="font-display text-display-1 uppercase leading-[0.85]">Work</h1>
      <p className="mt-6 max-w-[62ch] font-body text-body-lg text-smoke">
        Six case studies across luxury weddings, corporate galas, milestone celebrations, and brand activations.
      </p>

      <div className="mt-16">
        <WorkIndexGrid />
      </div>
    </div>
  );
}
