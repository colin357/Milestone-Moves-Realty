import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import {
  assistanceResources,
  localOffersToAskAbout,
  savingsCategories,
  savingsReviewedOn,
  type SavingsEntry,
} from "@/data/senior-discounts";

export const metadata: Metadata = {
  title: "Senior Discounts | Milestone Moves Realty Group",
  description:
    "Senior discounts for Triangle-area adults: grocery, restaurant, shopping, travel, and recreation savings with age requirements, offer details, and source links.",
};

function SavingsCard({
  entry,
  sourceLabel = "Offer details",
}: {
  entry: SavingsEntry;
  sourceLabel?: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#123A5E]">{entry.name}</h3>
      <p className="mt-2 text-base font-semibold text-[#0A7387]">{entry.eligibility}</p>
      <p className="mt-3 text-base font-semibold leading-relaxed text-[#3d3d3d]">{entry.offer}</p>
      <p className="mt-2 text-base leading-relaxed text-[#3d3d3d]">{entry.details}</p>
      <a
        href={entry.source}
        className="mt-4 inline-flex min-h-11 items-center self-start font-semibold text-[#0A7387] underline underline-offset-4 hover:text-[#123A5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A7387]"
        aria-label={`${entry.name}: ${sourceLabel}`}
      >
        {sourceLabel}
      </a>
    </article>
  );
}

export default function SeniorDiscounts() {
  const sectionLinks = [
    ...savingsCategories.map(({ id, title }) => ({ id, title })),
    { id: "ask-locally", title: "Ask Your Location" },
    { id: "assistance", title: "Other Savings & Assistance" },
  ];

  return (
    <PageLayout
      title="Senior Discounts"
      subtitle="Everyday savings for older adults in the Triangle, with the details that matter."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "55+ Options", href: "/55-plus-options/simplified-living-communities" },
      ]}
    >
      <p className="mb-3 text-base font-semibold text-[#0A7387]">
        Offers and resources last reviewed <time dateTime={savingsReviewedOn}>December 8, 2026</time>
      </p>
      <p className="mb-6 text-lg leading-relaxed text-[#3d3d3d]">
        A little savings on groceries, dinner, or a weekend away can add up. Age requirements vary, and
        some offers require a membership or a particular shopping day. Here are published offers worth
        checking, along with the details to help you use them.
      </p>

      <aside className="mb-8 rounded-xl border border-[#0A7387] bg-[#f0fafd] p-6" aria-labelledby="before-you-pay">
        <h2 id="before-you-pay" className="mb-3 text-xl font-bold text-[#123A5E]">Ask before you pay</h2>
        <p className="mb-3 text-base leading-relaxed text-[#3d3d3d]">
          A simple “Do you offer a senior discount, and what are the requirements?” is a good place to
          start. You have earned the years. You might as well ask about the perks.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[#3d3d3d]">
          <li>Bring photo ID and any required membership or rewards card.</li>
          <li>Confirm the age, day, location, exclusions, and how to claim the offer.</li>
          <li>Compare the final price with coupons, regular promotions, and other available rates.</li>
        </ul>
      </aside>

      <nav aria-label="Savings categories" className="mb-10 flex flex-wrap gap-3">
        {sectionLinks.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            className="inline-flex min-h-11 items-center rounded-lg border border-[#0A7387] px-4 py-2 text-base font-semibold text-[#0A7387] hover:bg-[#f0fafd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A7387]"
          >
            {title}
          </a>
        ))}
      </nav>

      {savingsCategories.map(({ id, title, entries }) => (
        <section key={id} aria-labelledby={id} className="mb-12">
          <h2 id={id} className="mb-5 scroll-mt-28 border-b border-[#0A7387] pb-3 text-2xl font-bold text-[#123A5E]">
            {title}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {entries.map((entry) => <SavingsCard key={entry.name} entry={entry} />)}
          </div>
          {id === "groceries" && (
            <p className="mt-5 text-base leading-relaxed text-[#3d3d3d]">
              <strong>A grocery-list correction:</strong> Food Lion told AARP it does not offer a
              senior discount. The widely shared “60% off on Mondays” claim should not guide your
              shopping plans.{" "}
              <a
                href="https://www.aarp.org/money/personal-finance/supermarket-senior-discounts/"
                className="font-semibold text-[#0A7387] underline underline-offset-4"
              >
                Read AARP’s report
              </a>.
            </p>
          )}
        </section>
      ))}

      <section aria-labelledby="ask-locally" className="mb-12">
        <h2 id="ask-locally" className="mb-4 scroll-mt-28 text-2xl font-bold text-[#123A5E]">Ask Your Location</h2>
        <p className="mb-5 text-base leading-relaxed text-[#3d3d3d]">
          Confirm any offer at these locations before ordering or shopping. The age requirement,
          amount, and availability can depend on the individual location.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {localOffersToAskAbout.map((entry) => (
            <SavingsCard key={entry.name} entry={entry} sourceLabel="Policy or local information" />
          ))}
        </div>
      </section>

      <section aria-labelledby="assistance" className="mb-12">
        <h2 id="assistance" className="mb-4 scroll-mt-28 text-2xl font-bold text-[#123A5E]">Other Savings & Assistance</h2>
        <p className="mb-5 text-base leading-relaxed text-[#3d3d3d]">
          These resources have their own eligibility rules. Some are available at any age; others
          depend on income, disability, homeownership, or Medicare eligibility. Check the current
          program requirements before applying.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {assistanceResources.map((entry) => (
            <SavingsCard key={entry.name} entry={entry} sourceLabel="Eligibility and program details" />
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-[#0A7387] bg-[#f0fafd] p-6">
        <p className="text-base leading-relaxed text-[#3d3d3d]">
          Offers can change. Use the linked details and confirm with the business before making a
          special trip or booking. AARP offers require membership; “up to” savings depend on the
          purchase or reservation. Older forwarded discount lists often contain expired offers,
          so we have left out claims we could not substantiate.
        </p>
      </div>
    </PageLayout>
  );
}
