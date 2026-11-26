import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import classPhoto from "@/app/images/linda-teaching.jpg";
import labPhoto from "@/app/images/linda2.jpg";

const path = "/for-schools";

export const metadata = pageMetadata({
  title: "Coding and Robotics Programmes for Schools in Kenya",
  description:
    "Coding, software engineering and robotics for your learners, taught by LSR or by your own teachers. After-school clubs, school bootcamps and teacher training, aligned with CBC.",
  path,
});

const packages = [
  {
    name: "LSR Club",
    note: "after school, every term",
    body: "One session a week for 10 weeks, after classes end. LSR trainers bring the kits and run every session.",
    facts: [
      ["How often", "Weekly, 10 weeks a term"],
      ["Who teaches", "LSR trainers"],
      ["Ends with", "A showcase for parents"],
    ],
    band: "bg-yellow",
  },
  {
    name: "School Bootcamp",
    note: "half-term or holidays",
    body: "3 to 5 intensive days at your school. Learners build one project from start to finish.",
    facts: [
      ["How often", "Once, or each holiday"],
      ["Who teaches", "LSR trainers"],
      ["Ends with", "A finished project each"],
    ],
    band: "bg-pink",
  },
  {
    name: "Teach It",
    note: "your teachers, our curriculum",
    body: "We train your teachers, give them the LSR curriculum and support them through the term.",
    facts: [
      ["How often", "Every lesson, all term"],
      ["Who teaches", "Your own teachers"],
      ["Ends with", "Lasting skills in your staff"],
    ],
    band: "bg-teal-logo",
  },
];

const gets = [
  "A curriculum mapped to CBC competencies",
  "Kits for every session",
  "Certificates for every learner",
  "An end-of-term showcase parents can attend",
  "A short report each term on what learners built",
  "A place for your teams in LSR Jenga",
];

const steps = [
  { title: "Talk to us", body: "Tell us your learners' ages, numbers and timetable." },
  { title: "Get a proposal", body: "We suggest the right package and send a quote." },
  { title: "Start the term", body: "Sessions begin, and you get a report at the end." },
];

export default function ForSchoolsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For schools", path },
        ])}
      />
      <Header />
      <main>
        <section className="bench overflow-hidden">
          <div className="container-wide grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16">
            <div>
              <p className="font-hand text-[24px] font-bold text-pink">for schools and organisations</p>
              <h1 className="mt-2 font-display text-[42px] font-extrabold leading-[1] tracking-[-0.02em] sm:text-[60px] lg:text-[66px]">
                Coding and robotics your learners will actually build with.
              </h1>
              <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.6] text-muted sm:text-[20px]">
                LSR brings hands-on software engineering and robotics to your school, taught by our
                trainers or by your own teachers, and aligned with CBC.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="/#contact"
                  className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  Request a proposal
                </a>
                <a href="#packages" className="text-[17px] font-bold underline underline-offset-[6px]">
                  Compare the packages
                </a>
              </div>
            </div>
            <div className="relative mx-2 mb-6 mt-6 sm:mx-8 lg:mx-0 lg:mt-0">
              <p className="absolute -top-12 right-0 z-10 rotate-[4deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
                in your classroom,
                <br />
                on your timetable
              </p>
              <div className="print relative rotate-[1.6deg]">
                <span className="tape -top-3.5 left-[44%] -rotate-[4deg]" aria-hidden="true" />
                <Image
                  src={classPhoto}
                  alt="Linda teaching a group of learners in an LSR session"
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="block aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="packages" className="paper scroll-mt-20 py-20 sm:py-24">
          <div className="container-wide">
            <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
              Three ways to bring LSR to your school
            </h2>
            <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-muted">
              Pick one, or combine them. A school can start with a club, then add Teach It when its
              own teachers are ready to take over.
            </p>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {packages.map((p) => (
                <article
                  key={p.name}
                  className="flex flex-col overflow-hidden rounded-[6px] border border-ink/10 bg-white shadow-soft"
                >
                  <div className={`h-1.5 ${p.band}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-[28px] font-extrabold leading-tight">{p.name}</h3>
                    <p className="font-hand text-[20px] font-bold text-pink">{p.note}</p>
                    <p className="mt-3 text-[17px] leading-[1.6] text-muted">{p.body}</p>
                    <dl className="mt-6 flex-1 divide-y divide-line border-t border-line text-[15px]">
                      {p.facts.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[110px_1fr] gap-3 py-2.5">
                          <dt className="text-muted">{k}</dt>
                          <dd className="font-bold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bench py-20 sm:py-24">
          <div className="container-wide grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
                What every partner school gets
              </h2>
              <ul className="mt-8 grid gap-3 text-[18px] sm:grid-cols-2">
                {gets.map((g) => (
                  <li key={g} className="flex gap-3">
                    <span className="font-hand text-[22px] font-bold text-pink" aria-hidden="true">
                      ✓
                    </span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="print relative mx-2 -rotate-[1.4deg] sm:mx-8 lg:mx-0">
              <span className="tape -top-3 right-10 rotate-[5deg]" aria-hidden="true" />
              <Image
                src={labPhoto}
                alt="Learners working on laptops in an LSR session"
                sizes="(min-width: 1024px) 480px, 92vw"
                className="block aspect-[4/3] w-full object-cover object-[50%_40%]"
              />
            </div>
          </div>
        </section>

        <section className="paper py-20 sm:py-24">
          <div className="container-wide">
            <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
              How to get started
            </h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-l border-ink/15 pl-5">
                  <p className="font-hand text-[22px] font-bold text-pink">step {i + 1}</p>
                  <h3 className="font-display text-[24px] font-bold">{s.title}</h3>
                  <p className="mt-1 text-[17px] leading-[1.6] text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bench py-16 sm:py-20">
          <div className="container-wide grid items-center gap-10 rounded-[8px] bg-ink p-8 text-white shadow-soft sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <p className="font-hand text-[24px] font-bold text-yellow">for companies</p>
              <h2 className="mt-1 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
                Sponsor a school
              </h2>
              <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-white/75">
                Fund the full LSR programme in a public school: weekly sessions, kits and a team in
                LSR Jenga. You get a termly impact report with learners reached and projects built.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <a
                href="/#contact"
                className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                Partner with us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
