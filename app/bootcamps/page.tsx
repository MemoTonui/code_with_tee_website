import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/seo/JsonLd";
import classPhoto from "@/app/images/linda-teaching.jpg";
import teePhoto from "@/app/images/linda.jpg";
import alfredPhoto from "@/app/images/alfie.jpg";

const path = "/bootcamps";

export const metadata = pageMetadata({
  title: "Holiday Coding and Robotics Bootcamps for Kids in Nairobi",
  description:
    "Hands-on holiday coding and robotics bootcamps in Nairobi. Learners build one working project from scratch and find out whether tech is their thing.",
  path,
});

// Every bootcamp follows these stages; the project itself changes each time.
const stages = [
  { title: "Learn the basics", body: "Short, hands-on lessons on the tools and ideas the project needs." },
  { title: "Build it", body: "Learners put the pieces together: the circuit, the code, or both." },
  { title: "Test and fix", body: "Things break. Learners find out why and fix it, with mentors close by." },
  { title: "Show it off", body: "On the last day, learners present what they built to parents." },
];

const ticks = ["no experience needed", "software, robotics or both", "a working project by the end"];

const included = [
  "Hands-on help from LSR mentors throughout",
  "A showcase for parents on the last day",
  "A certificate and photos of their project",
  "A short note to parents on what they built",
];

const faqs = [
  {
    q: "When is the next bootcamp?",
    a: "We run bootcamps during the school holidays. Each one is announced with its dates, age group, project and fee. Get in touch and we'll let you know when the next one opens.",
  },
  {
    q: "Does my child need any experience?",
    a: "No. Every bootcamp starts from the basics. Learners who already code get extra challenges.",
  },
  {
    q: "What ages are the bootcamps for?",
    a: "LSR teaches ages 6 to 18. Each bootcamp is set for an age group, which we share when it's announced.",
  },
  {
    q: "What happens after the bootcamp?",
    a: "Learners who want to keep going can book one-on-one mentorship, and we'll let you know about the next bootcamp.",
  },
];

export default function BootcampsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Holiday bootcamps", path },
          ]),
          faqSchema(faqs),
        ]}
      />
      <Header />
      <main>
        {/* Hero */}
        <section className="bench overflow-hidden">
          <div className="container-wide grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16">
            <div>
              <p className="font-hand text-[24px] font-bold text-pink">holiday bootcamps</p>
              <h1 className="mt-2 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-[52px] lg:text-[56px]">
                Swap holiday screen time for something they built.
              </h1>
              <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.6] text-muted sm:text-[20px]">
                In the school holidays, learners spend a few days building one working project from
                scratch. It's hands-on, it's social, and it's a real answer to the question: is tech
                their thing?
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#book"
                  className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  Ask about the next bootcamp
                </a>
                <a href="https://wa.me/254748098387" className="text-[17px] font-bold underline underline-offset-[6px]">
                  Ask on WhatsApp
                </a>
              </div>

              <ul className="mt-9 font-hand text-[22px] font-bold leading-[1.45] text-pink sm:text-[24px]">
                {ticks.map((t) => (
                  <li key={t}>✓ {t}</li>
                ))}
              </ul>
            </div>

            <div className="relative mx-2 mb-10 mt-6 sm:mx-8 lg:mx-0 lg:mt-0">
              <p className="absolute -top-12 right-0 z-10 rotate-[4deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
                built, coded and
                <br />
                shown off by them
              </p>
              <div className="print relative rotate-[1.6deg]">
                <span className="tape -top-3.5 left-[44%] -rotate-[4deg]" aria-hidden="true" />
                <Image
                  src={classPhoto}
                  alt="Linda helping learners with a project at an LSR session"
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="block aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How every bootcamp works */}
        <section className="paper py-20 sm:py-24">
          <div className="container-wide">
            <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
              How a bootcamp works
            </h2>
            <p className="mt-4 max-w-[40rem] text-[18px] leading-[1.6] text-muted">
              Every bootcamp has its own project, chosen for the age group. However it changes, the
              way they build it stays the same.
            </p>
            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stages.map((s, i) => (
                <li
                  key={s.title}
                  className={`rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft ${
                    i % 2 === 0 ? "lg:-rotate-[1deg]" : "lg:rotate-[0.8deg]"
                  }`}
                >
                  <p className="font-hand text-[22px] font-bold text-pink">step {i + 1}</p>
                  <h3 className="mt-1 font-display text-[24px] font-bold leading-[1.15]">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Included + after */}
        <section className="bench py-20 sm:py-24">
          <div className="container-wide grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
                Every bootcamp includes
              </h2>
              <ul className="mt-8 space-y-3 text-[18px]">
                {included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-hand text-[22px] font-bold text-pink" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-start rounded-[6px] border border-ink/10 bg-white p-7 shadow-soft sm:p-8">
              <h2 className="font-display text-[26px] font-extrabold">Never miss a bootcamp</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-muted">
                Dates, age group, project and fee are announced for each bootcamp. Tell us you're
                interested and we'll let you know as soon as the next one opens.
              </p>
              <a
                href="#book"
                className="mt-6 inline-block text-[16px] font-bold underline decoration-2 underline-offset-[6px] hover:text-pink"
              >
                Get notified
              </a>
              <h2 className="mt-8 font-display text-[26px] font-extrabold">After the bootcamp</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-muted">
                Learners who want to keep going can book{" "}
                <a href="/#mentorship" className="font-bold text-ink underline underline-offset-4">
                  one-on-one mentorship
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Who teaches */}
        <section className="paper py-20 sm:py-24">
          <div className="container-wide">
            <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
              Who teaches
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div className="flex items-center gap-5">
                <div className="print w-[120px] shrink-0 -rotate-[2deg] p-1.5">
                  <Image src={teePhoto} alt="Linda Tonui" sizes="120px" className="block aspect-square w-full object-cover object-[50%_30%]" />
                </div>
                <div>
                  <h3 className="font-display text-[22px] font-bold">Linda Tonui</h3>
                  <p className="text-[16px] leading-[1.55] text-muted">Founder and software engineer. Leads the coding.</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="print w-[120px] shrink-0 rotate-[2deg] p-1.5">
                  <Image src={alfredPhoto} alt="Alfred Mboya" sizes="120px" className="block aspect-square w-full object-cover object-[50%_18%]" />
                </div>
                <div>
                  <h3 className="font-display text-[22px] font-bold">Alfred Mboya</h3>
                  <p className="text-[16px] leading-[1.55] text-muted">Robotics trainer with over eight years' experience. Leads the electronics.</p>
                </div>
              </div>
            </div>
            <a href="/#about" className="mt-8 inline-block text-[16px] font-bold underline underline-offset-[6px]">
              More about us
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="bench py-20 sm:py-24">
          <div className="container-wide grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
              Bootcamp questions
            </h2>
            <div className="divide-y divide-line rounded-[6px] border border-ink/10 bg-white px-6 shadow-soft sm:px-8">
              {faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="text-[18px] font-bold">{f.q}</h3>
                  <p className="mt-2 text-[17px] leading-[1.6] text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry */}
        <div id="book" className="scroll-mt-20">
          <Contact defaultInterest="Holiday bootcamp" title="Ask about the next bootcamp" />
        </div>
      </main>
      <Footer />
    </>
  );
}
