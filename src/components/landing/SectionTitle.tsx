export function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const a = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`mx-auto mb-14 flex max-w-3xl flex-col ${a}`}>
      {eyebrow && (
        <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-1 w-1 rounded-full bg-neon" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-5xl uppercase leading-[0.95] sm:text-6xl md:text-7xl">
        {title} {highlight && <span className="text-neon neon-text-glow">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-xl text-base text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
