import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { ProductGlimpse } from "@/components/ProductGlimpse";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
      <ProductGlimpse />
    </>
  );
}
