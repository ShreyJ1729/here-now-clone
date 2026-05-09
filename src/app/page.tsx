import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FAQSection } from "@/components/FAQSection";
import { Marquee } from "@/components/Marquee";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[780px] px-6 pt-[16vh] sm:pt-[22vh] pb-24 flex-1">
        <HeroSection />
        <FAQSection />
      </main>
      <Marquee />
      <Footer />
    </>
  );
}
