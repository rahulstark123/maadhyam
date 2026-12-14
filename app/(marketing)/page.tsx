import { Audience } from "@/components/audience";
import { Categories } from "@/components/categories";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Meaning } from "@/components/meaning";
import { ProductPreview } from "@/components/product-preview";
import { Trust } from "@/components/trust";
import { Waitlist } from "@/components/waitlist";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Meaning />
      <HowItWorks />
      <ProductPreview />
      <Categories />
      <Audience />
      <Features />
      <Trust />
      <Faq />
      <Waitlist />
    </>
  );
}
