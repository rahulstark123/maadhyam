import { Audience } from "@/components/audience";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Meaning } from "@/components/meaning";
import { Waitlist } from "@/components/waitlist";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Meaning />
      <HowItWorks />
      <Audience />
      <Features />
      <Faq />
      <Waitlist />
    </>
  );
}
