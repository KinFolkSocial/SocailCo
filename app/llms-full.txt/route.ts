import { brand } from "@/content/brand";
import { services } from "@/content/services";
import { faqs } from "@/content/faqs";
import { projects } from "@/content/projects";
import { journalPosts } from "@/content/journal";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const sections: string[] = [
    `# ${brand.name}`,
    "",
    `${brand.tagline}`,
    "",
    `- **Primary Market:** ${brand.markets.primary} (${brand.markets.note})`,
    `- **Founder:** ${brand.founder.name}, ${brand.founder.title}`,
    `- **Specialties:** ${brand.eventTypes.join(", ")}`,
    `- **Email:** ${brand.contact.email}`,
    `- **Phone:** ${brand.contact.phone}`,
    `- **Response Time:** ${brand.contact.responseTime}`,
    `- **Website:** ${siteUrl}`,
    "",
    "## Services & Starting Investments",
    "",
    ...services.flatMap((s) => [
      `### ${s.title}`,
      `${s.summary}`,
      `- **Timeline:** ${s.timeline}`,
      `- **Investment:** ${s.startingInvestment}`,
      `- **Included:** ${s.included.join(", ")}`,
      `- **URL:** ${siteUrl}/services#${s.slug}`,
      "",
    ]),
    "## Frequently Asked Questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Case Studies",
    "",
    ...projects.flatMap((p) => [
      `### ${p.eventType} — ${p.resultLine} (${p.year})`,
      `- **Location:** ${p.location} (${p.venue})`,
      `- **Guests:** ${p.guestCount}`,
      `- **Services Delivered:** ${p.servicesDelivered.join(", ")}`,
      `- **Summary:** ${p.narrative[0]}`,
      `- **URL:** ${siteUrl}/work/${p.slug}`,
      "",
    ]),
    "## Journal Articles",
    "",
    ...journalPosts.map(
      (post) => `- **${post.title}** (${post.date}): ${post.excerpt} — ${siteUrl}/journal/${post.slug}`,
    ),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
