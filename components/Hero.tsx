import Image from "next/image";
import classPhoto from "@/app/images/class-hero-wide.jpg";
import benchPhoto from "@/app/images/linda1.jpg";

const ticks = ["no experience needed", "software or robotics, or both", "every learner builds something"];

export default function Hero() {
  return (
    <section id="home" className="bench overflow-hidden">
      {/* Text: headline left, intro and buttons right */}
      <div className="container-wide grid gap-8 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:pt-16">
        <h1 className="font-display text-[44px] font-extrabold leading-[1] tracking-[-0.02em] sm:text-[60px] lg:text-[68px]">
          Coding and robotics classes where your child builds real things.
        </h1>
        <div>
          <p className="max-w-[34rem] text-[19px] leading-[1.6] text-muted">
            For ages 6 to 18 in Nairobi. Students write code, wire up sensors and make a robot move,
            with an engineer beside them when it doesn't work the first time.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:flex-nowrap">
            <a
              href="/bootcamps"
              className="shrink-0 whitespace-nowrap rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Join a holiday bootcamp
            </a>
            <a href="#schools" className="whitespace-nowrap text-[17px] font-bold underline underline-offset-[6px]">
              Schools: request a proposal
            </a>
          </div>
        </div>
      </div>

      {/* Wide photo of the whole class */}
      <div className="container-wide relative pb-20 pt-16 lg:pb-24">
        <p className="absolute right-2 top-6 z-10 rotate-[3deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
          A real LSR class, Nairobi
        </p>

        <div className="print relative mx-1 rotate-[0.8deg] sm:mx-4">
          <span className="tape -top-3.5 left-[46%] -rotate-[3deg]" aria-hidden="true" />
          <Image
            src={classPhoto}
            alt="Linda helping a group of children with a coding exercise in an LSR class in Nairobi"
            priority
            sizes="(min-width: 1232px) 1168px, 94vw"
            className="block h-auto w-full"
          />
        </div>

        <div className="print absolute bottom-24 right-0 hidden w-[210px] -rotate-[5deg] p-2 md:block lg:-right-4">
          <Image
            src={benchPhoto}
            alt="Young learners working at computers during an LSR class"
            sizes="230px"
            className="block aspect-[3/2] w-full object-cover"
          />
        </div>

        <ul className="mt-8 font-hand text-[22px] font-bold leading-[1.45] text-pink sm:text-[24px] md:max-w-[60%]">
          {ticks.map((t) => (
            <li key={t}>✓ {t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
