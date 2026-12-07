import Image from "next/image";
import classPhoto from "@/app/images/lsr-hero-varied-students.jpg";
import benchPhoto from "@/app/images/linda1.jpg";

const ticks = ["no experience needed", "software or robotics, or both", "every learner builds something"];

export default function Hero() {
  return (
    <section id="home" className="bench overflow-hidden">
      <div className="container-wide grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-16">
        <div>
          <h1 className="font-display text-[44px] font-extrabold leading-[1] tracking-[-0.02em] sm:text-[60px] lg:text-[72px]">
            Coding and robotics classes where your child builds real things.
          </h1>
          <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.6] text-muted sm:text-[20px]">
            For ages 6 to 18 in Nairobi. Students write code, wire up sensors and make a robot move,
            with an engineer beside them when it doesn't work the first time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="/bootcamps"
              className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5 "
            >
              Join a holiday bootcamp
            </a>
            <a href="#schools" className="text-[17px] font-bold underline underline-offset-[6px]">
              Schools: request a proposal
            </a>
          </div>

          <ul className="mt-9 font-hand text-[22px] font-bold leading-[1.45] text-pink sm:text-[24px]">
            {ticks.map((t) => (
              <li key={t}>✓ {t}</li>
            ))}
          </ul>
        </div>

        <div className="relative mx-2 mb-10 mt-6 sm:mx-8 lg:mx-0 lg:mt-0">
          <p className="absolute -top-12 right-0 z-10 rotate-[4deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
            A real LSR class,
            <br />
            Nairobi
          </p>

          <div className="print relative rotate-[1.6deg]">
            <span className="tape -top-3.5 left-[44%] -rotate-[4deg]" aria-hidden="true" />
            <Image
              src={classPhoto}
              alt="Linda helping a group of children with a coding exercise in an LSR class in Nairobi"
              priority
              sizes="(min-width: 1024px) 560px, 92vw"
              className="block aspect-[5/6] w-full object-cover"
            />
          </div>

          <div className="print absolute -bottom-12 -right-2 w-[44%] -rotate-[5deg] p-2 sm:-right-6 sm:w-[210px]">
            <Image
              src={benchPhoto}
              alt="Young learners working at computers during an LSR class"
              sizes="210px"
              className="block aspect-[3/2] w-full object-cover"
            />
          </div>

          <p className="absolute -bottom-16 -left-2 hidden -rotate-[5deg] font-hand text-[25px] font-bold leading-[1.1] text-pink sm:block lg:-left-14">
            the “it works!”
            <br />
            moment
          </p>
        </div>
      </div>
    </section>
  );
}
