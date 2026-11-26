// Seasonal strip under the hero. Update the facts each holiday.
const facts = [
  { label: "When", value: "December" },
  { label: "Ages", value: "10–15" },
  { label: "Length", value: "4 days" },
];

export default function NextBootcamp() {
  return (
    <section className="paper py-10">
      <div className="container-wide grid items-center gap-6 rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft sm:p-7 lg:grid-cols-[1fr_auto_auto] lg:gap-10">
        <div>
          <p className="font-hand text-[22px] font-bold text-pink">next holiday bootcamp</p>
          <p className="font-display text-[24px] font-extrabold leading-tight sm:text-[28px]">
            Build a phone-controlled project in four days
          </p>
        </div>
        <dl className="flex gap-8">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[14px] text-muted">{f.label}</dt>
              <dd className="whitespace-nowrap font-display text-[22px] font-extrabold">{f.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href="/bootcamps"
          className="w-fit shrink-0 rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
        >
          Book a place
        </a>
      </div>
    </section>
  );
}
