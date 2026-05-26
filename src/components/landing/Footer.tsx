import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-neon text-primary-foreground font-display">F</span>
              <span className="font-display text-2xl tracking-wider">FITUSION</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              The next-generation gym for athletes who refuse to settle.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full glass transition hover:text-neon hover:border-neon">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-neon">Navigate</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-foreground">Home</a></li>
              <li><a href="#programs" className="hover:text-foreground">Programs</a></li>
              <li><a href="#trainers" className="hover:text-foreground">Trainers</a></li>
              <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-neon">Membership</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#pricing" className="hover:text-foreground">Basic</a></li>
              <li><a href="#pricing" className="hover:text-foreground">Pro</a></li>
              <li><a href="#pricing" className="hover:text-foreground">Elite</a></li>
              <li><a href="#" className="hover:text-foreground">Corporate</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-neon">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>1200 Performance Ave</li>
              <li>New York, NY 10001</li>
              <li>hello@fitusion.gym</li>
              <li>+1 (555) 010-2024</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Fitusion. Forge your future.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-neon">Privacy</a>
            <a href="#" className="hover:text-neon">Terms</a>
            <a href="#" className="hover:text-neon">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
