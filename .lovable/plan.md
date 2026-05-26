# FiTusion-style Premium Gym Landing Page

A single-page, ultra-premium fitness landing inspired by the reference (not copied). Matte black + neon lime green, massive uppercase display type, glassmorphism cards, neon glows, and cinematic B&W athlete imagery.

## Design System (src/styles.css)

- Background: deep matte black `oklch(0.13 0 0)`, surface `oklch(0.17 0 0)`, card `oklch(0.20 0 0)`
- Primary accent: neon lime `oklch(0.88 0.22 130)` with glow variants
- Foreground: near-white; muted: metallic gray
- Custom tokens: `--neon`, `--neon-glow`, `--gradient-neon`, `--shadow-neon`, `--shadow-elevated`, `--glass-bg`, `--glass-border`
- Fonts via Google Fonts in `__root.tsx` head links: **Bebas Neue** (display headings) + **Inter** (body) + **Space Grotesk** (UI). Mapped through Tailwind theme tokens (`font-display`, `font-sans`).
- Radius: `--radius: 1.25rem` for soft futuristic feel; angular variants for gallery cards.

## Page Structure (single route `src/routes/index.tsx`)

Componentized under `src/components/landing/`:

1. `Navbar.tsx` — transparent sticky, blur on scroll, neon CTA "Join Now"
2. `Hero.tsx` — massive centered athlete (generated), huge headline "Sculpt Your Body, Elevate Your Spirit", 4 floating glassmorphic stat cards (calories, BPM, strength, time) with slow float animation, two CTAs
3. `LogoMarquee.tsx` — infinite scrolling monochrome partner logos (text-based marks)
4. `Features.tsx` — 6 glass cards w/ lucide icons, neon hover border
5. `Programs.tsx` — 6 program cards with generated action photography, hover zoom, neon corner accents
6. `Gallery.tsx` — asymmetric image grid (5 generated training shots), angular clip-paths, green corner accents
7. `Experience.tsx` — 2 large showcase cards (transformation + analytics) with floating UI mockups
8. `Trainers.tsx` — 3 B&W trainer portraits, neon border glow on hover
9. `Testimonials.tsx` — cinematic transformation cards with rating stars and stats
10. `Pricing.tsx` — 3 tiers (Basic, Pro highlighted, Elite), glassmorphism, spotlight hover
11. `AppShowcase.tsx` — generated phone mockup with neon UI dashboard
12. `CTA.tsx` — neon green gradient block, email + Join Now
13. `Footer.tsx` — matte black, neon accents, nav + socials + contact

## Imagery

Generate ~10 images with `imagegen` (fast tier, B&W muscular athletes, dramatic studio lighting):
- hero-athlete, 6 program shots, 5 gallery shots, 3 trainer portraits, 2 testimonial transformations, 1 app dashboard mockup. Stored under `src/assets/`, imported as ES6.

## Motion & Effects

- Tailwind keyframes: `float`, `glow-pulse`, `marquee`, `scroll-reveal` (no Motion lib needed — pure CSS for performance)
- Hover: scale, neon shadow lift, image zoom via `group-hover:scale-105`
- Glass cards: `backdrop-blur-xl` + translucent border using `--glass-*` tokens

## SEO

- `__root.tsx` updated with font preconnect/stylesheet links
- Index route `head()`: title "FiTusion — Sculpt Your Body, Elevate Your Spirit", meta description, og tags. Single H1 in Hero. Alt text on every image.

## Out of Scope

- No backend, auth, or Cloud (static marketing page only)
- No additional routes — single landing page as requested
- Form submits are visual only (toast on submit)

Ready to build when you approve.