import { useState } from "react";
import HeroV2 from "@/components/home/v2/HeroV2";
import TrustStrip from "@/components/home/v2/TrustStrip";
import ServiceRows from "@/components/home/v2/ServiceRows";
import BentoWhy from "@/components/home/v2/BentoWhy";
import ProcessPinned from "@/components/home/v2/ProcessPinned";
import QuoteStage from "@/components/home/v2/QuoteStage";
import Team from "@/components/home/Team";
import QuoteSection from "@/components/home/QuoteSection";

// Redesign trial. The previous homepage is kept in Home.original.jsx.
export default function Home() {
  const [audience, setAudience] = useState("personal");

  return (
    <>
      <HeroV2 audience={audience} setAudience={setAudience} />
      <ServiceRows audience={audience} />
      <BentoWhy />
      <TrustStrip />
      <ProcessPinned />
      <Team />
      <QuoteStage />
      <QuoteSection />
    </>
  );
}
