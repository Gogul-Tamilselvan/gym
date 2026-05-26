import { Instagram, Twitter, Youtube } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import t1 from "@/assets/trainer-1.jpg";
import t2 from "@/assets/trainer-2.jpg";
import t3 from "@/assets/trainer-3.jpg";

const trainers = [
  { img: t1, name: "Blake Hunter", role: "Strength Coach" },
  { img: t2, name: "Liam Cross", role: "Performance Director" },
  { img: t3, name: "Logan Torque", role: "Hypertrophy Specialist" },
];

export function Trainers() {
  return (
    <section id="trainers" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Coaches"
          title="Your Goals,"
          highlight="Their Expertise"
          subtitle="Elite coaches who have built champions. Now they build you."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {trainers.map((t) => (
            <div key={t.name} className="group relative overflow-hidden rounded-3xl bg-card transition hover:-translate-y-2">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={t.img} alt={t.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute inset-0 ring-0 ring-neon/0 transition-all duration-500 group-hover:ring-2 group-hover:ring-neon/60 rounded-3xl" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-3xl uppercase">{t.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-neon">{t.role}</p>
                  </div>
                  <div className="flex gap-2 opacity-0 transition group-hover:opacity-100">
                    <a className="grid h-9 w-9 place-items-center rounded-full glass hover:text-neon" href="#"><Instagram size={14} /></a>
                    <a className="grid h-9 w-9 place-items-center rounded-full glass hover:text-neon" href="#"><Twitter size={14} /></a>
                    <a className="grid h-9 w-9 place-items-center rounded-full glass hover:text-neon" href="#"><Youtube size={14} /></a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
