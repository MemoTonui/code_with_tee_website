import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tbc from "@/components/Tbc";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/seo/JsonLd";
import teePhoto from "@/app/images/linda.jpg";
import alfredPhoto from "@/app/images/alfie.jpg";
import benchPhoto from "@/app/images/linda-teaching.jpg";

const path = "/bootcamps";

export const metadata = pageMetadata({
  title: "Holiday Coding and Robotics Bootcamps for Kids in Nairobi",
  description:
    "Hands-on holiday bootcamps in Nairobi. Over four days, learners build one working project from scratch: the circuit, the code and the app that controls it.",
  path,
});

const days = [
  { day: "Day 1", title: "Wire it up", body: "Meet the kit. Build the first circuit and make a light, a buzzer and a motor respond." },
  { day: "Day 2", title: "Code it", body: "Write the program that reads a sensor and decides what the project should do." },
  { day: "Day 3", title: "Connect a phone", body: "Build a simple phone app and send commands to the project over Bluetooth." },
  { day: "Day 4", title: "Finish and show", body: "Test, fix, decorate, then show it working to parents at the closing showcase." },
];

const included = [
  "All kits, parts and tools during the bootcamp",
  "Help from LSR mentors throughout",
  "A certificate and photos of their project",
  "A short note to parents on what they built",
];

const faqs = [
  {
    q: "Does my child need any experience?",
    a: "No. The bootcamp starts from the basics. Learners who already code get extra challenges.",
  },
  {
    q: "How do I pay?",
    a: "By M-Pesa once your place is confirmed. We'll send the details when you book.",
  },
  {
    q: "What are the drop-off and pick-up times?",
    a: "DROPOFF",
  },
  {
    q: "What if my child misses a day?",
    a: "MISSDAY",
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
          faqSchema(faqs.filter((f) => f.a !== "DROPOFF" && f.a !== "MISSDAY")),
        ]}
      />
      <Header />
      <main>
        {/* Hero: the next bootcamp */}
        <section className="bench overflow-hidden">
          <div className="container-wide grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16">
            <div>
              <p className="font-hand text-[24px] font-bold text-pink">next bootcamp: December</p>
              <h1 className="mt-2 font-display text-[42px] font-extrabold leading-[1] tracking-[-0.02em] sm:text-[60px] lg:text-[68px]">
                Four days. One project. Built from scratch.
              </h1>
              <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.6] text-muted sm:text-[20px]">
                In our holiday bootcamps, learners build one working project from the first day to
                the last: the circuit, the code and the phone app that controls it.
              </p>

              <dl className="mt-8 grid max-w-[34rem] grid-cols-2 gap-x-6 gap-y-4 rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft sm:grid-cols-4">
                <div>
                  <dt className="text-[14px] text-muted">Ages</dt>
                  <dd className="font-display text-[22px] font-extrabold">10–15</dd>
                </div>
                <div>
                  <dt className="text-[14px] text-muted">Length</dt>
                  <dd className="font-display text-[22px] font-extrabold">4 days</dd>
                </div>
                <div>
                  <dt className="text-[14px] text-muted">Dates</dt>
                  <dd className="text-[16px] font-bold leading-8">
                    <Tbc>Dec dates</Tbc>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] text-muted">Fee</dt>
                  <dd className="text-[16px] font-bold leading-8">
                    <Tbc>KES price</Tbc>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#book"
                  className="rounded-[10px] bg-yellow px-6 py-3.5 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  Book a place
                </a>
                <a
                  href="https://wa.me/254748098387"
                  className="text-[17px] font-bold underline underline-offset-[6px]"
                >
                  Ask on WhatsApp
                </a>
              </div>
              <p className="mt-4 text-[15px] text-muted">
                Venue: <Tbc>venue in Nairobi</Tbc>
              </p>
            </div>

            <div className="relative mx-2 mb-10 mt-6 sm:mx-8 lg:mx-0 lg:mt-0">
              <p className="absolute -top-12 right-0 z-10 rotate-[4deg] text-right font-hand text-[22px] font-bold leading-[1.1] text-teal sm:text-[25px]">
                built, coded and
                <br />
                driven by them
              </p>
              <div className="print relative rotate-[1.6deg]">
                <span className="tape -top-3.5 left-[44%] -rotate-[4deg]" aria-hidden="true" />
                <Image
                  src={benchPhoto}
                  alt="Linda helping learners with a project at an LSR session"
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="block aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Day by day */}
        <section className="paper py-20 sm:py-24">
          <div className="container-wide">
            <h2 className="max-w-[40rem] font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
              What they build, day by day
            </h2>
            <p className="mt-4 max-w-[38rem] text-[18px] leading-[1.6] text-muted">
              Each day adds one layer to the same project, so by the last day it all comes together.
            </p>
            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {days.map((d, i) => (
                <li
                  key={d.day}
                  className={`rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft ${
                    i % 2 === 0 ? "lg:-rotate-[1deg]" : "lg:rotate-[0.8deg]"
                  }`}
                >
                  <p className="font-hand text-[22px] font-bold text-pink">{d.day}</p>
                  <h3 className="mt-1 font-display text-[24px] font-bold leading-[1.15]">{d.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-muted">{d.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[15px] text-muted">
              The project: <Tbc>robot car or smart gadget, both controlled by phone</Tbc>
            </p>
          </div>
        </section>

        {/* Included + what to bring */}
        <section className="bench py-20 sm:py-24">
          <div className="container-wide grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
                What's included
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
              <h2 className="font-display text-[26px] font-extrabold">What to bring</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-muted">
                <Tbc>laptop or not, lunch or provided, anything else</Tbc>
              </p>
              <h2 className="mt-8 font-display text-[26px] font-extrabold">After the bootcamp</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-muted">
                Learners who want to keep going can book{" "}
                <a href="/#mentorship" className="font-bold text-ink underline underline-offset-4">
                  one-on-one mentorship
                </a>
                . We'll also let you know when the next holiday bootcamp opens.
              </p>
            </div>
          </div>
        </section>

        {/* Who teaches */}
        <section className="bench py-20 sm:py-24">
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
                  <p className="text-[16px] leading-[1.55] text-muted">Founder and software engineer. Leads the coding and the app.</p>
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
        <section className="paper py-20 sm:py-24">
          <div className="container-wide grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
              Bootcamp questions
            </h2>
            <div className="divide-y divide-line rounded-[6px] border border-ink/10 bg-white px-6 shadow-soft sm:px-8">
              {faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="text-[18px] font-bold">{f.q}</h3>
                  <p className="mt-2 text-[17px] leading-[1.6] text-muted">
                    {f.a === "DROPOFF" ? <Tbc>times</Tbc> : f.a === "MISSDAY" ? <Tbc>your policy</Tbc> : f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking */}
        <div id="book" className="scroll-mt-20">
          <Contact defaultInterest="Holiday bootcamp" title="Book a place" />
        </div>
      </main>
      <Footer />
    </>
  );
}
