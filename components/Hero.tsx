import Image from "next/image";
import classPhoto from "@/app/images/linda-teaching.jpg";
import benchPhoto from "@/app/images/linda1.jpg";

const chips = ["Ages 6–18", "Software and robotics", "Project-based", "No experience needed"];

export default function Hero() {
  return (
    <section id="home" className="bench overflow-hidden">
      <div className="container-wide grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-16">
        <div>
          <h1 className="font-display text-[44px] font-extrabold leading-[1] tracking-[-0.02em] sm:text-[60px] lg:text-[72px]">
            Coding and robotics classes where Nairobi kids build real things.
          </h1>
          <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.6] text-muted sm:text-[20px]">
            Ages 6 to 18. Your child writes code, wires up sensors and makes a robot move, with an
            engineer beside them when it doesn't work the first time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-press transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Book a trial class
            </a>
            <a href="#learning" className="text-[17px] font-bold underline underline-offset-[6px]">
              See what they learn at each age
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <li key={c} className="rounded-full border-2 border-ink bg-white px-4 py-1.5 text-[15px] font-bold">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-2 mb-10 sm:mx-8 lg:mx-0">
          <p className="absolute -top-12 right-0 z-10 rotate-[4deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
            A real LSR class,
            <br />
            Nairobi
          </p>

          <div className="print relative rotate-[1.6deg]">
            <span className="tape -top-3.5 left-[44%] -rotate-[4deg]" aria-hidden="true" />
            <Image
              src={classPhoto}
              alt="Tee helping a group of children with a coding exercise in an LSR class in Nairobi"
              priority
              sizes="(min-width: 1024px) 560px, 92vw"
              className="block aspect-[4/3] w-full object-cover"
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
