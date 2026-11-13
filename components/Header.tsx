"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import lsrLogo from "@/app/images/lsr-logo.png";

const links = [
  { label: "Software engineering", href: "/#software" },
  { label: "Robotics", href: "/#robotics" },
  { label: "Ages 6–18", href: "/#learning" },
  { label: "About us", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-wide flex h-[76px] items-center justify-between">
        <a href="/#home" className="flex shrink-0 items-center" aria-label="LSR — Learn. Solve. Repeat. Home">
          <Image src={lsrLogo} alt="LSR — Learn. Solve. Repeat." className="h-auto w-[130px] sm:w-[150px]" priority />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[15px] font-medium text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/#contact"
          className="hidden rounded-xl bg-pink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-ink lg:inline-block"
        >
          Book a trial class
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-xl border border-line p-2.5 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-wide flex flex-col py-4" aria-label="Mobile">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3.5 text-base font-medium">
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-xl bg-pink px-6 py-3.5 text-center font-semibold text-white"
            >
              Book a trial class
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
