import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import strength from "@/assets/program-strength.jpg";
import fatloss from "@/assets/program-fatloss.jpg";
import hiit from "@/assets/program-hiit.jpg";
import crossfit from "@/assets/program-crossfit.jpg";
import cardio from "@/assets/program-cardio.jpg";
import muscle from "@/assets/program-muscle-new.png";

const programs = [
  { img: strength, title: "Strength Training", desc: "Build raw, foundational power with periodized lifts.", tag: "Power" },
  { img: fatloss, title: "Fat Loss", desc: "Sculpt a leaner physique through metabolic conditioning.", tag: "Burn" },
  { img: hiit, title: "HIIT Workouts", desc: "Explosive intervals that transform endurance and shape.", tag: "Intensity" },
  { img: crossfit, title: "CrossFit", desc: "Functional intensity for elite athletic performance.", tag: "Functional" },
  { img: cardio, title: "Cardio Training", desc: "Engineer cardiovascular endurance like a pro athlete.", tag: "Endurance" },
  { img: muscle, title: "Muscle Building", desc: "Hypertrophy protocols designed to add dense mass.", tag: "Hypertrophy" },
];

export function Programs() {
  return (
    <section id="programs" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Programs"
          title="Train Smarter"
          highlight="Unleash Potential"
          subtitle="Six precision-engineered training systems designed to take you from where you are to where you've never been."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <a
              key={p.title}
              href="#pricing"
              className="group relative block overflow-hidden rounded-3xl bg-card transition hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                {/* Neon corner */}
                <span className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-neon" />
                <span className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-neon/30 transition group-hover:border-neon" />

                <div className="absolute top-4 right-4 rounded-full bg-neon px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground translate-x-12 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  {p.tag}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-3xl uppercase">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neon">
                  Explore Program
                  <ArrowUpRight size={14} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
