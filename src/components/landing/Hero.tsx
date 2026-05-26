import { ArrowRight, Flame, HeartPulse, Timer, Dumbbell } from "lucide-react";
import heroAthlete from "@/assets/hero-athlete.jpg";

const stats = [
  { icon: Flame, label: "Calories", value: "1,284", sub: "burned today", className: "top-[18%] left-[2%] md:left-[6%] animate-float" },
  { icon: HeartPulse, label: "Heart Rate", value: "162", sub: "bpm peak", className: "top-[36%] right-[2%] md:right-[6%] animate-float-slow" },
  { icon: Dumbbell, label: "Strength", value: "92%", sub: "weekly score", className: "bottom-[22%] left-[2%] md:left-[4%] animate-float-slow" },
  { icon: Timer, label: "Workout", value: "48m", sub: "total session", className: "bottom-[14%] right-[2%] md:right-[8%] animate-float" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[700px] w-[700px] -translate-x-1/2 rounded-full radial-neon blur-3xl opacity-60 animate-glow-pulse" />
        <div className="absolute left-1/2 -bottom-40 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-neon/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <span className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-neon" />
            Next-Gen Fitness Club
          </span>

          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.88] uppercase">
            Sculpt Your <span className="text-neon neon-text-glow">Body</span>,
            <br />
            Elevate Your <span className="italic font-light text-muted-foreground">Spirit</span>
          </h1>

          <p className="mt-7 max-w-xl text-base text-muted-foreground sm:text-lg">
            Train with elite coaches, intelligent programs and a community
            built around relentless progress. Your transformation starts now.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 rounded-full bg-neon px-7 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground transition hover:shadow-neon"
            >
              Start Training
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-border bg-card/40 px-7 py-4 text-sm font-bold uppercase tracking-wider text-foreground backdrop-blur transition hover:border-neon hover:text-neon"
            >
              Join Membership
            </a>
          </div>
        </div>

        {/* Hero composition */}
        <div className="relative mt-16 mx-auto max-w-4xl">
          <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-surface">
            {/* Massive backdrop word */}
            <div className="pointer-events-none absolute inset-x-0 top-6 text-center font-display text-[18vw] leading-none text-white/[0.04] uppercase select-none">
              Power
            </div>

            <img
              src={heroAthlete}
              alt="Muscular athlete training in dramatic studio lighting"
              width={1024}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover object-top"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

            {/* Stat cards */}
            {stats.map((s) => (
              <div
                key={s.label}
                className={`absolute hidden md:flex glass rounded-2xl px-4 py-3 min-w-[150px] shadow-elevated ${s.className}`}
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-neon/15 text-neon">
                    <s.icon size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {s.label}
                    </div>
                    <div className="font-display text-xl leading-none">{s.value}</div>
                    <div className="text-[10px] text-muted-foreground">{s.sub}</div>
                  </div>
                </div>
              </div>
            ))}

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 glass rounded-full px-5 py-3">
              <span className="font-display text-2xl text-neon">12K+</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Happy Members
              </span>
            </div>
          </div>

          {/* mobile stats row */}
          <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <s.icon size={16} className="text-neon" />
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {s.label}
                    </div>
                    <div className="font-display text-lg leading-none">{s.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
