const options = [
  {
    name: "We teach your learners",
    body: "LSR trainers run the sessions at your school, with the kits, the lesson plans and an end-of-term showcase your parents will love.",
  },
  {
    name: "We train your teachers",
    body: "Your staff learn to teach it themselves, with our curriculum and our support through the term. The skills stay at your school.",
  },
];

const gets = [
  "Lessons aligned with CBC competencies",
  "Kits for every session",
  "Certificates for every learner",
  "An end-of-term showcase for parents",
];

export default function Schools() {
  return (
    <section id="schools" className="bench scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="font-hand text-[24px] font-bold text-pink">LSR to Schools</p>
          <h2 className="mt-1 max-w-[36rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
            Make tech the lesson your learners can't wait for
          </h2>
          <p className="mt-4 max-w-[36rem] text-[18px] leading-[1.6] text-muted">
            Coding, software engineering and robotics, taught hands-on. Learners don't just hear about
            technology: they build with it, and parents see the results.
          </p>

          <ul className="mt-10 space-y-6">
            {options.map((o) => (
              <li key={o.name} className="border-l border-ink/15 pl-5">
                <h3 className="font-display text-[22px] font-bold">{o.name}</h3>
                <p className="mt-1 max-w-[34rem] text-[17px] leading-[1.6] text-muted">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start rounded-[6px] border border-ink/10 bg-white p-7 shadow-soft sm:p-8">
          <h3 className="font-display text-[24px] font-extrabold">What your school gets</h3>
          <ul className="mt-5 space-y-3 text-[17px]">
            {gets.map((g) => (
              <li key={g} className="flex gap-3">
                <span className="font-hand text-[22px] font-bold leading-none text-pink" aria-hidden="true">
                  ✓
                </span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-[10px] bg-ink px-6 py-3.5 text-[17px] font-bold text-white transition-colors hover:bg-pink"
          >
            Request a proposal
          </a>
          <p className="mt-3 text-[15px] leading-[1.5] text-muted">
            We'll send options and pricing after a short call.
          </p>
        </div>
      </div>
    </section>
  );
}
