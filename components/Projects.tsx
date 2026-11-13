const projects = [
  { title: "A game", body: "Characters, rules, challenges and worlds. Then they change them and see what happens." },
  { title: "A website", body: "An idea turned into a real page that someone else can open and use." },
  { title: "An app", body: "Something useful, fun, or specific to an idea only they had." },
  { title: "A robot", body: "Code that reads sensors, drives motors and reacts to the world around it." },
  { title: "An animation", body: "Programming as a way to tell a story and bring an idea to life." },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-ink py-20 text-white sm:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
            What students make
          </h2>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-7 text-white/70">
            Projects give students a reason to learn. What each one builds depends on their age,
            experience and interests.
          </p>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.title} className="border-t border-white/15 py-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-[16px] leading-7 text-white/70">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
