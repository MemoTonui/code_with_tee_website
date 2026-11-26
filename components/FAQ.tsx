import { ChevronDown } from "lucide-react";

export const faqs = [
  {
    question: "How can my child learn with LSR?",
    answer:
      "Through a holiday bootcamp, through their school or an organisation that partners with us, or with one-on-one mentorship. Get in touch and we'll tell you what's coming up.",
  },
  {
    question: "Do you have a learning centre?",
    answer:
      "No. We don't run walk-in classes. We run bootcamps during the school holidays, teach inside schools and organisations, and offer one-on-one sessions.",
  },
  {
    question: "How does a school partnership work?",
    answer:
      "After a short call, we send a proposal with options and pricing: an after-school club, a bootcamp at your school, or training for your teachers.",
  },
  {
    question: "What ages does LSR teach?",
    answer:
      "LSR teaches children and teenagers from 6 to 18 years old.",
  },
  {
    question: "Does my child need previous coding experience?",
    answer:
      "No. Students can start without any previous programming experience. We use their age and existing experience to determine an appropriate starting point.",
  },
  {
    question: "What will my child learn?",
    answer:
      "Students learn software engineering and robotics. Depending on their age and level, this can include programming, web development, Python, JavaScript, electronics, sensors, microcontrollers, robotics and software engineering practices.",
  },
  {
    question: "Are Software Engineering and Robotics taught separately?",
    answer:
      "They can be. Students can focus on software engineering, robotics, or explore both as they progress.",
  },
  {
    question: "Will students build projects?",
    answer:
      "Yes. Projects are an important part of the learning process. Students use what they learn to create software and robotics projects appropriate to their level.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bench scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
            Questions parents ask
          </h2>
          <p className="mt-4 max-w-[30ch] text-[18px] leading-[1.6] text-muted">
            Something else on your mind? Ask us on{" "}
            <a href="https://wa.me/254748098387" className="font-semibold text-ink underline underline-offset-4">
              WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-line rounded-[6px] border border-ink/10 bg-white px-6 shadow-soft sm:px-8">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-bold">
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className="shrink-0 text-ink transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-[62ch] pr-8 text-[17px] leading-[1.6] text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
