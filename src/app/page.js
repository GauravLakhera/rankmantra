import AboutUsSection from "@/components/home/AboutUsSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import HeroSection from "@/components/home/HeroSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ServicesSection from "@/components/home/ServicesSection";
import NavBar from "@/components/layout/NavBar";
import Image from "next/image";

export default function Home() {
  return (
    <div
      style={{
        backgroundImage: `url('/images/bg.webp')`,
        backgroundColor: "rgba(256,256,256,0.5)",
        backgroundBlendMode: "overlay", 
     
        backgroundPosition: "center",
      }}
    >
      <NavBar />

      <HeroSection />
      <ExperienceSection />
      <AboutUsSection />
      <ServicesSection />
      <PortfolioSection/>
    </div>
  );
}
