const stages = [
  {
    ages: "6–8",
    name: "Explore",
    body: "Simple instructions, patterns and cause and effect. Stories, games and animations in Scratch.",
    tools: "Scratch, games, animation",
  },
  {
    ages: "9–12",
    name: "Build",
    body: "More real code. Their own ideas become working projects, from small websites to interactive programs.",
    tools: "programming, web, projects",
  },
  {
    ages: "13–15",
    name: "Develop",
    body: "Bigger problems with Python, JavaScript, web development and robotics, and how to structure code.",
    tools: "Python, JavaScript, robotics",
  },
  {
    ages: "16–18",
    name: "Engineer",
    body: "Serious software projects: applications, APIs, databases, version control and robotics.",
    tools: "apps, APIs, databases",
  },
];

const marks = ["6", "9", "13", "16", "18"];

export default function Learning() {
  return (
    <section id="learning" className="paper scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
          What your child works on, from 6 to 18
        </h2>
        <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-muted">
          The tools grow with them. Every learner starts where they are, so no experience is needed.
        </p>

        {/* Ruler: desktop only, the stages carry the same info on mobile */}
        <div
          className="ruler relative mt-14 hidden h-[64px] rounded-[6px] border-[3px] border-ink md:block"
          aria-hidden="true"
        >
          {marks.map((m, i) => (
            <span
              key={m}
              className="absolute bottom-1.5 -translate-x-1/2 font-display text-[22px] font-extrabold"
              style={{ left: `${i === 0 ? 2 : i === marks.length - 1 ? 98 : i * 25}%` }}
            >
              {m}
            </span>
          ))}
        </div>

        <ol className="mt-10 grid gap-y-8 md:mt-0 md:grid-cols-4">
          {stages.map((s) => (
            <li key={s.ages} className="border-l-[3px] border-ink pl-5 pr-4 md:pt-7">
              <p className="font-bold text-pink">Ages {s.ages}</p>
              <h3 className="mt-0.5 font-display text-[26px] font-extrabold">{s.name}</h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-muted">{s.body}</p>
              <p className="mt-3 font-hand text-[19px] font-bold text-teal">{s.tools}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-[44rem] text-[16px] leading-[1.6] text-muted">
          There isn't one project every student has to finish. Projects grow with their skills, and
          the instructor adjusts the work to match where each student is.
        </p>
      </div>
    </section>
  );
}
