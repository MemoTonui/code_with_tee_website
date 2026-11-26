import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd, courseSchema, faqSchema, breadcrumbSchema } from "@/components/seo/JsonLd";

const path = "/coding-classes-for-kids-nairobi";

export const metadata = pageMetadata({
  title: "Coding Classes for Kids in Nairobi (Ages 6–18)",
  description:
    "Hands-on coding classes for kids and teens in Nairobi. Learners build real games, apps and robots while growing problem-solving skills aligned with CBC. Join a holiday bootcamp.",
  path,
});

const faqs = [
  {
    q: "What age can my child start coding?",
    a: "Children can start from age 6. Younger learners begin with visual, block-based tools, and older learners move on to building real apps and writing code.",
  },
  {
    q: "Does my child need a laptop?",
    a: "A laptop helps for practice at home, but it isn't required to start. Get in touch and we'll advise on what works for your child.",
  },
  {
    q: "Does this fit with the CBC curriculum?",
    a: "Yes. Our classes build the digital literacy, creativity and problem-solving competencies that CBC emphasises, through practical projects.",
  },
  {
    q: "Do you teach in schools?",
    a: "Yes. We run coding and robotics programmes for schools as after-school clubs or timetabled lessons. See the schools section on our homepage.",
  },
  {
    q: "How do I enrol?",
    a: "Get in touch through the form or on WhatsApp. We'll tell you about the next holiday bootcamp, or set up school, organisation or one-on-one sessions.",
  },
];

const levels = [
  {
    ages: "6–8",
    title: "Explore",
    body: "Simple instructions, patterns and cause-and-effect. Learners use Scratch to make stories, games and animations.",
  },
  {
    ages: "9–12",
    title: "Build",
    body: "More real code. Learners turn their own ideas into working projects, from small websites to interactive programs and apps.",
  },
  {
    ages: "13–15",
    title: "Develop",
    body: "Bigger problems with Python, JavaScript, web development and robotics, plus how to structure their code.",
  },
  {
    ages: "16–18",
    title: "Engineer",
    body: "Serious software projects: applications, APIs, databases, version control and robotics. Work they can show in portfolios and applications.",
  },
];

export default function Page() {
  return (
    <>
    <Header />
    <main className="bench pb-16">
      <JsonLd
        data={[
          courseSchema({
            name: "Coding Classes for Kids",
            description: metadata.description as string,
            path,
            ageRange: "6–18",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Coding Classes for Kids in Nairobi", path },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] md:text-[60px]">Coding Classes for Kids in Nairobi</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg">
          Your child builds real games, apps and robots — and learns to think like an engineer.
          Hands-on classes for ages 6 to 18.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/#contact" className="rounded-[10px] bg-yellow px-6 py-3.5 font-bold text-ink shadow-soft">
            Join a holiday bootcamp
          </Link>
          <Link href="/#schools" className="px-2 py-3 font-semibold underline underline-offset-4">
            Schools: partner with us
          </Link>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="font-display text-[34px] font-extrabold tracking-[-0.015em]">Why coding for kids?</h2>
        <p className="mt-4">
          Coding teaches children to break big problems into small steps, test ideas and keep going
          when something doesn&apos;t work. Those skills carry into maths, science and everyday
          life. At LSR, every lesson ends with something your child made and can show you.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li><strong>Project-based.</strong> Kids learn by building, not memorising.</li>
          <li><strong>Hands-on.</strong> Every session ends with something they made.</li>
          <li><strong>CBC-friendly.</strong> Builds the competencies schools now assess.</li>
        </ul>
      </section>

      {/* Levels */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="font-display text-[34px] font-extrabold tracking-[-0.015em]">Classes by age</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {levels.map((l) => (
            <article key={l.title} className="rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft">
              <p className="font-bold text-pink">Ages {l.ages}</p>
              <h3 className="mt-1 font-display text-2xl font-extrabold">{l.title}</h3>
              <p className="mt-2">{l.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6">
          Interested in hardware too? See our{" "}
          <Link href="/#robotics" className="underline">robotics classes</Link>{" "}
          or{" "}
          <Link href="/#learning" className="underline">what learners work on at each age</Link>.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="font-display text-[34px] font-extrabold tracking-[-0.015em]">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="border-b border-ink/10/15 py-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h2 className="font-display text-[34px] font-extrabold tracking-[-0.015em]">Ready to start?</h2>
        <p className="mt-2">Join a holiday bootcamp and see what your child can build.</p>
        <Link href="/#contact" className="mt-6 inline-block rounded-[10px] bg-yellow px-6 py-3.5 font-bold text-ink shadow-soft">
          Join a holiday bootcamp
        </Link>
      </section>
    </main>
    <Footer />
    </>
  );
}
