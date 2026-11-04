import Hero from "@/components/home/Hero";
import InsuranceCategories from "@/components/home/InsuranceCategories";
import WhyOmnisure from "@/components/home/WhyOmnisure";
import InsuranceSplit from "@/components/home/InsuranceSplit";
import StatsSection from "@/components/home/StatsSection";
import Team from "@/components/home/Team";
import HowItWorks from "@/components/home/HowItWorks";
import ClaimsSupport from "@/components/home/ClaimsSupport";
import Partners from "@/components/home/Partners";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import QuoteSection from "@/components/home/QuoteSection";

export default function Home() {
  return (
    <>
      <Hero />
      <InsuranceCategories />
      <WhyOmnisure />
      <InsuranceSplit />
      <StatsSection />
      <Team />
      <HowItWorks />
      <ClaimsSupport />
      <Partners />
      <Testimonials />
      <FAQSection />
      <QuoteSection />
    </>
  );
}