import PageLayout from "@/components/PageLayout";
import { cityData } from "@/data/cities";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return Object.keys(cityData).map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps) {
  const { city } = await params;
  const data = cityData[city];
  if (!data) return {};
  return {
    title: `${data.name}, NC Real Estate | Milestone Moves Realty Group`,
    description: `Find your next home in ${data.name}, NC with Milestone Moves Realty Group — serving the 55+ community with care and expertise.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const { city } = await params;
  const data = cityData[city];

  if (!data) notFound();

  return (
    <PageLayout
      title={data.name}
      subtitle={`Find your next chapter in ${data.name}, NC`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Explore the Triangle", href: "/" }]}
    >
      <p className="text-[#3d3d3d] leading-relaxed mb-8 text-lg">{data.description}</p>

      <h2 className="text-2xl font-bold text-[#123A5E] mb-4">Why {data.name}?</h2>
      <ul className="space-y-3 mb-10">
        {data.highlights.map((h) => (
          <li key={h} className="flex items-start gap-3">
            <span className="w-6 h-6 bg-[#0A7387] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span className="text-[#3d3d3d]">{h}</span>
          </li>
        ))}
      </ul>

      <section id="communities" aria-labelledby="communities-heading" className="mb-10 scroll-mt-40">
        <h2 id="communities-heading" className="text-2xl font-bold text-[#123A5E] mb-4">
          55+ and Low-Maintenance Communities in {data.name}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {data.communities.map((community) => (
            <li key={community.name} className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="text-lg font-bold text-[#123A5E] mb-2">{community.name}</h3>
              {community.status && <p className="mb-2 font-semibold text-[#0A7387]">{community.status}</p>}
              <p className="text-[#3d3d3d] leading-relaxed">{community.description}</p>
              {community.source && (
                <a href={community.source} className="mt-3 inline-block font-semibold text-[#0A7387] underline">
                  Community details<span className="sr-only"> for {community.name}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="text-[#3d3d3d] mt-4">
          Confirm current age requirements, HOA dues, and amenity access for the home you&apos;re considering.
        </p>
      </section>

      <div className="bg-[#123A5E] text-white rounded-xl p-8 text-center">
        <h3 className="text-xl font-bold mb-3">Interested in {data.name}?</h3>
        <p className="text-gray-200 mb-6">
          Let our team help you explore homes and communities in {data.name} that fit your lifestyle and goals.
        </p>
        <Link href="/about/contact-us" className="inline-block bg-[#0A7387] hover:bg-[#086475] text-white font-bold px-8 py-3 rounded-full transition-colors text-sm tracking-wider">
          CONTACT US
        </Link>
      </div>
    </PageLayout>
  );
}
