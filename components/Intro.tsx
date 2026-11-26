import Image from "next/image";
import labPhoto from "@/app/images/linda2.jpg";

const steps = [
  {
    title: "Understand the problem",
    body: "Before reaching for the keyboard, students work out what they're actually trying to solve.",
    tilt: "lg:-rotate-[1.2deg]",
  },
  {
    title: "Build a solution",
    body: "They turn the idea into code: a program, a website or a robot that moves.",
    tilt: "lg:rotate-[0.8deg]",
  },
  {
    title: "Find what went wrong",
    body: "Bugs aren't failure. They're something to investigate, understand and fix.",
    tilt: "lg:-rotate-[0.6deg]",
  },
];

export default function Intro() {
  return (
    <section id="how-it-works" className="paper scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
              What happens in a session
            </h2>
            <p className="mt-4 max-w-[36rem] text-[18px] leading-[1.6] text-muted">
              Students don't spend their sessions copying code off a screen. They make things, ask
              questions, get stuck and work out what to do next, with help close by.
            </p>
          </div>
          <div className="print relative hidden -rotate-[1.2deg] lg:block">
            <span className="tape -top-3 right-10 rotate-[5deg]" aria-hidden="true" />
            <Image
              src={labPhoto}
              alt="Children in an LSR class working on laptops with their tutor"
              sizes="560px"
              className="block aspect-[16/9] w-full object-cover object-[50%_40%]"
            />
          </div>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={`rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft ${s.tilt}`}>
              <p className="font-hand text-[22px] font-bold text-pink">step {i + 1}</p>
              <h3 className="mt-1 font-display text-[24px] font-bold leading-[1.15]">{s.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.55] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-[44rem] text-[18px] leading-[1.6] text-muted">
          Then they do it again with something a little harder. That loop is where our name comes
          from: <strong className="text-ink">Learn. Solve. Repeat.</strong>
        </p>
      </div>
    </section>
  );
}
