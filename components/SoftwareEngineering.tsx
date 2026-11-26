const subjects = [
  {
    id: "software",
    name: "Software engineering",
    note: "screens, apps, websites",
    body: "Students learn how software is designed, written, tested and improved. They start with programming and grow into real applications, and learn what to do when the code doesn't work.",
    topics: ["Programming", "Web development", "Apps", "APIs", "Databases", "Debugging"],
    band: "bg-ink",
    noteColor: "text-pink",
  },
  {
    id: "robotics",
    name: "Robotics",
    note: "wires, sensors, motors",
    body: "Students connect software to the physical world. Code stops living only on a screen: it reads a sensor, makes a decision and moves something real.",
    topics: ["Electronics", "Sensors", "Microcontrollers", "Motors", "Control systems", "Automation"],
    band: "bg-teal-logo",
    noteColor: "text-teal",
  },
];

export default function SoftwareEngineering() {
  return (
    <section id="what-they-learn" className="bench scroll-mt-20 pb-12 pt-20 sm:pt-24">
      <div className="container-wide">
        <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
          Two subjects, taken separately or together
        </h2>
        <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-muted">
          Your child can focus on one or explore both. They meet in the same place: understanding a
          problem well enough to build a solution.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {subjects.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-24 overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft"
            >
              <div className={`h-1.5 ${s.band}`} aria-hidden="true" />
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-[28px] font-extrabold leading-tight">{s.name}</h3>
                  <p className={`font-hand text-[20px] font-bold ${s.noteColor}`}>{s.note}</p>
                </div>
                <p className="mt-3 text-[17px] leading-[1.6] text-muted">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${s.name} topics`}>
                  {s.topics.map((t) => (
                    <li key={t} className="rounded-full bg-bench px-3 py-1 text-[14px] font-bold">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
