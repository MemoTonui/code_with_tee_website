export default function MoreWays() {
  return (
    <section className="bench py-20 sm:py-24">
      <div className="container-wide grid gap-6 md:grid-cols-2">
        <article id="mentorship" className="scroll-mt-24 overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft">
          <div className="h-1.5 bg-teal-logo" aria-hidden="true" />
          <div className="p-7 sm:p-8">
            <h2 className="font-display text-[28px] font-extrabold leading-tight">One-on-one mentorship</h2>
            <p className="mt-1 font-hand text-[20px] font-bold text-teal">any level, ages 6–18</p>
            <p className="mt-3 text-[17px] leading-[1.6] text-muted">
              Individual sessions for learners who need a different pace, want to go deeper, or are
              working towards a specific goal.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-block text-[16px] font-bold underline decoration-2 underline-offset-[6px] hover:text-pink"
            >
              Ask about mentorship
            </a>
          </div>
        </article>

        <article id="jenga" className="scroll-mt-24 overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft">
          <div className="h-1.5 bg-pink" aria-hidden="true" />
          <div className="p-7 sm:p-8">
            <h2 className="font-display text-[28px] font-extrabold leading-tight">LSR Jenga</h2>
            <p className="mt-1 font-hand text-[20px] font-bold text-pink">coming soon</p>
            <p className="mt-3 text-[17px] leading-[1.6] text-muted">
              Our newest idea: schools come together, get the materials and compete to build a
              solution. Think of it as a hackathon for kids.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-block text-[16px] font-bold underline decoration-2 underline-offset-[6px] hover:text-pink"
            >
              Register interest
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
