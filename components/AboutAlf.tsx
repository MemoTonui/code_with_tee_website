import Image from "next/image";
import alfred from "@/app/images/alfie.jpg";

export default function AboutAlf() {
  return (
    <section id="alfred" className="pb-20 sm:pb-24">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="order-2 max-w-[58ch] lg:order-1">
          <h3 className="text-2xl font-bold">Alfred Mboya, robotics</h3>
          <div className="mt-4 space-y-4 text-[17px] leading-7 text-muted">
            <p>
              Alfred is a robotics trainer and mentor with over eight years of experience helping
              young people discover what they can do with technology.
            </p>
            <p>
              He served on the board at Playpoint when robotics competitions were introduced to the
              Kenya Science Fair, and has led robotics training at Ischool Climate Consultancy and
              the Kenya STEM Ecosystem.
            </p>
            <p>
              He is now Lead Robotics Consultant at Edu Cater Global, and brings that experience to
              LSR classes.
            </p>
          </div>

          <figure className="mt-8 border-l-4 border-yellow pl-5">
            <blockquote className="text-lg font-semibold leading-8 text-ink">
              “Every child deserves the opportunity to discover what they're capable of. Sometimes
              all they need is the right exposure and someone to guide them.”
            </blockquote>
            <figcaption className="mt-2 text-[15px] text-muted">Alfred</figcaption>
          </figure>
        </div>

        <Image
          src={alfred}
          alt="Alfred Mboya, LSR robotics trainer"
          sizes="(min-width: 1024px) 460px, 100vw"
          className="order-1 aspect-[4/3] w-full rounded-[20px] object-cover object-[50%_20%] lg:order-2 lg:aspect-[4/5]"
        />
      </div>
    </section>
  );
}
