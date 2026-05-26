import { Activity, Flame, HeartPulse, TrendingUp } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

export function AppShowcase() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Mobile App"
          title="Your Gym"
          highlight="In Your Pocket"
          subtitle="Track every workout, monitor recovery, and follow your custom plan wherever you go."
        />

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <ul className="space-y-5">
              {[
                { icon: Activity, t: "Workout Analytics", d: "Detailed breakdowns of every set, rep and recovery." },
                { icon: TrendingUp, t: "Progress Dashboard", d: "Watch your strength, endurance and physique evolve weekly." },
                { icon: HeartPulse, t: "Health Insights", d: "Heart rate, recovery and sleep all in one beautiful view." },
                { icon: Flame, t: "Smart Reminders", d: "Stay accountable with intelligent training notifications." },
              ].map((f) => (
                <li key={f.t} className="flex items-start gap-4 glass rounded-2xl p-5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-neon/15 text-neon">
                    <f.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide">{f.t}</h3>
                    <p className="text-sm text-muted-foreground">{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 radial-neon blur-3xl opacity-70" />
            {/* phone mockup */}
            <div className="relative w-[280px] rounded-[3rem] border border-border bg-card p-3 shadow-elevated animate-float">
              <div className="overflow-hidden rounded-[2.4rem] bg-background p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Today</span>
                  <span className="font-display text-sm text-neon">FITUSION</span>
                </div>

                <div className="mt-4 rounded-2xl glass p-4">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Active calories</div>
                  <div className="font-display text-4xl text-neon">1,284</div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-3/4 bg-neon" />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { l: "BPM", v: "162" },
                    { l: "Sets", v: "24" },
                    { l: "Time", v: "48m" },
                    { l: "PR", v: "+5kg" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl bg-card/80 p-3 ring-1 ring-border">
                      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
                      <div className="font-display text-xl">{s.v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-2xl bg-neon px-4 py-3 text-center text-[11px] font-bold uppercase tracking-widest text-primary-foreground">
                  Start Workout
                </div>
              </div>
            </div>

            {/* Floating mini cards */}
            <div className="hidden md:block absolute -left-4 top-10 glass rounded-2xl px-4 py-3 animate-float-slow">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Streak</div>
              <div className="font-display text-2xl text-neon">14 Days</div>
            </div>
            <div className="hidden md:block absolute -right-4 bottom-16 glass rounded-2xl px-4 py-3 animate-float">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Recovery</div>
              <div className="font-display text-2xl">94%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
