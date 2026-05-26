import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { LogoMarquee } from "@/components/landing/LogoMarquee";
import { Features } from "@/components/landing/Features";
import { Programs } from "@/components/landing/Programs";
import { Gallery } from "@/components/landing/Gallery";
import { Experience } from "@/components/landing/Experience";
import { Trainers } from "@/components/landing/Trainers";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { AppShowcase } from "@/components/landing/AppShowcase";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "FITUSION — Sculpt Your Body, Elevate Your Spirit" },
      {
        name: "description",
        content:
          "Next-generation fitness club with elite coaches, smart programs and a relentless community. Train smarter and unleash your potential with Fitusion.",
      },
      { property: "og:title", content: "FITUSION — Sculpt Your Body, Elevate Your Spirit" },
      { property: "og:description", content: "Premium futuristic gym & fitness experience. Elite coaches, smart analytics, transformation guaranteed." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Toaster theme="dark" position="top-center" />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Programs />
        <Gallery />
        <Experience />
        <Trainers />
        <Testimonials />
        <Pricing />
        <AppShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
