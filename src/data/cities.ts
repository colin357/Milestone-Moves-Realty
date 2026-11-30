interface Community {
  name: string;
  description: string;
}

interface City {
  name: string;
  description: string;
  highlights: string[];
  communities: Community[];
}

export const cityData: Record<string, City> = {
  apex: {
    name: "Apex",
    description: "Known as the 'Peak of Good Living,' Apex is a charming town in western Wake County offering a thriving downtown, excellent schools, and a growing selection of 55+ communities.",
    highlights: ["Vibrant historic downtown", "Highly rated schools", "Growing 55+ community options", "Easy access to Research Triangle Park", "Beaver Creek Commons shopping & dining"],
    communities: [
      {
        name: "Retreat at Cedar Crossing",
        description: "A 55+ neighborhood of single-family homes with outdoor gathering spaces, including a fire pit, picnic area, and sports courts.",
      },
      {
        name: "The Orchard Villas",
        description: "An Epcon neighborhood of attached villas with garages, a clubhouse, a fitness center, a heated pool, and bocce. This community has no age restriction.",
      },
      {
        name: "Regency at White Oak",
        description: "A low-maintenance ranch-home neighborhood with a clubhouse, outdoor pool, and fitness center. This community has no age restriction.",
      },
    ],
  },
  cary: {
    name: "Cary",
    description: "One of the most desirable communities in North Carolina, Cary combines suburban comfort with excellent amenities, parks, and a growing number of active adult communities.",
    highlights: ["SAS headquarters and tech corridor", "Extensive greenway trails", "Bond Park and Lake Crabtree", "Multiple 55+ and active adult communities", "Close to RDU Airport"],
    communities: [
      {
        name: "Carolina Preserve",
        description: "A Del Webb active adult community with single-family and attached homes. Residents have access to pools, fitness facilities, walking trails, and a wide range of clubs.",
      },
      {
        name: "Heritage Pines",
        description: "A 55+ neighborhood near Green Hope High School with attached villas and single-family homes. Amenities include a clubhouse, pool, fitness center, and walking paths.",
      },
      {
        name: "The Courtyards at O’Kelly Chapel",
        description: "An Epcon ranch-home neighborhood in northwest Cary with a clubhouse, pool, fitness center, walking trails, and green space.",
      },
      {
        name: "Woodhall",
        description: "A western Cary neighborhood with single-family homes, first-floor primary bedrooms, and shared outdoor gathering spaces. This community has no age restriction.",
      },
      {
        name: "Blakeley",
        description: "A 55+ neighborhood in western Cary with single-family and attached homes designed for first-floor living.",
      },
      {
        name: "Sears Farm North",
        description: "A 55+ condominium community with one- and two-bedroom floor plans and reserved garage parking.",
      },
      {
        name: "The Courtyards at West Cary",
        description: "An Epcon 55+ neighborhood of single-family homes near western Cary parks, shops, and dining.",
      },
      {
        name: "Corbinton at Kildaire Farm",
        description: "A 55+ community with single-family and attached homes near the shops and services along Kildaire Farm Road.",
      },
      {
        name: "The Courtyards at Kildaire Farms",
        description: "An Epcon 55+ community with open floor plans, first-floor primary suites, and shared outdoor space.",
      },
      {
        name: "The Townes at West Cary",
        description: "An Epcon 55+ townhome community near parks, outdoor recreation, and everyday services.",
      },
    ],
  },
  "chapel-hill": {
    name: "Chapel Hill",
    description: "Home to the University of North Carolina, Chapel Hill offers a vibrant arts scene, world-class healthcare, and a progressive community perfect for active adults.",
    highlights: ["UNC Health system", "Vibrant arts and cultural scene", "Strong community programs for seniors", "Franklin Street dining and shopping", "Beautiful natural surroundings"],
    communities: [
      {
        name: "Chapelwood",
        description: "A neighborhood of single-level homes in Downing Creek. Area amenities include walking trails, tennis courts, and a pool.",
      },
      {
        name: "Encore at Briar Chapel",
        description: "A David Weekley 55+ neighborhood within Briar Chapel in Chatham County, with access to trails, parks, recreation courts, and community activities.",
      },
      {
        name: "The Courtyards at Homestead Road",
        description: "An Epcon neighborhood of ranch-style homes with a clubhouse and pool near Carolina North Forest.",
      },
      {
        name: "The Villas at Culp Arbor",
        description: "An Epcon active adult neighborhood with attached and single-family homes, a clubhouse, pool, fitness center, and walking trails.",
      },
    ],
  },
  clayton: {
    name: "Clayton",
    description: "A rapidly growing town in Johnston County, Clayton offers affordable housing, a friendly small-town atmosphere, and increasing senior housing options.",
    highlights: ["Affordable housing market", "Small-town charm with city amenities", "Growing senior community resources", "Easy I-40 access to Triangle", "Active parks and recreation programs"],
    communities: [
      {
        name: "Evergreen at Flowers Plantation",
        description: "A neighborhood of detached single-family homes with two- and three-bedroom layouts and attached garages within Flowers Plantation.",
      },
      {
        name: "Sweetgrass at Flowers Plantation",
        description: "A small Flowers Plantation neighborhood of single-family patio homes built by Kirkwood Builders.",
      },
      {
        name: "The Walk at East Village",
        description: "A 55+ community near downtown Clayton with homes arranged around sidewalks and green spaces. Amenities include a clubhouse, pool, walking trails, community gardens, and pickleball.",
      },
    ],
  },
  durham: {
    name: "Durham",
    description: "A city of energy and innovation, Durham offers world-class healthcare at Duke, a thriving food scene, and diverse senior living options.",
    highlights: ["Duke University Health System", "Award-winning restaurant scene", "American Tobacco Campus and DPAC", "Diverse 55+ community options", "Strong arts and culture community"],
    communities: [
      {
        name: "Carolina Arbors",
        description: "A Del Webb community in the Brier Creek area with a clubhouse, pools, fitness facilities, walking trails, and organized activities.",
      },
      {
        name: "Creekside at Bethpage",
        description: "A 55+ community in the Brier Creek area with single-family homes and townhomes. Hemingway Hall anchors the community’s recreation and social amenities.",
      },
      {
        name: "The Courtyards at Andrews Chapel",
        description: "An Epcon neighborhood of low-maintenance homes with a clubhouse, fitness center, pool, and walking trails. This community has no age restriction.",
      },
      {
        name: "Fendol Farms",
        description: "A Lennar 55+ community with single-family homes and amenities including a clubhouse, pool, pickleball, community garden, and walking trails.",
      },
    ],
  },
  garner: {
    name: "Garner",
    description: "Bordering Raleigh to the south, Garner offers affordable living with easy access to all the Triangle has to offer — and a welcoming community feel.",
    highlights: ["Close proximity to Raleigh", "Affordable home prices", "White Deer Park Nature Center", "Active senior programs through Parks & Rec", "Community-centered neighborhoods"],
    communities: [
      {
        name: "The Tapestry",
        description: "A 55+ community of attached homes with garages, a clubhouse known as The Lodge, and outdoor gathering spaces.",
      },
      {
        name: "The Village at Aversboro",
        description: "A 55+ community of low-maintenance single-family homes with attached garages and a clubhouse for activities and gatherings.",
      },
    ],
  },
  hillsborough: {
    name: "Hillsborough",
    description: "A historic gem in Orange County, Hillsborough offers charming small-town living, a vibrant arts scene, and proximity to both Chapel Hill and Durham.",
    highlights: ["Historic downtown with local shops", "Active arts community", "Eno River State Park access", "Close to Chapel Hill and Durham", "Quieter, small-town pace"],
    communities: [
      {
        name: "Corbinton",
        description: "A 55+ neighborhood near historic downtown Hillsborough with attached and single-family homes, walking trails, and a community garden.",
      },
    ],
  },
  raleigh: {
    name: "Raleigh",
    description: "North Carolina's capital city offers the best of everything — cultural attractions, world-class healthcare, extensive senior resources, and diverse housing options.",
    highlights: ["NC State Government and WakeMed Health", "Extensive greenway and park system", "Wide range of 55+ communities", "Cultural arts and entertainment", "Strong senior services network"],
    communities: [
      {
        name: "Regency at Brier Creek Country Club",
        description: "A neighborhood of low-maintenance brick ranch homes in Brier Creek Country Club. This community has no age restriction. Ask about club membership and amenity access.",
      },
    ],
  },
  "wake-forest": {
    name: "Wake Forest",
    description: "One of the fastest-growing areas in the Triangle, Wake Forest offers new construction, established neighborhoods, and a welcoming community for all ages.",
    highlights: ["Rapid growth with planned amenities", "Historic downtown area", "Heritage Wake Forest community", "Strong schools and community services", "Easy access to North Raleigh"],
    communities: [
      {
        name: "Del Webb at Traditions",
        description: "A 55+ community within Traditions with single-family homes and amenities including a clubhouse, fitness programs, pickleball, tennis, and bocce.",
      },
      {
        name: "The Villas of Wake Forest",
        description: "An Epcon neighborhood of attached homes with private patios or courtyards, a clubhouse, fitness facilities, and an outdoor pool.",
      },
      {
        name: "The Courtyards at Heritage Grove",
        description: "An Epcon neighborhood of low-maintenance single-family homes with attached garages. This community has no age restriction.",
      },
    ],
  },
  zebulon: {
    name: "Zebulon",
    description: "A small, welcoming town east of Raleigh, Zebulon offers affordable living and a close-knit community atmosphere with easy Triangle access.",
    highlights: ["Affordable housing options", "Five County Stadium (Carolina Mudcats)", "Small-town community feel", "Growing senior services", "Easy access to Raleigh via US-64"],
    communities: [
      {
        name: "Sidney Creek",
        description: "DRB Elevate offered homes within the larger Sidney Creek neighborhood near downtown Zebulon. Ask which section a home is in, since eligibility and amenities can vary.",
      },
    ],
  },
};
