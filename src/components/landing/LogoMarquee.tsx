const brands = ["NIKE", "ADIDAS", "PUMA", "UNDER ARMOUR", "REEBOK", "ASICS", "NEW BALANCE", "GYMSHARK"];

export function LogoMarquee() {
  return (
    <section className="border-y border-border/60 bg-surface/40 py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-6 text-center text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          Trusted by world-class athletic brands
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex w-max animate-marquee gap-16">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="font-display text-3xl md:text-4xl tracking-widest text-muted-foreground/60 hover:text-neon transition whitespace-nowrap"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
