import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatIsCodeWithTee from "@/components/WhatIsCodeWithTee";
import Explore from "@/components/Explore";
import AgeGroups from "@/components/AgeGroups";
import Philosophy from "@/components/Philosophy";
import WhyItMatters from "@/components/WhyItMatters";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import NextBootcamp from "@/components/NextBootcamp";
import Schools from "@/components/Schools";
import MoreWays from "@/components/MoreWays";
import SoftwareEngineering from "@/components/SoftwareEngineering";
import FAQ, { faqs } from "@/components/FAQ";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import Learning from "@/components/Learning";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs.map((f) => ({ q: f.question, a: f.answer })))} />

      <Header />

      <main>
        <Hero />

        <NextBootcamp />

        <Intro />

        <SoftwareEngineering />

        <Learning />

        <Schools />

        <MoreWays />

        <About />

        <FAQ />

        <Contact />
      </main>

      <Footer />
    </>
  );
}