import Image from "next/image";
import texture from "~/assets/texture.png";
import { VISIBLE_SPONSORS, type Sponsor } from "~/config/sponsors";

/** Card width for the 1, 2, and 3 column layouts, less the gap-8 gutters. */
const CARD_WIDTH =
  "w-full sm:w-[calc((100%-2rem)/2)] md:w-[calc((100%-4rem)/3)]";

function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  const face = (
    <>
      <Image
        src={texture}
        alt=""
        fill
        sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="pointer-events-none object-cover opacity-40"
      />
      {/* Logos sit on a white plate. Several are dark or colored marks
          that would disappear against the navy card. */}
      <div className="relative flex size-full items-center justify-center bg-white px-6 py-4 shadow-md">
        {sponsor.logo ? (
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            sizes="(min-width: 768px) 25vw, (min-width: 640px) 40vw, 80vw"
            className="h-auto max-h-full w-auto max-w-full object-contain"
          />
        ) : (
          <span className="text-center font-heading text-2xl font-bold text-ink">
            {sponsor.name}
          </span>
        )}
      </div>
    </>
  );

  const className = `relative flex h-40 w-full items-center justify-center overflow-hidden border-2 border-[#12233b] bg-[#12233b] p-5`;

  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${sponsor.name} (opens in a new tab)`}
      className={`${className} transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12233b]`}
    >
      {face}
    </a>
  ) : (
    <div className={className}>{face}</div>
  );
}

export default function SponsorSection() {
  return (
    <section
      id="sponsors"
      className="w-full scroll-mt-nav overflow-hidden bg-[#f7f5e8] py-20"
      aria-labelledby="sponsors-heading"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6">
        {/* Sponsors Banner */}
        <div className="mb-12 flex w-full items-center justify-center border-4 border-[#12233b] bg-[#0b1e2f] py-5">
          <h2
            id="sponsors-heading"
            className="text-center font-heading text-5xl leading-[1.5] font-bold tracking-[-0.011em] text-[#f8c62c] md:text-[96px]"
          >
            SPONSORS
          </h2>
        </div>

        {/* Flex rather than grid, so a short last row stays centered. */}
        <ul className="flex w-full flex-wrap justify-center gap-8">
          {VISIBLE_SPONSORS.map((sponsor) => (
            <li key={sponsor.name} className={`${CARD_WIDTH} flex`}>
              <SponsorCard sponsor={sponsor} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
