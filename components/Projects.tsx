const projects = [
  { title: "A game", body: "Characters, rules, challenges and worlds. Then they change them and see what happens." },
  { title: "A website", body: "An idea turned into a real page that someone else can open and use." },
  { title: "An app", body: "Something useful, fun, or specific to an idea only they had." },
  { title: "A robot", body: "Code that reads sensors, drives motors and reacts to the world around it." },
  { title: "An animation", body: "Programming as a way to tell a story and bring an idea to life." },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t-[3px] border-ink bg-ink py-20 text-white sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="container-wide grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
            What students make
          </h2>
          <p className="mt-4 max-w-[26rem] text-[18px] leading-[1.6] text-white/75">
            Projects give students a reason to learn. What each one builds depends on their age,
            experience and interests.
          </p>
          <p className="mt-8 -rotate-[3deg] font-hand text-[24px] font-bold text-yellow">
            and sometimes something
            <br />
            nobody has thought of yet
          </p>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.title} className="border-t-2 border-white/20 py-6">
              <h3 className="font-display text-[24px] font-bold">{p.title}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.6] text-white/75">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
