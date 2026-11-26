"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import lsrLogo from "@/app/images/lsr-logo.png";

const links = [
  { label: "Bootcamps", href: "/bootcamps" },
  { label: "For schools", href: "/#schools" },
  { label: "What they learn", href: "/#software" },
  { label: "About us", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bench sticky top-0 z-50 border-b border-ink/10">
      <div className="container-wide flex h-[80px] items-center justify-between">
        <a href="/#home" className="-my-3 flex shrink-0 items-center" aria-label="LSR — Learn. Solve. Repeat. Home">
          <Image src={lsrLogo} alt="LSR — Learn. Solve. Repeat." className="h-auto w-[132px] sm:w-[150px]" priority />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[16px] font-bold hover:underline hover:underline-offset-4">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/bootcamps"
          className="hidden rounded-[10px] bg-ink px-5 py-3 text-[16px] font-bold text-white transition-colors hover:bg-pink lg:inline-block"
        >
          Join the December bootcamp
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-[10px] border border-ink/15 bg-white p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-white lg:hidden">
          <nav className="container-wide flex flex-col py-3" aria-label="Mobile">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3.5 text-lg font-bold">
                {link.label}
              </a>
            ))}
            <a
              href="/bootcamps"
              onClick={() => setOpen(false)}
              className="mb-2 mt-3 rounded-[10px] bg-yellow px-6 py-3.5 text-center font-bold text-ink shadow-soft"
            >
              Join the December bootcamp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
