import Image from "next/image";

import Hero from "@/components/home/hero";
import Services from "@/components/home/services";
import Countries from "@/components/home/countries";
import InquiryForm from "@/components/home/inquiry-form";
import Journey from "@/components/home/journey";
import Testimonials from "@/components/home/testimonials";
import WhyGerman from "@/components/home/why-german";
import Recognition from "@/components/home/recognition";
import FAQ from "@/components/home/faq";
import CTABanner from "@/components/home/cta-banner";


export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Countries />
      <InquiryForm />
      <Journey />
      <Testimonials />
      <WhyGerman />
      <Recognition />
      <FAQ />
      <CTABanner />
    </>
  );
}
