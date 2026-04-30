import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { ProductGlimpse } from "@/components/ProductGlimpse";
import { Founders } from "@/components/Founders";
import { Connect } from "@/components/Connect";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
      <ProductGlimpse />
      <Divider />
      <Founders />
      <Connect />
    </>
  );
}
