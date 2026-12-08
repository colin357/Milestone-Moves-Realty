# Senior discounts content review — December 8, 2026

Compared the live `/55-plus-options/senior-discounts` page with the supplied forwarded discount list. The live page matched the repository baseline at `2217aeef61582b1b09f1dca92064e69b8d74f890`.

The update contains 21 published offers, four places to ask about local offers, and five additional savings/assistance resources. Each entry links to its supporting terms or information. The review date is fixed, not generated on every visit. Published offers use provider or program sources; the Dunkin’ and Wendy’s caveats use secondary reports, and the Food Lion correction cites AARP’s report of the company spokesperson’s response.

## Changes to the previous website list

| Previous entry | Updated treatment |
| --- | --- |
| IHOP (55+) | Keep; describe the 55+ menu rather than a blanket percentage off. |
| Denny’s (55+) | Keep the 55+ menu; separately identify the 15% AARP offer, its $10 cap, and exclusions. |
| Subway; Applebee’s; unspecified local restaurants | Omit specific discount suggestions pending confirmation of current terms at a relevant location. |
| Outback Steakhouse | Add 10% offer details and explicit AARP membership requirement. |
| Kohl’s: 15% on select days | Specify Wednesdays, 60+, qualifying in-store purchases, ID, and coupon restrictions. |
| Michaels: 10% on Tuesdays | Correct to every day, 55+, with Rewards verification and exclusions. |
| TJ Maxx / Marshalls | Omit pending confirmation; no percentage or nationwide benefit was established in this update. |
| Goodwill: select locations, Tuesdays | Move to local confirmation; link to the Eastern NC organization’s store directory without promising Tuesday discounts. |
| General AARP hotel discounts | Replace broad examples with named offers and membership/age requirements. |
| Marriott; Hilton; Hyatt | Add verified Marriott and Hilton terms. Omit Hyatt pending confirmation of a published current offer. |
| Amtrak: 10% | Add 65+ eligibility, the qualifying cross-border 60+ exception, and limitations. |
| Airlines: check senior fares | Omit blanket suggestions without current airline terms. |
| AMC; Regal | Add AMC’s 60+ ticket terms and Cinemark’s published program; omit unverified Regal percentage claims. |
| National Park Senior Pass: $80 lifetime | Keep; add 62+, citizenship/permanent-residency eligibility, $20 annual alternative, and fee limitations. |
| Museums: general senior admission claim | Omit pending confirmation of a specific local museum’s current terms. |
| NC State Parks: free for 62+ | Correct: most parks are free for everyone. Explain 62+ discounts on eligible campsites and selected lake entrance fees. |
| Medicare Part D savings | Identify Extra Help and eligibility rather than promising an age-only benefit. |
| GoodRx | Keep as an all-age resource; explain that it is not insurance and cannot be combined with insurance or Medicare. |
| Dental offices; AARP vision insurance | Omit vague benefits pending a specific provider and current terms. |
| NC homestead exclusion; Circuit Breaker | Keep with eligibility and current-year forms. Make clear Circuit Breaker is tax deferment, with possible later tax and interest liability. |
| Duke Energy / Dominion assistance | Replace broad utility suggestions with the verified NC LIEAP resource and eligibility caveats. |
| Wake County Senior Services | Omit as an unspecified discount; the updated assistance section links to actual programs. |

## Additions and corrections from the forwarded list

| Business or program | Published treatment |
| --- | --- |
| Harris Teeter | Add 5% Thursdays, 60+, VIC card; the forwarded Tuesday timing was wrong. |
| Ross | Add 10% Tuesdays, 55+. |
| Choice brands | Consolidate participating brands into one up-to-10% entry, 60+ or AARP, with advance reservations. Do not repeat the forwarded 20–50% guarantees. |
| Best Western | Add variable Senior rates, 55+; no guaranteed 40% discount. |
| Motel 6 | Add up to 10%, 60+; exclude the forwarded free-Sunday claim. |
| Avis | Add up to 30% off base rental rates for AARP members; taxes and fees are extra. |
| Cinemark | Add published senior/Senior Day program; confirm age, price, and day locally. |
| Great Clips | Add variable senior haircut pricing, 65+; no guaranteed $8 discount. |
| AT&T | Replace the forwarded legacy $19.99 plan claim with the published 55+ wireless/home-internet bundle requirements; no fixed price quoted. |
| Dunkin’; Wendy’s | Include only under local confirmation. Do not promise universal free coffee or a universal 10% discount. |
| Chick-fil-A | Include the company’s explicit local Owner-Operator discretion policy. |
| Food Lion | Include a sourced correction; do not list the forwarded 60% discount as an offer. |

Other forwarded entries were not added without current supporting terms. This is a selective, verified expansion of the website, not certification of every claim in the forwarded message.

## Source maintenance

Sources and customer-facing conditions are stored alongside each entry in `src/data/senior-discounts.ts`. Recheck the linked terms before advancing `savingsReviewedOn`, adding percentages, or treating a location-dependent offer as nationwide. Assistance-program income limits and deadlines are linked to current official guidance instead of hard-coded dollar limits.
