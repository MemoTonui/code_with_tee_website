import Image from "next/image";
import lsrLogo from "@/app/images/lsr-logo.png";

const CONTACT_EMAIL = "info@lsr.co.ke";

const WHATSAPP_NUMBER = "254748098387";
const WHATSAPP_DISPLAY = "+254 748 098 387";
const WHATSAPP_MESSAGE = "Hi LSR, I'd like to know more about your programmes.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const links = [
  { label: "Holiday bootcamps", href: "/bootcamps" },
  { label: "For schools", href: "/#schools" },
  { label: "What they learn", href: "/#software" },
  { label: "About us", href: "/#about" },
  { label: "Coding classes for kids", href: "/coding-classes-for-kids-nairobi" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-[1.3fr_0.85fr_0.85fr]">
        <div>
          <div className="w-fit rounded-[6px] bg-white px-2">
            <Image src={lsrLogo} alt="LSR — Learn. Solve. Repeat." className="h-auto w-[130px]" />
          </div>
          <p className="mt-5 max-w-[38ch] text-[15px] leading-6 text-white/70">
            Software engineering and robotics for children and teenagers aged 6–18 in Nairobi,
            through holiday bootcamps, partnerships and one-on-one mentorship.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-[18px] font-bold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-[18px] font-bold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={WHATSAPP_LINK} className="hover:text-white">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="container-wide flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[14px] text-white/50">
        <p>© {new Date().getFullYear()} LSR. All rights reserved.</p>
        <p>Learn. Solve. Repeat.</p>
      </div>
    </footer>
  );
}
