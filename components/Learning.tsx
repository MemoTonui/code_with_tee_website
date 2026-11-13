const stages = [
  {
    ages: "6–8",
    name: "Explore",
    body: "Simple instructions, patterns and cause and effect. Students use Scratch to make stories, games and animations.",
    tools: "Scratch, games, animation",
  },
  {
    ages: "9–12",
    name: "Build",
    body: "Students write more code and turn their own ideas into working projects, from small websites to interactive programs.",
    tools: "Programming, web, projects",
  },
  {
    ages: "13–15",
    name: "Develop",
    body: "The problems get bigger. Students work with Python, JavaScript, web development and robotics, and learn to structure their code.",
    tools: "Python, JavaScript, robotics",
  },
  {
    ages: "16–18",
    name: "Engineer",
    body: "Students move into serious software projects: applications, APIs, databases, version control and robotics.",
    tools: "Applications, APIs, databases",
  },
];

export default function Learning() {
  return (
    <section id="learning" className="scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
            What they work on at each age
          </h2>
          <p className="mt-4 text-[17px] leading-7 text-muted">
            The tools change as they grow, and so do the problems. No experience is needed: we start
            each learner where they are.
          </p>
        </div>

        <ol className="mt-12 border-t border-line">
          {stages.map((s) => (
            <li
              key={s.ages}
              className="grid gap-3 border-b border-line py-7 md:grid-cols-[160px_1fr_240px] md:items-baseline md:gap-10"
            >
              <div>
                <p className="text-[32px] font-bold leading-none tracking-[-0.02em]">{s.ages}</p>
                <p className="mt-2 font-semibold text-pink">{s.name}</p>
              </div>
              <p className="max-w-[60ch] text-[16px] leading-7 text-muted">{s.body}</p>
              <p className="text-[15px] text-muted">
                <span className="font-semibold text-ink">Works with: </span>
                {s.tools}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-[64ch] text-[15px] leading-6 text-muted">
          There isn't one project every student has to finish. Projects grow with their skills, and
          the instructor adjusts the work to match where each student is.
        </p>
      </div>
    </section>
  );
}
