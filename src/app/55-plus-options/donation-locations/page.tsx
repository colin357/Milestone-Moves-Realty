import PageLayout from "@/components/PageLayout";

export const metadata = {
  title: "Donation Locations | Milestone Moves Realty Group",
  description: "Find Triangle-area donation and textile recycling locations by item, including clothing, furniture, mattresses, pianos, and household goods.",
};

type DonationLocation = {
  id: string;
  name: string;
  addresses: string[][];
  accepts: string;
  notes: string;
  footnote?: string;
  links: string[][];
};
type DonationSection = {
  id: string;
  title: string;
  intro?: string;
  locations: DonationLocation[];
  related?: string[][];
};

const sections: DonationSection[] = [
  {
    "id": "clothing",
    "title": "Clothing",
    "intro": "For gently used clothing, shoes and accessories. For worn-out clothing, see Textile Recycling below.",
    "locations": [
      {
        "id": "dorcas",
        "name": "Dorcas Thrift Shop (NeighborUp)",
        "addresses": [
          [
            "187 High House Rd, Cary, NC 27511",
            "919-469-9861"
          ]
        ],
        "accepts": "Clothing, shoes, books, linens and other household goods. No furniture.",
        "notes": "Donation drop-off Tuesday, Thursday and Saturday, 10 a.m.–6 p.m. Clean clothing accepted as a donation may be recycled when it cannot be resold. Call ahead about worn garments; the published guidelines exclude damaged, torn or stained clothing.",
        "links": [
          [
            "Donation information",
            "https://neighborup.org/dorcas-thrift-shop/"
          ]
        ]
      },
      {
        "id": "guardian-angel",
        "name": "Guardian Angel Thrift",
        "addresses": [
          [
            "742 N Main St, Fuquay-Varina, NC 27526",
            "919-567-8152"
          ],
          [
            "710 Laura Duncan Rd, Apex, NC 27502",
            "919-303-8180"
          ]
        ],
        "accepts": "Gently used clothing, household goods and furniture. No mattresses or box springs.",
        "notes": "Pickup of qualifying large furniture donations: 919-720-2633. Pickup availability, location and access requirements apply.",
        "links": [
          [
            "Donation guidelines and pickup",
            "https://www.guardianangelthrift.org/item-donations"
          ],
          [
            "Donation locations",
            "https://www.guardianangelthrift.org/locationsandhours"
          ]
        ]
      }
    ],
    "related": [
      [
        "North Raleigh Ministries",
        "north-raleigh"
      ],
      [
        "Cause for Paws",
        "cause-for-paws"
      ],
      [
        "Salvation Army",
        "salvation-army"
      ]
    ]
  },
  {
    "id": "household",
    "title": "Household Goods",
    "intro": "Kitchenware, home décor, books, small appliances and other usable household items.",
    "locations": [
      {
        "id": "north-raleigh",
        "name": "North Raleigh Ministries",
        "addresses": [
          [
            "9650 Strickland Rd, Suite 161, Raleigh, NC 27615",
            "919-844-6676 ext. 112"
          ]
        ],
        "accepts": "Gently used clothing, furniture and household goods. No mattresses, box springs or pianos.",
        "notes": "Harvest Plaza donation door at the rear of the building, Monday–Saturday, 10 a.m.–5 p.m. Donations are accepted only at this location.",
        "links": [
          [
            "Donation guidelines",
            "https://northraleighministries.com/donate-goods/"
          ]
        ]
      },
      {
        "id": "cause-for-paws",
        "name": "Cause for Paws of North Carolina",
        "addresses": [
          [
            "1657 N Market Dr, Raleigh, NC 27609",
            "919-790-8599"
          ],
          [
            "1634 S Saunders St, Raleigh, NC 27603",
            "919-755-8906"
          ]
        ],
        "accepts": "Gently used clothing, furniture, housewares, appliances, kitchen cabinets, tools, lawn equipment, rugs, books and working electronics.",
        "notes": "Scheduled pickup available; confirm cost and availability when scheduling. No mattresses, box springs, sleeper sofas or damaged furniture.",
        "footnote": "* Upright pianos: drop-off only. Call ahead to confirm current acceptance before transporting your piano.",
        "links": [
          [
            "Schedule a donation pickup",
            "https://stores.cfp-nc.org/how-to-donate/"
          ],
          [
            "Accepted and restricted donations",
            "https://stores.cfp-nc.org/how-to-donate/accepted-and-restricted-donations/"
          ]
        ]
      },
      {
        "id": "salvation-army",
        "name": "The Salvation Army",
        "addresses": [
          [
            "205 Tryon Rd, Raleigh, NC 27603",
            "919-779-8867"
          ]
        ],
        "accepts": "Gently used clothing, shoes, furniture, housewares and books.",
        "notes": "Check pickup availability by ZIP code or call 1-800-728-7825 (1-800-SA-TRUCK).",
        "links": [
          [
            "Schedule or find donation options",
            "https://satruck.org/"
          ],
          [
            "Raleigh donation location",
            "https://www.salvationarmyusa.org/nc/raleigh/tryon-rd/"
          ]
        ]
      }
    ],
    "related": [
      [
        "Dorcas Thrift Shop",
        "dorcas"
      ],
      [
        "Guardian Angel Thrift",
        "guardian-angel"
      ],
      [
        "TROSA",
        "trosa"
      ],
      [
        "The Green Chair Project",
        "green-chair"
      ]
    ]
  },
  {
    "id": "furniture",
    "title": "Furniture & Building Materials",
    "intro": "Use these options for larger items and usable renovation materials. Always confirm pickup fees and access requirements.",
    "locations": [
      {
        "id": "restore",
        "name": "Habitat for Humanity ReStore",
        "addresses": [
          [
            "826 E Williams St, Apex, NC 27502",
            "919-267-4490"
          ],
          [
            "2121 TW Alexander Dr, Morrisville, NC 27560 (Brier Creek)",
            "919-653-2572"
          ],
          [
            "181 High House Rd, Cary, NC 27511",
            "919-380-7512"
          ],
          [
            "3329 Veterans Pkwy, Clayton, NC 27520",
            "919-585-6017"
          ],
          [
            "5501 Durham-Chapel Hill Blvd, Durham, NC 27707",
            "919-403-8668"
          ],
          [
            "1352 N Main St, Fuquay-Varina, NC 27526",
            "919-552-5800"
          ],
          [
            "8009 Glenwood Ave, Raleigh, NC 27612",
            "919-307-8949"
          ],
          [
            "672 N Churton St, Hillsborough, NC 27278",
            "984-217-4200"
          ],
          [
            "2420 N Raleigh Blvd, Raleigh, NC 27604",
            "919-833-6768"
          ],
          [
            "12253 Capital Blvd, Wake Forest, NC 27587",
            "984-235-1103"
          ]
        ],
        "accepts": "Furniture, appliances, home décor and selected building and architectural materials. Check guidelines before donating.",
        "notes": "Donation pickup scheduling: 919-744-2420. The standard pickup fee is $50; confirm current pricing and eligibility when booking.",
        "links": [
          [
            "Schedule a donation pickup",
            "https://www.trianglerestores.org/schedule-donation"
          ],
          [
            "Donation guidelines",
            "https://www.trianglerestores.org/habitat-humanity-restores-donation-guidelines"
          ],
          [
            "All ReStore locations",
            "https://www.trianglerestores.org/locations"
          ]
        ]
      },
      {
        "id": "trosa",
        "name": "TROSA",
        "addresses": [
          [
            "3500 N Roxboro St, Durham, NC 27704",
            "919-220-6119"
          ]
        ],
        "accepts": "Gently used furniture, appliances and household goods; see donation guidelines.",
        "notes": "For donation pickups, call 919-220-6119 or email furniture1@trosainc.org with item photos and pickup details.",
        "links": [
          [
            "Donation and pickup information",
            "https://trosainc.org/donate-goods/"
          ],
          [
            "Email for pickup",
            "mailto:furniture1@trosainc.org"
          ]
        ]
      },
      {
        "id": "green-chair",
        "name": "The Green Chair Project",
        "addresses": [
          [
            "1853 Capital Blvd, Raleigh, NC 27604",
            "919-322-0474"
          ]
        ],
        "accepts": "Gently used furniture, clean bed linens, bath towels, kitchenware and small kitchen appliances. No mattresses, bed frames or large appliances.",
        "notes": "Drop-off Monday–Friday, 10 a.m.–4 p.m. Free standard pickups for qualifying donations within Wake County; expedited pickup through a partner is available for a fee.",
        "links": [
          [
            "Donation guidelines and pickup",
            "https://thegreenchair.org/donate-your-furniture/"
          ]
        ]
      }
    ],
    "related": [
      [
        "Guardian Angel Thrift",
        "guardian-angel"
      ],
      [
        "North Raleigh Ministries",
        "north-raleigh"
      ],
      [
        "Cause for Paws",
        "cause-for-paws"
      ],
      [
        "Helping Hand Mission",
        "helping-hand"
      ],
      [
        "Salvation Army",
        "salvation-army"
      ]
    ]
  },
  {
    "id": "mattresses",
    "title": "Mattresses & Box Springs",
    "intro": "These are especially difficult to place. Confirm condition requirements and current acceptance before transporting them.",
    "locations": [
      {
        "id": "helping-hand",
        "name": "Helping Hand Mission",
        "addresses": [
          [
            "623 Rock Quarry Rd, Raleigh, NC 27610",
            "919-829-8048"
          ]
        ],
        "accepts": "Clean mattresses and box spring sets, as well as furniture, clothing and household necessities.",
        "notes": "Call ahead to confirm current mattress acceptance, donation location and pickup availability before moving items.",
        "links": [
          [
            "Mission information",
            "https://helpinghandmission1.wixsite.com/helping-hand-mission"
          ]
        ]
      }
    ]
  },
  {
    "id": "pianos",
    "title": "Pianos",
    "intro": "Get approval and confirm moving arrangements before transporting an instrument. Age, brand and condition can affect acceptance.",
    "locations": [
      {
        "id": "piano-cause",
        "name": "Cause for Paws — upright pianos",
        "addresses": [
          [
            "1657 N Market Dr, Raleigh, NC 27609",
            "919-790-8599"
          ],
          [
            "1634 S Saunders St, Raleigh, NC 27603",
            "919-755-8906"
          ]
        ],
        "accepts": "Upright pianos only for drop-off, subject to confirmation.",
        "notes": "No piano pickup. Call ahead to confirm they are still accepting upright pianos.",
        "links": [
          [
            "Accepted and restricted donations",
            "https://stores.cfp-nc.org/how-to-donate/accepted-and-restricted-donations/"
          ]
        ]
      },
      {
        "id": "society-piano",
        "name": "Society of Unique Artists",
        "addresses": [
          [
            "Nationwide pickup program (including North Carolina)",
            "646-355-3012"
          ]
        ],
        "accepts": "Pianos considered individually, generally 30 years old or newer; exceptions may be considered.",
        "notes": "Free pickup for approved instruments. Submit the online application with make, model, serial number, condition and photos.",
        "links": [
          [
            "Piano donation application",
            "https://suartists.org/support-piano-donations/"
          ]
        ]
      },
      {
        "id": "beethoven",
        "name": "The Beethoven Foundation",
        "addresses": [
          [
            "Online piano donation application",
            ""
          ]
        ],
        "accepts": "Applications for upright and grand pianos.",
        "notes": "Submit the instrument's brand and location for consideration. Pickup availability, timing and costs must be confirmed directly; do not transport without approval.",
        "links": [
          [
            "Piano donation application",
            "https://www.beethovenfoundation.com/donatepiano"
          ]
        ]
      }
    ]
  },
  {
    "id": "pet-supplies",
    "title": "Towels & Pet Supplies",
    "intro": "Clean towels can be especially useful to animal shelters.",
    "locations": [
      {
        "id": "spca",
        "name": "SPCA of Wake County",
        "addresses": [
          [
            "300 Petfinder Lane, Raleigh, NC 27603",
            "919-772-2326"
          ]
        ],
        "accepts": "Clean towels and qualifying pet supplies. No sheets, comforters or pillows.",
        "notes": "Use the designated donation shelves at the Resource Center; check their supply list before bringing items.",
        "links": [
          [
            "Supply donations",
            "https://spcawake.org/donate-supplies/"
          ]
        ]
      }
    ]
  },
  {
    "id": "food",
    "title": "Food & Pantry Donations",
    "locations": [
      {
        "id": "food-shuttle",
        "name": "Inter-Faith Food Shuttle",
        "addresses": [
          [
            "1001 Blair Dr, Raleigh, NC 27603",
            "919-250-0043"
          ],
          [
            "2300 Dover Farm Rd, Raleigh, NC 27606",
            "919-602-0854"
          ],
          [
            "2436 S Miami Blvd, Suite 200-9, Durham, NC 27703",
            "919-602-0854"
          ]
        ],
        "accepts": "Nonperishable pantry staples and other qualifying food donations.",
        "notes": "Call or check current drop-off instructions before visiting; arrange larger donations in advance.",
        "links": [
          [
            "Food donation information",
            "https://foodshuttle.org/food-fund-drives/"
          ]
        ]
      }
    ]
  },
  {
    "id": "textile-recycling",
    "title": "Textile Recycling",
    "intro": "Clothing and household textiles that cannot be reused may still be recyclable. Keep textiles clean and dry; accepted items vary by program.",
    "locations": [
      {
        "id": "green-zone",
        "name": "Green Zone Recycling — NC State Wilson College of Textiles",
        "addresses": [
          [
            "1020 Main Campus Dr, Raleigh, NC 27606",
            "919-515-6640"
          ]
        ],
        "accepts": "Textile recycling for clean, dry textiles including worn or damaged clothing, subject to the collection program's current guidelines.",
        "notes": "A Green Zone collection bin was documented at the college loading dock. Call the college before visiting to confirm current bin access and accepted materials.",
        "links": [
          [
            "Green Zone Recycling",
            "https://www.greenzonenc.com/"
          ],
          [
            "NC State textile recycling program",
            "https://textiles.ncsu.edu/news/2019/01/sustainability-committee-tackles-textile-waste-with-green-zone-recycling-bins/"
          ]
        ]
      },
      {
        "id": "durham-textiles",
        "name": "Durham Waste Disposal and Recycling Center",
        "addresses": [
          [
            "2115 E Club Blvd, Durham, NC 27704",
            "919-560-4611"
          ]
        ],
        "accepts": "Clean, dry textiles, including worn or torn clothing and household textiles.",
        "notes": "Free residential textile recycling for eligible Durham residents. Confirm residency, quantity limits and operating hours before visiting.",
        "links": [
          [
            "Disposal and drop-off details",
            "https://www.durhamnc.gov/898/Disposal-and-Drop-Off-Facilities"
          ]
        ]
      },
      {
        "id": "wake-reuse",
        "name": "Wake County Convenience Centers — reuse only",
        "addresses": [
          [
            "Multiple Wake County locations",
            "919-856-7400"
          ]
        ],
        "accepts": "Clean, dry, reusable clothing and shoes. Not worn-out textiles or linens.",
        "notes": "This is a reuse option, not general textile recycling. Use a designated textile recycler for worn-out fabric rather than putting textiles in household recycling carts.",
        "links": [
          [
            "Wake County recycling and waste guidance",
            "https://www.wake.gov/departments-government/waste-recycling"
          ]
        ]
      }
    ]
  }
];

const linkStyle = "font-semibold text-[#0A7387] underline underline-offset-2 hover:text-[#123A5E]";

function LocationCard({ location }: { location: DonationLocation }) {
  return (
    <article id={location.id} className="scroll-mt-32 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h3 className="font-bold text-[#123A5E] text-lg mb-3">{location.name}</h3>
      <div className="grid md:grid-cols-2 gap-4 text-sm text-[#3d3d3d]">
        <div>
          <span className="font-semibold text-[#0A7387] block mb-1">Donation location &amp; phone</span>
          <ul className="space-y-2">
            {location.addresses.map(([address, phone]) => (
              <li key={address}>
                <span className="block">{address}</span>
                {phone && (phone.includes("ext.") ? <span>{phone}</span> : <a className={linkStyle} href={"tel:" + phone.replace(/[^0-9]/g, "")}>{phone}</a>)}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div>
            <span className="font-semibold text-[#0A7387] block mb-1">Accepts</span>
            {location.accepts}
          </div>
          <div>
            <span className="font-semibold text-[#0A7387] block mb-1">Donation &amp; pickup notes</span>
            {location.notes}
          </div>
          <ul className="space-y-1">
            {location.links.map(([label, href]) => (
              <li key={href}><a className={linkStyle} href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      {location.footnote && <p className="mt-4 pt-3 border-t border-gray-200 text-sm font-semibold text-[#123A5E]">{location.footnote}</p>}
    </article>
  );
}

export default function DonationLocations() {
  return (
    <PageLayout
      title="Donation Locations"
      subtitle="Give your belongings a second life — and lighten your load before the move."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "55+ Options", href: "/55-plus-options/simplified-living-communities" }]}
    >
      <p className="text-[#3d3d3d] leading-relaxed mb-4">
        One of the most meaningful parts of downsizing is knowing your belongings will help others. Explore Triangle-area donation locations by the items you need to place, from everyday household goods to harder-to-donate items.
      </p>
      <p className="text-[#3d3d3d] text-sm leading-relaxed mb-6">
        Donation guidelines, hours, pickup availability and fees can change. Please confirm with the organization before loading your donations or scheduling a move. Listings reviewed December 2026.
      </p>
      <nav aria-label="Find donation locations by item" className="flex flex-wrap gap-2 mb-10">
        {sections.map((section) => (
          <a key={section.id} href={"#" + section.id} className="rounded-full border border-[#0A7387] px-4 py-2 text-sm font-semibold text-[#123A5E] hover:bg-[#123A5E] hover:text-white">
            {section.title}
          </a>
        ))}
      </nav>
      {sections.map((section) => (
        <section id={section.id} key={section.id} className="scroll-mt-32 mb-10">
          <h2 className="text-2xl font-bold text-[#123A5E] mb-2">{section.title}</h2>
          {section.intro && <p className="text-[#3d3d3d] mb-4">{section.intro}</p>}
          <div className="space-y-4">
            {section.locations.map((location) => <LocationCard key={location.id} location={location} />)}
          </div>
          {section.related && (
            <p className="text-sm text-[#3d3d3d] mt-4">
              Also consider: {section.related.map(([label, id], i) => (
                <span key={id}>{i > 0 && " · "}<a className={linkStyle} href={"#" + id}>{label}</a></span>
              ))}
            </p>
          )}
        </section>
      ))}
      <div className="bg-[#123A5E] text-white rounded-xl p-6 text-center">
        <p className="mb-2 font-bold text-lg">Have questions about where to donate specific items?</p>
        <p className="text-gray-200 text-sm">
          Our team has helped hundreds of Triangle families find the right home for their belongings.
          We&apos;re happy to point you in the right direction.
        </p>
      </div>
    </PageLayout>
  );
}
