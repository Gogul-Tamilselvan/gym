import { SectionTitle } from "./SectionTitle";
import rope from "@/assets/gallery-rope.jpg";
import kettlebell from "@/assets/gallery-kettlebell.jpg";
import pullup from "@/assets/gallery-pullup.jpg";
import hiit from "@/assets/program-hiit.jpg";
import cardio from "@/assets/program-cardio.jpg";

function Tile({ src, alt, label, className }: { src: string; alt: string; label: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl bg-card ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
      <span className="absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-neon" />
      <span className="absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-neon" />
      <div className="absolute bottom-5 left-5 right-5">
        <span className="font-display text-xl uppercase tracking-wide">{label}</span>
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Inside The Gym"
          title="Cinematic"
          highlight="Training Floor"
          subtitle="Step into a space engineered for performance — every angle, every rep, captured in raw intensity."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[180px] md:auto-rows-[220px]">
          <Tile src={pullup} alt="Pull-ups" label="Weightlifting" className="col-span-2 row-span-2" />
          <Tile src={rope} alt="Rope climbing" label="Rope Climb" />
          <Tile src={kettlebell} alt="Kettlebell" label="Functional" />
          <Tile src={hiit} alt="HIIT" label="HIIT" className="col-span-2" />
          <Tile src={cardio} alt="Cardio" label="Cardio" className="col-span-2" />
        </div>
      </div>
    </section>
  );
}
