const subjects = [
  {
    id: "software",
    name: "Software engineering",
    body: "Students learn how software is designed, written, tested and improved. They start with programming and grow into real applications, and learn what to do when the code doesn't work.",
    topics: "Programming, web development, apps, APIs, databases and debugging.",
    bar: "bg-ink",
  },
  {
    id: "robotics",
    name: "Robotics",
    body: "Students connect software to the physical world. Code stops living only on a screen: it reads a sensor, makes a decision and moves something real.",
    topics: "Electronics, sensors, microcontrollers, motors, control systems and automation.",
    bar: "bg-teal",
  },
];

export default function SoftwareEngineering() {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="container-wide">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
            Two subjects, taught separately or together
          </h2>
          <p className="mt-4 text-[17px] leading-7 text-muted">
            Your child can focus on one or explore both. They meet in the same place: understanding
            a problem well enough to build a solution.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {subjects.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-24 rounded-[20px] bg-white p-7 sm:p-9">
              <span className={`block h-1.5 w-12 rounded-full ${s.bar}`} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-bold">{s.name}</h3>
              <p className="mt-3 text-[16px] leading-7 text-muted">{s.body}</p>
              <p className="mt-5 text-[16px] leading-7">
                <span className="font-semibold">Topics include: </span>
                <span className="text-muted">{s.topics}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
