const ways = [
  {
    id: "bootcamps",
    name: "Holiday bootcamps",
    body: "Short, hands-on camps during the school holidays. Learners build one project from the first day to the last, and take home something that works.",
    note: "next: December, ages 10–15, 4 days",
    noteColor: "text-pink",
    cta: { label: "Join a holiday bootcamp", href: "#contact" },
    band: "bg-yellow",
  },
  {
    id: "partnerships",
    name: "School and organisation partnerships",
    body: "Coding, software engineering and robotics taught at your school during the term, or for your organisation, on a schedule that works for you.",
    note: "lessons, clubs or weekend classes",
    noteColor: "text-teal",
    cta: { label: "Partner with us", href: "#contact" },
    band: "bg-ink",
  },
  {
    id: "mentorship",
    name: "One-on-one mentorship",
    body: "Individual sessions for learners who need a different pace, want to go deeper, or are working towards a specific goal.",
    note: "any level, any age 6–18",
    noteColor: "text-teal",
    cta: { label: "Ask about mentorship", href: "#contact" },
    band: "bg-teal-logo",
  },
  {
    id: "jenga",
    name: "LSR Jenga",
    body: "A term-long challenge. School and family teams build a software or robotics project, then show it to judges on challenge day.",
    note: "coming soon",
    noteColor: "text-pink",
    cta: null,
    band: "bg-pink",
  },
];

export default function Ways() {
  return (
    <section id="ways" className="paper scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
          Ways to learn with LSR
        </h2>
        <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-muted">
          We don't run a learning centre. Instead, we bring hands-on coding and robotics to where
          learners already are: the school holidays, their school, or one-on-one.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ways.map((w) => (
            <article
              key={w.id}
              id={w.id}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft"
            >
              <div className={`h-1.5 ${w.band}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="font-display text-[26px] font-extrabold leading-tight">{w.name}</h3>
                <p className={`mt-1 font-hand text-[20px] font-bold ${w.noteColor}`}>{w.note}</p>
                <p className="mt-3 flex-1 text-[17px] leading-[1.6] text-muted">{w.body}</p>
                {w.cta && (
                  <a
                    href={w.cta.href}
                    className="mt-6 w-fit text-[16px] font-bold underline decoration-2 underline-offset-[6px] hover:text-pink"
                  >
                    {w.cta.label}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
