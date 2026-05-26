import { Check } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const plans = [
  {
    name: "Basic",
    price: "29",
    desc: "For those getting started on their fitness journey.",
    features: ["Gym floor access", "2 group classes / week", "Basic progress tracking", "Locker room access"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "59",
    desc: "Our most popular plan — built for serious results.",
    features: ["All Basic perks", "Unlimited group classes", "Personalized program", "Nutrition guidance", "Recovery zone"],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "129",
    desc: "VIP membership with maximum access and coaching.",
    features: ["All Pro perks", "1-on-1 coaching weekly", "Bio-metric assessments", "Private studio access", "Concierge support"],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Membership"
          title="Choose Your"
          highlight="Performance Tier"
          subtitle="Every plan unlocks the Fitusion experience. Pick the level that matches your ambition."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`group relative overflow-hidden rounded-[2rem] p-8 transition hover:-translate-y-2 ${
                p.highlighted
                  ? "bg-neon text-primary-foreground shadow-neon"
                  : "glass"
              }`}
            >
              {p.highlighted && (
                <span className="absolute top-5 right-5 rounded-full bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-neon">
                  Most Popular
                </span>
              )}
              <div className={`text-xs uppercase tracking-[0.3em] ${p.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {p.name}
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-7xl">${p.price}</span>
                <span className={`text-sm ${p.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>/mo</span>
              </div>
              <p className={`mt-3 text-sm ${p.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {p.desc}
              </p>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className={`grid h-5 w-5 place-items-center rounded-full ${p.highlighted ? "bg-primary-foreground text-neon" : "bg-neon/15 text-neon"}`}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full rounded-full px-6 py-4 text-sm font-bold uppercase tracking-widest transition ${
                  p.highlighted
                    ? "bg-primary-foreground text-neon hover:bg-background"
                    : "bg-neon text-primary-foreground hover:shadow-neon"
                }`}
              >
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
