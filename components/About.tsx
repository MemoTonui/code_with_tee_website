import Image from "next/image";
import teePhoto from "@/app/images/linda.jpg";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="container-wide">
        <h2 className="max-w-[640px] text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">
          Who teaches your child
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Image
            src={teePhoto}
            alt="Tee, founder of LSR, working on an electronics project"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="aspect-[4/3] w-full rounded-[20px] object-cover object-[50%_30%]"
          />

          <div className="max-w-[58ch]">
            <h3 className="text-2xl font-bold">Tee, founder of LSR</h3>
            <div className="mt-4 space-y-4 text-[17px] leading-7 text-muted">
              <p>
                I'm a software engineer. I've spent years building software, solving problems and
                figuring out how technology works behind the scenes.
              </p>
              <p>
                One of my favourite things is the moment something finally clicks, especially when
                I get to help someone else get there.
              </p>
              <p>
                That's why I started LSR: a place where children and teenagers can explore
                technology, ask questions, make mistakes and build things without feeling they need
                to know everything first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
