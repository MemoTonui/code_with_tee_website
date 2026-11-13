import { ChevronDown } from "lucide-react";

export const faqs = [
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
    <section id="faq" className="scroll-mt-20 bg-mist py-20 sm:py-24">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
            Questions parents ask
          </h2>
          <p className="mt-4 max-w-[36ch] text-[17px] leading-7 text-muted">
            Something else on your mind? Ask us on{" "}
            <a href="https://wa.me/254748098387" className="font-semibold text-ink underline underline-offset-4">
              WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-line rounded-[20px] bg-white px-6 sm:px-8">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-semibold">
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-[62ch] pr-8 text-[16px] leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
