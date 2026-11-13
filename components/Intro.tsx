import Image from "next/image";
import classPhoto from "@/app/images/linda-teaching.jpg";

const steps = [
  {
    title: "Understand the problem",
    body: "Before reaching for the keyboard, students work out what they're actually trying to solve.",
  },
  {
    title: "Build a solution",
    body: "They turn the idea into code: a program, a website or a robot that moves.",
  },
  {
    title: "Find what went wrong",
    body: "Bugs aren't treated as failure. They're something to investigate, understand and fix.",
  },
];

export default function Intro() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Image
          src={classPhoto}
          alt="Tee helping a group of young learners with a coding exercise"
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-[4/3] w-full rounded-[20px] object-cover"
        />

        <div>
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
            What happens in a class
          </h2>
          <p className="mt-4 max-w-[56ch] text-[17px] leading-7 text-muted">
            Students don't spend their sessions copying code from a screen. They make things, ask
            questions, get stuck and work out what to do next, with help close by.
          </p>

          <ol className="mt-9 space-y-7">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[40px_1fr] gap-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-mist font-semibold text-ink"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-[16px] leading-7 text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-9 border-t border-line pt-6 text-[16px] leading-7 text-muted">
            Then they do it again with something a little harder. That loop is where our name comes
            from: <span className="font-semibold text-ink">Learn. Solve. Repeat.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
