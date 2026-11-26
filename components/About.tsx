import Image, { type StaticImageData } from "next/image";
import teePhoto from "@/app/images/linda.jpg";
import alfredPhoto from "@/app/images/alfie.jpg";

type Person = {
  name: string;
  role: string;
  photo: StaticImageData;
  alt: string;
  position: string;
  tilt: string;
  tape: string;
  bio: React.ReactNode[];
  quote?: string;
};

const team: Person[] = [
  {
    name: "Linda Tonui",
    role: "founder",
    photo: teePhoto,
    alt: "Linda Tonui, founder of LSR, working on an electronics project",
    position: "object-[50%_30%]",
    tilt: "-rotate-[1.5deg]",
    tape: "left-8 -rotate-[6deg]",
    bio: [
      "I'm a software engineer. I've spent years building software, solving problems and figuring out how technology works behind the scenes.",
      "One of my favourite things is the moment something finally clicks, especially when I get to help someone else get there.",
      "That's why I started LSR: a place where children and teenagers can explore technology, ask questions, make mistakes and build things without feeling they need to know everything first.",
    ],
  },
  {
    name: "Alfred Mboya",
    role: "robotics",
    photo: alfredPhoto,
    alt: "Alfred Mboya, LSR robotics trainer",
    position: "object-[50%_18%]",
    tilt: "rotate-[1.5deg]",
    tape: "right-8 rotate-[5deg]",
    bio: [
      "Alfred is a robotics trainer and mentor with over eight years of experience helping young people discover what they can do with technology.",
      "He served on the board at Playpoint when robotics competitions were introduced to the Kenya Science Fair, and has led robotics training at Ischool Climate Consultancy and the Kenya STEM Ecosystem. He is now Lead Robotics Consultant at Edu Cater Global.",
    ],
    quote:
      "Every child deserves the opportunity to discover what they're capable of. Sometimes all they need is the right exposure and someone to guide them.",
  },
];

export default function About() {
  return (
    <section id="about" className="paper scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
          Who teaches your child
        </h2>

        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-14">
          {team.map((p) => (
            <article key={p.name}>
              <div className={`print relative ${p.tilt}`}>
                <span className={`tape -top-3 ${p.tape}`} aria-hidden="true" />
                <Image
                  src={p.photo}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className={`block aspect-[4/3] w-full object-cover ${p.position}`}
                />
                <p className="pt-2 text-center font-hand text-[22px] font-bold leading-tight">
                  {p.name}, <span className="text-pink">{p.role}</span>
                </p>
              </div>

              <div className="mt-8 space-y-4 text-[17px] leading-[1.6] text-muted">
                {p.bio.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {p.quote && (
                <figure className="mt-7 rounded-[6px] border border-ink/10 bg-white p-5 shadow-soft">
                  <blockquote className="font-display text-[19px] font-bold leading-[1.4]">“{p.quote}”</blockquote>
                  <figcaption className="mt-2 font-hand text-[19px] font-bold text-teal">Alfred</figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
