"use client";

import { FormEvent, useState } from "react";

const interests = [
  "Holiday bootcamp",
  "School partnership",
  "One-on-one mentorship",
  "Other",
];

type Status = "idle" | "sending" | "error";

export default function Contact({
  defaultInterest = "",
  title = "Get in touch",
}: {
  defaultInterest?: string;
  title?: string;
}) {
  const [interest, setInterest] = useState(defaultInterest);
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!interest || status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      form.reset();
      setStatus("idle");
      setSent(true);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  const field =
    "w-full rounded-[8px] border border-ink/10/25 bg-white px-4 py-3 text-[17px] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink";

  return (
    <section id="contact" className="bench scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="max-w-[46ch]">
          <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.015em] sm:text-[48px]">
            {title}
          </h2>
          <p className="mt-4 text-[18px] leading-[1.6] text-muted">
            Looking for a holiday bootcamp place, a partnership for your school or organisation, or
            one-on-one mentorship? Tell us a little about it and we'll get back to you with the details.
          </p>
          <p className="mt-6 text-[18px] leading-[1.6] text-muted">
            Not sure whether software or robotics is the right fit? That's fine. Tell us what the
            learner enjoys and we'll suggest where to start.
          </p>

          <div className="mt-10 border-t border-ink/10 pt-6 text-[17px] leading-[1.6]">
            <p className="font-hand text-[22px] font-bold text-pink">Prefer to talk first?</p>
            <p className="text-muted">
              WhatsApp us on{" "}
              <a href="https://wa.me/254748098387" className="font-semibold text-ink underline underline-offset-4">
                +254 748 098 387
              </a>{" "}
              or email{" "}
              <a href="mailto:info@lsr.co.ke" className="font-semibold text-ink underline underline-offset-4">
                info@lsr.co.ke
              </a>
              .
            </p>
          </div>
        </div>

        <div className="relative rounded-[6px] border border-ink/10 bg-white p-6 shadow-soft sm:p-9">
          {sent ? (
            <div className="flex min-h-[420px] flex-col justify-center" role="status">
              <h3 className="font-display text-[28px] font-extrabold">Thanks, we've got your message.</h3>
              <p className="mt-3 max-w-[48ch] text-[18px] leading-[1.6] text-muted">
                We'll look through the details and get back to you by email with the next steps.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setInterest("");
                }}
                className="mt-7 w-fit font-semibold text-ink underline underline-offset-4 hover:text-pink"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot (hidden from people, catches spam bots) */}
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-[15px] font-bold">
                    Your name
                  </label>
                  <input id="name" required name="name" type="text" autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-[15px] font-bold">
                    Email
                  </label>
                  <input id="email" required name="email" type="email" autoComplete="email" className={field} />
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 text-[15px] font-bold">What are you enquiring about?</legend>
                <div className="flex flex-wrap gap-2">
                  {interests.map((item) => {
                    const selected = interest === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setInterest(item)}
                        className={`rounded-full border px-4 py-2 text-[15px] font-bold transition-colors ${
                          selected ? "border-ink bg-ink text-white" : "border-ink/20 bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                <input type="hidden" name="interest" value={interest} />
                {!interest && <p className="mt-2 text-[14px] text-muted">Choose one to continue.</p>}
              </fieldset>

              <div>
                <label htmlFor="age" className="mb-2 block text-[15px] font-bold">
                  Learner's age
                </label>
                <select id="age" required name="age" defaultValue="" className={field}>
                  <option value="" disabled>
                    Select age range
                  </option>
                  <option value="6-8">6–8</option>
                  <option value="9-12">9–12</option>
                  <option value="13-15">13–15</option>
                  <option value="16-18">16–18</option>
                  <option value="various">Various ages (school or group)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-[15px] font-bold">
                  Anything else we should know? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  placeholder="What are they curious about? What would you like them to learn?"
                  className={`${field} resize-none`}
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-[15px] font-semibold text-pink">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-[10px] bg-yellow px-7 py-4 text-[17px] font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5  disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>

              <p className="text-[14px] leading-6 text-muted">We'll only use your details to reply to your enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
