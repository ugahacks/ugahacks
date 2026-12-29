import Image from "next/image";
import teamPhoto from "~/assets/team/ugahacks-12-team.jpg";
import { TEAM_PAGE_URL } from "~/config/site";

export default function Team() {
  return (
    <section
      id="team"
      className="relative flex min-h-[760px] scroll-mt-nav items-center justify-center overflow-hidden bg-paper px-6 py-20 sm:min-h-[900px] sm:px-10 lg:min-h-[920px] lg:px-16 lg:py-24"
      aria-labelledby="team-heading"
    >
      <Image
        src="/Vector.png"
        alt=""
        width={82}
        height={82}
        className="pointer-events-none absolute top-[11%] left-[10%] hidden h-auto w-16 sm:block lg:top-[5%] lg:left-[12%] lg:w-[82px]"
        style={{ height: "auto" }}
        aria-hidden="true"
      />
      <Image
        src="/Clip path group.png"
        alt=""
        width={560}
        height={577}
        className="pointer-events-none absolute top-[3%] -right-[12%] hidden h-auto w-[38%] max-w-[560px] lg:top-[-10%] lg:right-[1%] lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-[610px] flex-col items-center pt-8 sm:pt-0 lg:absolute lg:top-[95px] lg:left-1/2 lg:w-[42vw] lg:max-w-[610px] lg:-translate-x-1/2 lg:pt-0">
        <div className="relative flex w-full flex-col items-center">
          <div className="relative z-10 flex w-full max-w-[270px] flex-col items-center sm:max-w-[360px] lg:max-w-[270px]">
            <p className="w-full rounded-[3px] bg-ink px-3 py-1.5 text-center text-[10px] leading-tight font-bold whitespace-nowrap text-paper sm:text-[12px] lg:text-[11px]">
              CASE FILE — LEAD INVESTIGATORS
            </p>
            <h2
              id="team-heading"
              className="mt-4 font-heading text-[38px] leading-none font-bold tracking-case text-sepia sm:text-[50px]"
            >
              Our Team
            </h2>
          </div>

          <Image
            src="/Figma Hackathon (1) 1.png"
            alt=""
            width={193}
            height={153}
            className="pointer-events-none absolute -top-2 left-1/2 z-20 w-20 -translate-x-1/2 sm:-top-1 sm:w-[115px] lg:top-[112px] lg:w-[125px]"
            aria-hidden="true"
          />

          {/* Same tilted ink card as the Figma frame (`Shape with text-1.png`),
              drawn in CSS so its height follows the group photo. */}
          <figure className="relative mt-10 w-full max-w-[410px] -rotate-[1.5deg] rounded-[3px] bg-ink p-[3%] pb-0 sm:mt-12 sm:max-w-[610px] lg:mt-6">
            <Image
              src={teamPhoto}
              alt="The UGAHacks 12 organizing team posed on the steps of a brick campus building"
              sizes="(min-width: 640px) 610px, 410px"
              placeholder="blur"
              className="h-auto w-full"
            />
            <figcaption className="py-[4%] text-center font-heading text-[11px] font-bold tracking-case text-paper sm:text-[15px] lg:text-[17px]">
              THE UGA HACKS 12 TEAM
            </figcaption>
          </figure>
        </div>

        <a
          href={TEAM_PAGE_URL}
          className="mt-7 inline-flex min-h-11 w-[252px] items-center justify-center rounded-full bg-board-green px-5 text-center text-[15px] font-bold tracking-case text-paper transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-board-green sm:mt-8 sm:w-[300px] sm:text-[19px]"
        >
          Visit Team Page
        </a>
      </div>
    </section>
  );
}
