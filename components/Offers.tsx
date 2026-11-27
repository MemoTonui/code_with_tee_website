const offers = [
  {
    id: "mentorship",
    name: "One-on-one mentorship",
    hook: "Their pace. Their questions. Their project.",
    body: "Personal sessions with an engineer who builds software for a living. Ideal for the child who's curious, stuck, or already ahead of the class.",
    cta: { label: "Book a mentorship session", href: "#contact" },
    band: "bg-teal-logo",
    hookColor: "text-teal",
  },
  {
    id: "bootcamps",
    name: "Holiday bootcamps",
    hook: "Swap holiday screen time for something they built.",
    body: "A few days, one working project they can show off, and a real answer to the question: is tech their thing?",
    cta: { label: "See the next bootcamp", href: "/bootcamps" },
    band: "bg-yellow",
    hookColor: "text-pink",
  },
  {
    id: "lsr-to-schools",
    name: "LSR to Schools",
    hook: "Hands-on tech in your classroom, without hiring a tech teacher.",
    body: "We teach your learners directly, or train your teachers to keep it going. Practical, project-based and aligned with CBC.",
    cta: { label: "Bring LSR to your school", href: "#schools" },
    band: "bg-ink",
    hookColor: "text-teal",
  },
  {
    id: "jenga",
    name: "LSR Jenga",
    hook: "Coming soon: schools go head to head.",
    body: "Teams get the materials, a real problem and a deadline. The best solution wins. A hackathon built for kids.",
    cta: { label: "Register your school's interest", href: "#contact" },
    band: "bg-pink",
    hookColor: "text-pink",
  },
];

export default function Offers() {
  return (
    <section id="offers" className="paper scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
          Four ways to get your child building
        </h2>
        <p className="mt-4 max-w-[40rem] text-[18px] leading-[1.6] text-muted">
          Start one-on-one, spend the holidays at a bootcamp, or bring LSR into your school. Whichever
          way in, they leave with something they made themselves.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {offers.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft"
            >
              <div className={`h-1.5 ${o.band}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="font-display text-[26px] font-extrabold leading-tight">{o.name}</h3>
                <p className={`mt-1 font-hand text-[21px] font-bold leading-snug ${o.hookColor}`}>{o.hook}</p>
                <p className="mt-3 flex-1 text-[17px] leading-[1.6] text-muted">{o.body}</p>
                <a
                  href={o.cta.href}
                  className="mt-6 w-fit text-[16px] font-bold underline decoration-2 underline-offset-[6px] hover:text-pink"
                >
                  {o.cta.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
