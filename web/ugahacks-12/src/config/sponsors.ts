import type { StaticImageData } from "next/image";
import cox from "~/assets/sponsors/cox.png";
import jackrabbit from "~/assets/sponsors/jackrabbit.png";
import ncrVoyix from "~/assets/sponsors/ncr-voyix.png";
import pureButtons from "~/assets/sponsors/pure-buttons.png";
import stateFarm from "~/assets/sponsors/state-farm.png";
import tractian from "~/assets/sponsors/tractian.png";

export type Sponsor = {
  name: string;
  logo?: StaticImageData;
  url?: string;
  /** Kept out of the grid until the sponsorship team confirms the deal. */
  hidden?: boolean;
};

/**
 * UGAHacks 12 sponsors, alphabetical. The grid gives every sponsor the same
 * size because the site has no tier data yet.
 *
 * Cox, Jackrabbit, NCR Voyix, State Farm, and Tractian have invoices in the
 * UGAHacks 12 shared drive (Sponsorship/Invoices). Pure Buttons was added after
 * them. The hidden sponsors stay pending until the sponsorship team confirms
 * them. To show one, give it a logo in `src/assets/sponsors/` and delete its
 * `hidden` flag.
 *
 * The Cox, NCR Voyix, State Farm, and Tractian logos come from the UGAHacks 11
 * site. The Jackrabbit logo comes from jackrabbittech.com. The Pure Buttons
 * logo was shared on Discord.
 */
export const SPONSORS: Sponsor[] = [
  { name: "AWS", url: "https://aws.amazon.com/", hidden: true },
  { name: "Cox", logo: cox, url: "https://www.cox.com/" },
  { name: "Dell", url: "https://www.dell.com/", hidden: true },
  {
    name: "Jackrabbit Technologies",
    logo: jackrabbit,
    url: "https://jackrabbittech.com/",
  },
  { name: "NCR Voyix", logo: ncrVoyix, url: "https://www.ncrvoyix.com/" },
  {
    name: "Pure Buttons",
    logo: pureButtons,
    url: "https://purebuttons.com/",
  },
  { name: "State Farm", logo: stateFarm, url: "https://www.statefarm.com/" },
  { name: "Tractian", logo: tractian, url: "https://tractian.com/en" },
  {
    name: "UGA School of Computing",
    url: "https://computing.uga.edu/",
    hidden: true,
  },
  { name: "UGA SGA", url: "https://sga.uga.edu/", hidden: true },
];

export const VISIBLE_SPONSORS = SPONSORS.filter((sponsor) => !sponsor.hidden);

/**
 * Placeholder donor slots. Nothing reads this yet. `IndividualDonors.tsx`
 * renders the design team's donor wall image instead.
 */
export const DONORS: { name: string; logo?: string; url?: string }[] = [
  { name: "Donor Slot 1" },
  { name: "Donor Slot 2" },
  { name: "Donor Slot 3" },
  { name: "Donor Slot 4" },
  { name: "Donor Slot 5" },
];
