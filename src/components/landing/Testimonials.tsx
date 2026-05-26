import { Star } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";

const stories = [
  {
    img: t1,
    name: "James R.",
    weeks: "16",
    quote: "Fitusion didn't just change my body — it rebuilt my mindset. The coaches push you past every limit you thought you had.",
    stats: [{ k: "Body Fat", v: "-12%" }, { k: "Strength", v: "+38%" }],
  },
  {
    img: t2,
    name: "Marcus T.",
    weeks: "24",
    quote: "Every session feels like a high-performance lab. The data, the community, the energy — nothing else compares.",
    stats: [{ k: "Muscle", v: "+9kg" }, { k: "VO₂", v: "+22%" }],
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Real Stories"
          title="Your Success,"
          highlight="Our Inspiration"
          subtitle="Transformations from members who decided ordinary wasn't enough."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {stories.map((s) => (
            <article key={s.name} className="group relative overflow-hidden rounded-[2rem] glass p-6 md:p-8">
              <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-neon/10 blur-3xl transition group-hover:bg-neon/25" />
              <div className="relative grid grid-cols-1 gap-6 md:grid-cols-5">
                <div className="md:col-span-2 relative aspect-square overflow-hidden rounded-2xl">
                  <img src={s.img} alt={`${s.name} transformation`} loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute top-3 left-3 rounded-full bg-neon px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    {s.weeks} Weeks
                  </div>
                </div>
                <div className="md:col-span-3 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-neon">
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="mt-4 text-lg leading-relaxed text-foreground">"{s.quote}"</p>
                    <div className="mt-4 font-display text-xl uppercase">— {s.name}</div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {s.stats.map((st) => (
                      <div key={st.k} className="rounded-xl bg-card/60 p-3 ring-1 ring-border">
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{st.k}</div>
                        <div className="font-display text-2xl text-neon">{st.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
