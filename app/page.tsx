import Image from "next/image";
import Hero from "./Component/Hero";
import Features from "./Component/Features";
import AdmissionSteps from "./Component/AdmissionSteps";
import WhyChooseUs from "./Component/WhyChooseUs";
import Stats from "./Component/Stats";

export default function Home() {
  return (
   <>
   <Hero />
   <Features />
   <AdmissionSteps />
   <WhyChooseUs />
   <Stats />
   </>
  );
}
