import { brand } from "@/content/brand";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { journalPosts } from "@/content/journal";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.tagline} Atlanta-based event planning and production studio (${brand.markets.note}).`,
    "",
    "## Core Pages",
    `- [Home](${siteUrl}/): Studio overview, featured work, and client testimonials`,
    `- [Services](${siteUrl}/services): Event planning packages, timelines, starting investments, and FAQs`,
    `- [Work](${siteUrl}/work): Portfolio of weddings, corporate galas, milestones, and brand activations`,
    `- [About](${siteUrl}/about): Founder story (${brand.founder.name}), team, and studio values`,
    `- [Journal](${siteUrl}/journal): Field notes on event production and vendor sourcing`,
    `- [Contact](${siteUrl}/contact): Event inquiry form (${brand.contact.responseTime})`,
    `- [Full AI Context](${siteUrl}/llms-full.txt): Complete services, FAQs, and case-study summaries`,
    "",
    "## Services",
    ...services.map(
      (s) => `- [${s.title}](${siteUrl}/services#${s.slug}): ${s.summary} (${s.timeline}; ${s.startingInvestment})`,
    ),
    "",
    "## Featured Case Studies",
    ...projects.map((p) => `- [${p.eventType} — ${p.resultLine}](${siteUrl}/work/${p.slug}): ${p.narrative[0]}`),
    "",
    "## Journal",
    ...journalPosts.map((post) => `- [${post.title}](${siteUrl}/journal/${post.slug}): ${post.excerpt}`),
    "",
    "## Contact",
    `- Email: ${brand.contact.email}`,
    `- Phone: ${brand.contact.phone}`,
    `- Location: ${brand.markets.primary} (${brand.markets.note})`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
