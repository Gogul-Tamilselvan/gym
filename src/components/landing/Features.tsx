import { Apple, Users, LineChart, Crown, MessageSquareHeart, Sparkles } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const features = [
  { icon: Apple, title: "Nutrition Guidance", text: "Personalized meal plans engineered for your goals and metabolism." },
  { icon: Users, title: "Expert Trainers", text: "Train with certified coaches with decades of athletic experience." },
  { icon: LineChart, title: "Progress Tracking", text: "Real-time analytics that turn every rep into measurable growth." },
  { icon: Crown, title: "Premium Membership", text: "VIP access to private studios, recovery zones and elite events." },
  { icon: MessageSquareHeart, title: "Community Support", text: "Push harder with a tribe that refuses to settle for ordinary." },
  { icon: Sparkles, title: "Personalized Plans", text: "AI-tailored workouts that evolve with your strength every week." },
];

export function Features() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="Why Fitusion"
          title="Discover What"
          highlight="Sets Us Apart"
          subtitle="Every detail of our facility, programs and coaching is engineered around one mission — your peak performance."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-3xl glass p-7 transition-all duration-500 hover:-translate-y-2 hover:border-neon/60"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-neon/0 blur-3xl transition-all duration-500 group-hover:bg-neon/25" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-neon/10 text-neon ring-1 ring-neon/30">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-6 font-display text-2xl uppercase tracking-wide">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
