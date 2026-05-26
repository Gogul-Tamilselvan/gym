import { useState } from "react";
import { toast } from "sonner";

export function CTA() {
  const [email, setEmail] = useState("");

  return (
    <section id="contact" className="relative py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[3rem] bg-neon p-10 md:p-16 text-primary-foreground">
          <div className="pointer-events-none absolute -top-32 -left-20 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-black/20 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full bg-primary-foreground/15 px-3 py-1 text-[10px] uppercase tracking-[0.3em]">
                Connect · Engage · Transform
              </span>
              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] md:text-6xl">
                Transform Your <br /> Body Today
              </h2>
              <p className="mt-4 max-w-md text-sm text-primary-foreground/80">
                Join 12,000+ members already redefining what their bodies can do. Drop your email and we'll send your free 7-day pass.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email) return;
                toast.success("Welcome to Fitusion — check your inbox!");
                setEmail("");
              }}
              className="flex flex-col gap-3 rounded-3xl bg-primary-foreground/95 p-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 rounded-2xl bg-transparent px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-2xl bg-neon px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition hover:opacity-90"
              >
                Join Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
