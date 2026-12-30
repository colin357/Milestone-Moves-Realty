import PageLayout from "@/components/PageLayout";
import { communityDirectory, livingGuides } from "@/data/living-guides";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return livingGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = livingGuides.find((entry) => entry.slug === slug);
  if (!guide) return {};

  return {
    title: `${guide.title} | Milestone Moves Realty Group`,
    description: guide.excerpt,
  };
}

export default async function LivingGuide({ params }: PageProps) {
  const { slug } = await params;
  const guide = livingGuides.find((entry) => entry.slug === slug);
  if (!guide) notFound();

  return (
    <PageLayout
      title={guide.title}
      subtitle={guide.excerpt}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/about/blog" }]}
    >
      <article className="space-y-8 text-[#3d3d3d] leading-relaxed">
        <div>
          <p className="font-semibold text-[#0A7387] mb-3">Freda Hamlett, Milestone Moves Realty Group</p>
          <p className="text-lg whitespace-pre-line">{guide.intro}</p>
        </div>
        {guide.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold text-[#123A5E] mb-3">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{slug === "aging-in-place-safety-doesnt-have-to-look-institutional" && paragraph === "Schedule a consultation with Freda." ? <a href="https://calendar.app.google/VoxDyRahxcUi8Bcr8" className="font-bold text-[#0A7387] underline">{paragraph}</a> : slug === "aging-in-place-is-your-home-ready" && paragraph.includes("schedule a consultation") ? <>{paragraph.split("schedule a consultation")[0]}<a href="https://calendar.app.google/VoxDyRahxcUi8Bcr8" className="font-bold text-[#0A7387] underline">schedule a consultation</a>{paragraph.split("schedule a consultation")[1]}</> : paragraph}</p>)}
          </section>
        ))}
        <div className="flex flex-wrap gap-4 border-y border-gray-200 py-5">
          <Link href={`${communityDirectory}#browse-by-city`} className="font-bold text-[#0A7387] underline">
            Browse 55+ Communities by City
          </Link>
          <Link href="/about/contact-us" className="font-bold text-[#0A7387] underline">
            Talk Through Your Options
          </Link>
        </div>
        <section>
          <h2 className="text-lg font-bold text-[#123A5E] mb-2">Sources</h2>
          <ul className="list-disc pl-5 space-y-2">
            {guide.sources.map(({ label, href }) => (
              <li key={href}><a href={href} className="text-[#0A7387] underline">{label}</a></li>
            ))}
          </ul>
        </section>
      </article>
    </PageLayout>
  );
}
