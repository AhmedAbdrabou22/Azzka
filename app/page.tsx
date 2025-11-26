import ContactUs from "@/components/Home/Contact";
import Faqs from "@/components/Home/Faqs";
import Hero from "@/components/Home/Hero";
import ModulesSection from "@/components/Home/Service";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
        <Hero/>
        <ModulesSection/>
        <Faqs/>
        <ContactUs/>
    </div>
  );
}
