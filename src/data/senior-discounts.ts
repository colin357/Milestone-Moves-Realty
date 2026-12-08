export interface SavingsEntry {
  name: string;
  eligibility: string;
  offer: string;
  details: string;
  source: string;
}

interface SavingsCategory {
  id: string;
  title: string;
  entries: SavingsEntry[];
}

// Update this date only after checking the linked terms again.
export const savingsReviewedOn = "2026-12-08";

export const savingsCategories: SavingsCategory[] = [
  {
    "id": "groceries",
    "title": "Groceries",
    "entries": [
      {
        "name": "Harris Teeter",
        "eligibility": "60+",
        "offer": "5% off every Thursday with your VIC card",
        "details": "Tell the cashier you qualify. Applied after coupons and VIC savings; excludes fuel, pharmacy, tickets, and gift cards.",
        "source": "https://www.harristeeter.com/pr/club-60-senior-discount"
      }
    ]
  },
  {
    "id": "shopping",
    "title": "Retail & Shopping",
    "entries": [
      {
        "name": "Ross Dress for Less",
        "eligibility": "55+",
        "offer": "10% off on Tuesdays",
        "details": "Tell the associate before paying. You must be present and may be asked for proof of age.",
        "source": "https://www.rossstores.com/contact-us/"
      },
      {
        "name": "Kohl’s",
        "eligibility": "60+",
        "offer": "15% off qualifying purchases on Wednesdays, in store",
        "details": "Bring identification. Brand and merchandise exclusions apply; cannot be combined with another percentage-off coupon.",
        "source": "https://www.kohls.com/faq/article/101"
      },
      {
        "name": "Michaels",
        "eligibility": "55+",
        "offer": "10% off eligible purchases every day, including sale items",
        "details": "Verify your age through Michaels Rewards for online and in-store savings. Clearance and several brands and services are excluded; coupon limits apply.",
        "source": "https://www.michaels.com/senior-discount"
      }
    ]
  },
  {
    "id": "restaurants",
    "title": "Restaurants",
    "entries": [
      {
        "name": "IHOP",
        "eligibility": "55+",
        "offer": "A dedicated 55+ menu",
        "details": "Choose from the senior menu at your restaurant. Check its prices and selection; a blanket 10% discount is not promised.",
        "source": "https://www.ihop.com/en/menu"
      },
      {
        "name": "Denny’s 55+ menu",
        "eligibility": "55+",
        "offer": "A dedicated menu of 55+ meals",
        "details": "Ask for the 55+ menu and check your restaurant’s prices. The separate AARP offer below requires membership.",
        "source": "https://dennys.com/blog/senior-citizen-restaurant-discounts-dennys"
      },
      {
        "name": "Denny’s AARP offer",
        "eligibility": "AARP membership",
        "offer": "15% off at participating restaurants, up to $10 per check",
        "details": "Show your membership card in store. Alcohol, online orders, selected value meals, and other items are excluded; cannot be combined with other offers.",
        "source": "https://dennys.com/aarp-discount"
      },
      {
        "name": "Outback Steakhouse",
        "eligibility": "AARP membership",
        "offer": "10% off food and nonalcoholic beverages",
        "details": "Present your card for dine-in, or mention membership for phone-ordered curbside carryout at participating locations. Excludes delivery and catering.",
        "source": "https://www.aarp.org/membership/benefits/restaurants/outback-steakhouse/"
      }
    ]
  },
  {
    "id": "travel",
    "title": "Travel & Lodging",
    "entries": [
      {
        "name": "Amtrak",
        "eligibility": "65+; 60+ on qualifying cross-border services",
        "offer": "10% off most rail fares on most trains",
        "details": "Select Senior when booking and carry proof of age. Sleeping accommodation charges and certain connecting services are excluded. The 60+ rule applies to services jointly operated with VIA Rail Canada.",
        "source": "https://www.amtrak.com/deals-discounts/everyday-discounts/seniors-discount"
      },
      {
        "name": "Marriott",
        "eligibility": "62+",
        "offer": "Senior rates at participating hotels",
        "details": "Select Senior Discount when searching. Rates and availability vary; show proof of age at check-in. AARP membership is not required.",
        "source": "https://help.marriott.com/s/article/senior-discount-rate"
      },
      {
        "name": "Hilton",
        "eligibility": "65+",
        "offer": "Up to 6% off the Best Available Rate at participating hotels",
        "details": "Book the Senior Rate and bring proof of eligibility. Availability, cancellation terms, and the actual discount vary by hotel and date.",
        "source": "https://www.hilton.com/en/offers/senior-rate-2000000292/"
      },
      {
        "name": "Choice Hotels",
        "eligibility": "60+ or AARP membership",
        "offer": "Up to 10% off with advance reservations",
        "details": "Select Senior/AARP when booking. Includes participating brands such as Comfort, Quality, Clarion, Sleep Inn, and Econo Lodge; check the terms for your stay.",
        "source": "https://www.choicehotels.com/deals/senior-rates"
      },
      {
        "name": "Best Western",
        "eligibility": "55+",
        "offer": "Discounted Senior room rates",
        "details": "Select the Senior rate and present proof of age at check-in. Compare the quoted rate and conditions with other available offers.",
        "source": "https://www.bestwestern.com/en-us/offers/senior-discounts"
      },
      {
        "name": "Motel 6",
        "eligibility": "60+",
        "offer": "Up to 10% off the best available nightly rate",
        "details": "Select Senior Rate before confirming your reservation and show ID at check-in. Subject to availability and stay limits; free Sunday nights are not part of the published senior offer.",
        "source": "https://www.motel6.com/pages/policies/about/"
      },
      {
        "name": "Avis car rental",
        "eligibility": "AARP membership",
        "offer": "Up to 30% off base rental rates",
        "details": "Book through the AARP offer. Taxes, fees, and surcharges are extra; participating locations, vehicle availability, and rental restrictions apply.",
        "source": "https://www.avis.com/en/offers/partners/aarp-members-save-30"
      }
    ]
  },
  {
    "id": "entertainment",
    "title": "Parks & Entertainment",
    "entries": [
      {
        "name": "AMC Theatres",
        "eligibility": "60+",
        "offer": "Senior ticket pricing every day",
        "details": "Choose a Senior ticket online or ask at the box office. Prices depend on the theatre, movie, and showtime; a fixed percentage is not promised.",
        "source": "https://www.amctheatres.com/faqs/movie-tickets"
      },
      {
        "name": "Cinemark",
        "eligibility": "Generally 62+; confirm with your theatre",
        "offer": "Senior tickets and additional Senior Day pricing at participating theatres",
        "details": "Check your theatre’s age requirement, prices, and Senior Day schedule before buying tickets.",
        "source": "https://www.cinemark.com/senior-day-discount"
      },
      {
        "name": "America the Beautiful Senior Pass",
        "eligibility": "62+; U.S. citizen or permanent resident",
        "offer": "$80 lifetime pass or $20 annual pass",
        "details": "Covers entrance or standard amenity fees at participating federal recreation sites. Some camping and other amenity fees may be discounted; it does not cover every service. Check delivery or processing charges when ordering.",
        "source": "https://www.nps.gov/planyourvisit/senior-pass-changes.htm"
      },
      {
        "name": "North Carolina State Parks",
        "eligibility": "62+",
        "offer": "$6 off eligible campsites per night and reduced entrance fees at selected lake recreation areas",
        "details": "Bring ID. Camping exclusions include primitive and group sites and cabins. Most state parks already have free entry for everyone; separate rules apply at Falls Lake, Jordan Lake, Kerr Lake, and Chimney Rock.",
        "source": "https://www.ncparks.gov/about-us/state-parks-reservation-rates-and-activity-fees"
      }
    ]
  },
  {
    "id": "everyday-services",
    "title": "Haircuts & Phone Plans",
    "entries": [
      {
        "name": "Great Clips",
        "eligibility": "65+",
        "offer": "Senior haircut pricing year-round at participating salons",
        "details": "Tell your stylist you qualify. The discount varies by salon and does not cover products or additional services; a fixed $8 discount is not promised.",
        "source": "https://www.greatclips.com/promotions/senior-discounts"
      },
      {
        "name": "AT&T 55+ plan",
        "eligibility": "Account owner 55+; plan and service requirements apply",
        "offer": "A discounted wireless and home-internet bundle",
        "details": "Check availability for your address. The published offer requires eligible AT&T internet service, age verification, and qualifying AutoPay and paperless billing. Compare the full bill, including taxes and fees.",
        "source": "https://www.att.com/support/article/wireless/KM1374311/"
      }
    ]
  }
];

export const localOffersToAskAbout: SavingsEntry[] = [
  {
    "name": "Dunkin’",
    "eligibility": "Ask your store",
    "offer": "Check for a local senior offer before ordering",
    "details": "Free daily coffee for everyone over 55 is not a verified nationwide benefit. Individual stores may offer their own savings.",
    "source": "https://www.theseniorlist.com/senior-discounts/restaurants/dunkin-donuts/"
  },
  {
    "name": "Wendy’s",
    "eligibility": "Ask your restaurant",
    "offer": "Any senior discount and qualifying age depend on the location",
    "details": "A nationwide 10% discount on everything for everyone 55+ is not confirmed. Ask the restaurant directly before paying.",
    "source": "https://retirehub.org/senior-discounts/wendys/"
  },
  {
    "name": "Chick-fil-A",
    "eligibility": "Ask your restaurant",
    "offer": "Local Owner-Operators decide which discounts to offer",
    "details": "The company says senior and other group discounts vary by location. Confirm the offer and any age requirement with your restaurant.",
    "source": "https://www.chick-fil-a.com/customer-support/events-and-promotions/local-events/does-chick-fil-a-offer-discounts-for-veterans-senior-citizens-students-and-other-special-groups"
  },
  {
    "name": "Goodwill in the Triangle",
    "eligibility": "Ask your store",
    "offer": "Check the local store’s current discount schedule",
    "details": "Goodwill organizations operate regionally. Confirm the day, age requirement, and amount with your store; a discount listed for another region may not apply here.",
    "source": "https://www.gienc.org/locations"
  }
];

export const assistanceResources: SavingsEntry[] = [
  {
    "name": "NC Elderly or Disabled Property Tax Exclusion",
    "eligibility": "65+ or total and permanent disability; other eligibility rules apply",
    "offer": "Property tax relief for qualifying homeowners",
    "details": "Income and permanent-residence requirements apply. Use the current tax-year AV-9 form and ask your county tax assessor about eligibility and filing deadlines.",
    "source": "https://www.ncdor.gov/taxes-forms/property-tax/property-tax-forms"
  },
  {
    "name": "NC Circuit Breaker Property Tax Deferment",
    "eligibility": "65+ or total and permanent disability; income and ownership rules apply",
    "offer": "Defers a portion of property taxes for qualifying homeowners",
    "details": "This delays payment rather than forgiving the tax. Deferred taxes and interest can become due later. Review the current AV-9 instructions with your county tax assessor.",
    "source": "https://www.ncdor.gov/taxes-forms/property-tax/property-tax-forms"
  },
  {
    "name": "Medicare Extra Help",
    "eligibility": "Medicare eligibility plus income and resource requirements",
    "offer": "Help paying Medicare Part D drug coverage costs",
    "details": "Some people qualify automatically; others must apply. Check Medicare’s current eligibility rules and application guidance.",
    "source": "https://www.medicare.gov/basics/costs/help/drug-costs"
  },
  {
    "name": "GoodRx",
    "eligibility": "Available to all ages",
    "offer": "Prescription price comparisons and free coupons",
    "details": "GoodRx is not insurance and cannot be combined with insurance or Medicare. Ask the pharmacist to compare the coupon price with your coverage price.",
    "source": "https://www.goodrx.com/how-goodrx-works"
  },
  {
    "name": "NC Low Income Energy Assistance Program",
    "eligibility": "Household income and other eligibility requirements apply",
    "offer": "A one-time payment to an eligible household’s heating provider",
    "details": "Households with someone 60+ and certain households with a person with a disability have an early application period. Check current dates and funding with your county Department of Social Services.",
    "source": "https://www.ncdhhs.gov/divisions/social-services/energy-assistance/low-income-energy-assistance"
  }
];

