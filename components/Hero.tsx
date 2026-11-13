import Image from "next/image";
import heroImage from "@/app/images/linda2.jpg";

const facts = [
  { title: "Ages 6–18", body: "Grouped by age and experience" },
  { title: "Software and robotics", body: "Taken separately or together" },
  { title: "Project-based", body: "Every learner builds something" },
  { title: "Schools welcome", body: "Clubs and timetabled lessons" },
];

export default function Hero() {
  return (
    <section id="home" className="pt-4 sm:pt-6">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[20px] lg:h-[620px]">
          <Image
            src={heroImage}
            alt="Children in an LSR coding class in Nairobi working on laptops with their tutor"
            priority
            sizes="(min-width: 1360px) 1360px, 100vw"
            className="h-[300px] w-full object-cover object-[50%_35%] sm:h-[420px] lg:absolute lg:inset-0 lg:h-full"
          />

          <div className="bg-ink px-6 py-8 text-white sm:px-10 sm:py-10 lg:absolute lg:bottom-10 lg:left-10 lg:max-w-[600px] lg:rounded-[20px]">
            <h1 className="text-[34px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[44px]">
              Coding and robotics classes for kids in Nairobi
            </h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-7 text-white/75">
              Children and teens aged 6 to 18 learn to build software and robots, taught by a
              software engineer and a robotics trainer.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#contact"
                className="rounded-xl bg-pink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                Book a trial class
              </a>
              <a href="#how-it-works" className="font-semibold text-white underline-offset-4 hover:underline">
                How classes work
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-line py-9 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact.title}>
              <p className="text-lg font-semibold text-ink sm:text-xl">{fact.title}</p>
              <p className="mt-1 text-[15px] text-muted">{fact.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
