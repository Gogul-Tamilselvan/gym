import { Activity, TrendingUp, Zap } from "lucide-react";
import muscle from "@/assets/program-muscle-new.png";

export function Experience() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Big transformation card */}
          <div className="group relative overflow-hidden rounded-[2.5rem] glass p-8 lg:col-span-3 lg:p-12">
            <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-neon/10 blur-3xl" />
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <span className="glass inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Transformation
                </span>
                <h3 className="mt-5 font-display text-4xl uppercase leading-tight md:text-5xl">
                  Endurance <span className="text-neon">Evolution</span>
                </h3>
                <p className="mt-4 text-sm text-muted-foreground">
                  Track every rep, recover smarter, and watch your body transform week by week with intelligent insights.
                </p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-neon px-5 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                  See How
                </button>
              </div>
              <div className="relative h-64 md:h-auto overflow-hidden rounded-3xl">
                <img src={muscle} alt="Athlete flex" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute bottom-4 left-4 rounded-2xl glass px-4 py-2">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Gains</div>
                  <div className="font-display text-2xl text-neon">+18%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics card */}
          <div className="relative overflow-hidden rounded-[2.5rem] glass p-8 lg:col-span-2 lg:p-10">
            <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-neon/15 blur-3xl" />
            <span className="glass inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Speed Surge
            </span>
            <h3 className="mt-5 font-display text-3xl uppercase leading-tight md:text-4xl">
              Real-Time<br /><span className="text-neon">Performance</span> Data
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { icon: TrendingUp, label: "Avg Pace", val: "4:32" },
                { icon: Zap, label: "Power", val: "324w" },
                { icon: Activity, label: "VO₂ Max", val: "62.4" },
                { icon: TrendingUp, label: "Recovery", val: "94%" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-card/60 p-4 ring-1 ring-border">
                  <s.icon size={16} className="text-neon" />
                  <div className="mt-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </div>
                  <div className="font-display text-2xl">{s.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
