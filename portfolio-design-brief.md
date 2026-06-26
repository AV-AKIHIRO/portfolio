# Portfolio Design Brief
## CS/ImTech Student — Campus Placement Season
### Prepared for: Claude Code Handoff

---

## 0. Project Overview

A personal portfolio website for a 4th-year Integrated M.Tech (ImTech) Computer Science student,
built specifically for the upcoming on-campus placement season. The goal is a site that functions
as a narrative device — not just a resume mirror — that builds recruiter trust within 60–90 seconds.

**Primary audience:** Campus recruiters (product, SDE, and backend roles)
**Secondary audience:** Referral contacts, LinkedIn visitors
**Time constraint:** Recruiters spend 45–90 seconds before deciding to dig deeper
**Outcome goal:** Get the recruiter to click "Download Resume" or reach out via email

---

## 1. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Fast, SEO-friendly, Vercel deployment |
| Styling | Tailwind CSS | Utility-first, no CSS bloat |
| Animations | Framer Motion | Scroll triggers, hover states, page load sequences |
| Icons | Lucide React | Consistent, clean icon set |
| Fonts | Geist (headings) + Inter (body) + JetBrains Mono (code/labels) | Premium feel, free |
| Deployment | Vercel (free tier) | Zero config, instant previews |
| Analytics | Vercel Analytics (optional) | Track recruiter engagement |

**Install commands:**
```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app
cd portfolio
npm install framer-motion lucide-react
npm install @next/font
```

---

## 2. Color System

### Primary Theme: Deep Slate + Electric Indigo (Dark-First)

```css
/* Paste into globals.css as CSS variables */
:root {
  /* Backgrounds */
  --bg-primary:    #0a0a0f;   /* near-black with blue undertone */
  --bg-secondary:  #0f0f1a;   /* slightly lifted, for cards/panels */
  --bg-tertiary:   #1a1a2e;   /* hover states, skill chips */

  /* Text */
  --text-primary:  #e2e8f0;   /* main body text */
  --text-secondary:#94a3b8;   /* muted labels, dates, metadata */
  --text-muted:    #475569;   /* very muted, placeholder-level */

  /* Accent */
  --accent:        #6366f1;   /* indigo — primary CTA, highlights */
  --accent-light:  #818cf8;   /* hover state of accent */
  --accent-glow:   rgba(99, 102, 241, 0.15); /* for glows/halos */

  /* Borders */
  --border:        rgba(255, 255, 255, 0.06);
  --border-hover:  rgba(99, 102, 241, 0.4);

  /* Status colors */
  --green:         #10b981;   /* available / open to work badge */
  --amber:         #f59e0b;   /* featured tag */
}
```

**Why indigo over Brittany's teal:**
- Teal has become the default CS portfolio color (overused)
- Indigo reads as "thoughtful engineering" — less design-adjacent, more systems-adjacent
- Distinguishes you in a sea of navy + teal portfolios

### Dark Mode Only (Initially)
Do not implement light mode toggle until after placement season. Dark-first is faster to build
well, and most modern SDE portfolio visitors expect dark mode.
Add a light mode toggle later as a V2 feature — it signals frontend maturity without being required.

---

## 3. Typography Scale

```css
/* Font stack */
--font-display: 'Geist', sans-serif;     /* headings, name */
--font-body:    'Inter', sans-serif;     /* paragraphs, descriptions */
--font-mono:    'JetBrains Mono', monospace; /* tech tags, labels, code */

/* Scale (Tailwind equivalents) */
--text-hero:    clamp(3rem, 8vw, 5.5rem);   /* name in hero */
--text-tagline: clamp(1.25rem, 3vw, 1.75rem); /* hero tagline */
--text-h2:      clamp(1.5rem, 3vw, 2rem);   /* section titles */
--text-h3:      1.125rem;                   /* card titles */
--text-body:    1rem;                       /* 16px body */
--text-small:   0.875rem;                   /* labels, dates */
--text-xs:      0.75rem;                    /* tech tags, badges */

/* Line heights */
--leading-tight:  1.2;   /* hero text */
--leading-snug:   1.4;   /* headings */
--leading-normal: 1.7;   /* body text — generous for readability */
```

---

## 4. Site Architecture & Layout

### Overall Pattern
Single-page scroll application. Below the hero, a **two-column sticky layout**:
- Left panel (35% width, sticky): Name, active-section nav, social icons, "Open to Work" badge
- Right panel (65% width, scrollable): All content sections

On mobile: left panel collapses, nav becomes a hamburger overlay menu.

### Full Layout Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    STICKY TOP NAV                       │
│  [Logo/Initials]              [About Projects Exp CTA]  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                                                         │
│              FULL-VIEWPORT HERO SECTION                 │
│                                                         │
│   [Animated gradient mesh background]                   │
│   [Cursor-following spotlight glow]                     │
│                                                         │
│   Hey, I'm                                              │
│   ██████████████████  ← Name, 72-80px, Geist bold      │
│   I build systems that [don't break at 3am].            │
│   4th-year CS @ [Institute] · SDE · Full-stack · ML    │
│                                                         │
│   [View Projects ↓]     [Download Resume ↗]            │
│                                                         │
│   Scroll indicator ↓                                    │
└─────────────────────────────────────────────────────────┘

┌──────────────┬──────────────────────────────────────────┐
│  STICKY LEFT │  SCROLLABLE RIGHT                        │
│              │                                          │
│  Full Name   │  ── ABOUT ──────────────────────────    │
│              │  Photo (optional) + 2-3 para story       │
│  ○ About     │  Quick-facts row                         │
│  ● Skills    │                                          │
│  ○ Projects  │  ── SKILLS ─────────────────────────    │
│  ○ Experience│  Logo grid (greyscale → color on hover)  │
│  ○ Education │  Grouped: Languages / Frameworks /       │
│  ○ Contact   │  Tools & Infra / Databases               │
│              │                                          │
│  [GitHub]    │  ── PROJECTS ───────────────────────    │
│  [LinkedIn]  │  1 Featured hero project (full width)    │
│  [Twitter]   │  2x2 grid of secondary projects          │
│  [Email]     │                                          │
│              │  ── EXPERIENCE ─────────────────────    │
│  ⚡ Building: │  Vertical timeline format               │
│  [project]   │                                          │
│              │  ── EDUCATION ──────────────────────    │
│              │  Minimal — 3 lines max                   │
│              │                                          │
│              │  ── ACHIEVEMENTS ───────────────────    │
│              │  3-4 highlight callouts                  │
│              │                                          │
│              │  ── CONTACT ────────────────────────    │
│              │  Big CTA + email + links                 │
└──────────────┴──────────────────────────────────────────┘
```

---

## 5. Section-by-Section Specifications

### 5.1 Navigation (Sticky Top)

- Height: 64px (compresses to 48px on scroll)
- Background: transparent → `bg-primary/80 backdrop-blur-md` on scroll
- Border-bottom: appears on scroll with `border-border`
- Left: Initials in a small pill or monogram (e.g. `<AS />` styled as code)
- Right: section anchor links + optional theme toggle icon
- Active link: indigo colored, not bold — subtle
- Mobile: hamburger → full-screen overlay menu, centered links, large font

### 5.2 Hero Section

**Background effect:**
Three large gradient orbs (`position: absolute, border-radius: 50%, filter: blur(120px)`)
animated with `@keyframes` to slowly drift. Colors: deep indigo, violet, near-black.
Opacity: 0.4–0.6. This creates an ambient depth without being distracting.

**Cursor glow (desktop only):**
A radial gradient `div` that follows `mousemove` events via JS.
`background: radial-gradient(600px at {x}px {y}px, rgba(99,102,241,0.08), transparent 80%)`
Positioned `fixed`, `pointer-events: none`, `z-index: 0`.
This is the signature interaction from Linear.app — elegant, not flashy.

**Content layout (centered, max-width 800px):**
```
[small label]    Hey, I'm         ← font-mono, text-secondary, letter-spacing wide
[H1 name]        Arjun Sharma.    ← Geist, hero size, text-primary
[tagline]        I build systems that scale.  ← Geist medium, accent color
[descriptor]     4th-year CS @ IIT X · Full-stack · Backend-leaning · Open to SDE roles
[CTAs]           [View Projects]  [Resume ↗]
```

**Animation sequence (Framer Motion, staggered):**
- Label fades in: delay 0.2s
- Name slides up + fades in: delay 0.4s
- Tagline slides up + fades in: delay 0.6s
- Descriptor: delay 0.8s
- CTAs: delay 1.0s
- Scroll indicator bounces: delay 1.5s

**Tagline options (pick one that fits you):**
- "I build systems that don't break at 3am."
- "Full-stack engineer. Backend at heart."
- "I turn architecture diagrams into production code."
- "I obsess over the milliseconds."
- "Code that scales. Interfaces that don't suck."

### 5.3 About Section

**Layout:** Optional split — photo left (or none), text right. Or text only, full width.

**Content structure:**
1. Opening line — who you are as a *thinker*, not just a developer
2. Para 1 — what you build, what you care about technically
3. Para 2 — what makes you different (research? open source? competitive programming? niche domain?)
4. Quick-facts row (icons + short text):
   - 📍 [City, State]
   - 🎓 [Institute] — ImTech CS, Graduating [Year]
   - 🛠️ Open to: SDE / Backend / Full-stack roles
   - ⚡ Currently: [What you're building or exploring right now]

**Photo (if included):**
- Circular crop, 160x160px on desktop
- Natural, well-lit, approachable — not a formal passport photo
- Slight indigo border ring on hover

**GitHub contribution graph (optional but recommended):**
Use the `github-contributions-api` or embed SVG from `ghchart.rshah.org/{username}`
Shows consistent coding activity — more convincing than any claim in text.

### 5.4 Skills Section

**Layout:** Logo grid, 6 columns on desktop, 4 on tablet, 3 on mobile.

**Behavior:**
- Default state: SVG logos rendered in greyscale (`filter: grayscale(100%) opacity(60%)`)
- Hover state: Full color + tooltip with skill name + `filter: none`
- Transition: 200ms ease

**Grouping (use subtle section labels above each group):**
```
Languages        Python  JavaScript  TypeScript  C++  Java  Go
Frameworks       React  Next.js  FastAPI  Express  Django  Spring
Tools & Infra    Docker  Git  Linux  AWS  Vercel  Postman
Databases        PostgreSQL  MongoDB  Redis  MySQL  Supabase
```

**DO NOT use:**
- Skill progress bars (meaningless, amateurish)
- Percentage ratings
- Text-only tag clouds (waste of the visual opportunity)

### 5.5 Projects Section

**Featured Project (top, full width):**
```
┌─────────────────────────────────────────────────────┐
│  ┌─── Browser chrome (dots) ───────────────────┐   │
│  │                                              │   │
│  │   [Real screenshot or animated GIF demo]     │   │
│  │                                              │   │
│  └──────────────────────────────────────────────┘   │
│                                                     │
│  Featured Project ← small accent label              │
│  Project Name ← H3, large                          │
│  One sentence description of what it does and why   │
│  it matters. Written for a recruiter, not a readme. │
│                                                     │
│  [React] [FastAPI] [PostgreSQL] [Docker]            │
│                                                     │
│  [↗ Live Demo]   [<> GitHub]                        │
└─────────────────────────────────────────────────────┘
```

**Secondary project cards (2-column grid):**
Each card contains:
- Project name (H4)
- 1-line description (what problem it solves)
- Tech tags (max 4)
- GitHub + Live links
- Hover: card lifts (translateY -4px), left border slides in as accent color line

**Project card hover animation:**
```css
/* The "sliding border" hover effect */
.project-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transition: transform 200ms ease;
}
.project-card:hover::before { transform: scaleY(1); }
```

**How many projects:** 1 featured + 3–4 secondary. Never more than 5 total visible.
Add a "View All Projects" link to a separate `/projects` archive page.

**What to include in descriptions:**
- Lead with the problem/impact, not the tech: "A real-time collaborative code editor used by 200+ students during hackathons" not "Built with WebSocket and React."
- Add a metric if you have one — even small ("500 API calls/day", "used in a 48-hour hackathon", "deployed to 3 university clubs")
- List reasoning for key tech choices in the extended view (optional expandable section)

### 5.6 Experience Section

**Layout:** Vertical timeline

```
[2024 — Present]    Role Title · Company Name
                    2–3 bullet points as impact statements
                    [Tech tag] [Tech tag] [Tech tag]

[Summer 2023]       Internship Title · Company
                    2–3 bullet points
                    [Tech tag] [Tech tag]
```

**Writing the bullets:**
- Start with an action verb: Built, Designed, Reduced, Led, Shipped, Integrated
- Include a metric whenever possible: "Reduced API response time by 40% through query optimization"
- If no metric: describe scope — "across 5 microservices", "serving 10k+ daily requests"
- Do NOT write: "Responsible for developing..." or "Worked on..."

**Timeline visual:**
- Thin vertical line in `var(--border)` on the left
- Small circle dot at each entry (indigo filled for current, outlined for past)
- Date range in `font-mono`, `text-secondary`, small

### 5.7 Education Section

Keep this minimal. Recruiters already know you're in ImTech — don't waste space.

```
[Institute Logo]   Institute Name (abbreviated)
                   Integrated M.Tech — Computer Science
                   CGPA: X.XX / 10 · Expected: [Month Year]
                   [Relevant Coursework: DSA, OS, DBMS, ML, Networks]
```

One card. No timeline. No long descriptions.

### 5.8 Achievements / Extra (Optional but Powerful)

3–4 callout cards in a row:

```
┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│  🏆            │  │  💻            │  │  📄            │
│  Rank X        │  │  Open Source   │  │  Research      │
│  Competitive   │  │  X stars on    │  │  Paper/Poster  │
│  Programming   │  │  GitHub repo   │  │  Published     │
└────────────────┘  └────────────────┘  └────────────────┘
```

Use for: competitive programming rankings (Codeforces, LeetCode), hackathon wins,
open source contributions, research publications, scholarships, leadership roles.

### 5.9 Contact Section

```
Let's build something together.

[Large email address, click to copy or mailto]

[GitHub icon]  [LinkedIn icon]  [Twitter icon]  [Resume PDF ↗]

Built by [Your Name] · Designed with intention · © 2025
```

**The CTA headline matters.** Not "Get In Touch." Not "Contact Me." Something more personal:
- "Let's build something together."
- "Open to opportunities. Always up for a good problem."
- "Currently looking for SDE roles. Say hello."

---

## 6. Interactions & Animations

### Principles
- Every animation must be purposeful — it should communicate state, guide attention, or reward curiosity
- Total animation budget: keep page feeling snappy. No element should take more than 600ms to appear
- Respect `prefers-reduced-motion` — wrap all Framer Motion animations in a check

### Animation Catalog

| Element | Animation | Duration | Library |
|---|---|---|---|
| Hero content | Staggered fade-up on load | 0.2s per item, starts 0.2s | Framer Motion |
| Section entry | Fade-up as section enters viewport | 0.4s | Framer Motion (whileInView) |
| Nav background | Blur + border appears on scroll | 200ms | CSS transition |
| Nav active indicator | Slide between links | 200ms | Framer Motion layout |
| Project card | Lift (Y: -4px) + shadow | 200ms | CSS transition |
| Project card border | Scale from 0 to 1 | 200ms | CSS transform |
| Skill logo | Greyscale → color | 200ms | CSS filter transition |
| Cursor glow | Follows mouse, eased | Continuous | JS requestAnimationFrame |
| Gradient orbs (hero) | Slow drift | 8–12s loop | CSS @keyframes |
| CTA buttons | Subtle scale on hover | 150ms | CSS transform |
| "Currently building" | Gentle pulse on dot | 2s loop | CSS @keyframes |

### Scroll-Triggered Animation (Framer Motion pattern)
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, ease: "easeOut" }}
  viewport={{ once: true, margin: "-100px" }}
>
  {/* Section content */}
</motion.div>
```

Use `viewport={{ once: true }}` — sections should only animate in once, not every time you scroll past them.

### What NOT to Do
- No particle systems (particles.js, tsParticles — overused, heavy)
- No parallax scrolling (accessibility issue, causes motion sickness)
- No auto-playing audio
- No confetti or celebration animations
- No loading screens over 1 second
- No infinite looping text tickers (overused in 2024–25)

---

## 7. Responsive Design Strategy

### Breakpoints (Tailwind defaults)
```
sm:  640px   Landscape mobile
md:  768px   Tablet portrait
lg:  1024px  Tablet landscape / small laptop  ← main layout change here
xl:  1280px  Desktop
2xl: 1536px  Large desktop
```

### Layout Changes by Breakpoint

**Mobile (< lg):**
- Single column layout throughout
- Hero: remove cursor glow, keep gradient orbs at reduced opacity
- Sticky left panel collapses — nav moves to hamburger
- Project grid: 1 column
- Skills grid: 3 columns
- Font sizes scale down via `clamp()`

**Tablet (md–lg):**
- Still single column, but more breathing room
- Skills grid: 4 columns
- Project grid: 2 columns (no featured hero treatment)

**Desktop (lg+):**
- Full two-column sticky layout
- All animations enabled
- Cursor glow enabled

### Mobile Nav
Hamburger (3 lines → X transition) in top-right.
Opens full-screen overlay with centered section links in large font (2rem+).
Dark overlay background with backdrop blur.
Links animate in with stagger.

---

## 8. Performance Targets

| Metric | Target | How |
|---|---|---|
| Lighthouse Performance | > 90 | Next.js Image optimization, minimal JS |
| First Contentful Paint | < 1.5s | Critical CSS inlined, font preload |
| Largest Contentful Paint | < 2.5s | Hero image/orb is pure CSS |
| Bundle size | < 200KB initial JS | No heavy libraries |
| Images | WebP format | Next.js `<Image>` component auto-converts |

**Font loading strategy:**
```js
// Use Next.js font optimization — zero layout shift
import { Geist, Inter, JetBrains_Mono } from 'next/font/google'
```

**No heavy dependencies allowed:**
- No jQuery, no Bootstrap, no Lodash
- Icons: Lucide React (tree-shakeable)
- Animations: Framer Motion (code-split per section)

---

## 9. SEO & Meta Tags

These matter when your URL gets shared in placement WhatsApp groups or LinkedIn.

```jsx
// app/layout.tsx
export const metadata = {
  title: 'Your Name — Software Engineer',
  description: 'Portfolio of [Your Name], a CS student at [Institute] specializing in full-stack and backend development. Open to SDE roles.',
  openGraph: {
    title: 'Your Name — Software Engineer',
    description: '...',
    url: 'https://yourname.dev',
    siteName: 'Your Name',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name — Software Engineer',
    description: '...',
    images: ['/og-image.png'],
  },
}
```

**OG Image:** Create a 1200×630px image with your name, role, and a clean design.
This renders as a rich preview card when the link is shared anywhere.
Tool: use `@vercel/og` to generate it dynamically from a route.

---

## 10. Personality & Differentiator Features

### "Currently Building" Badge (left panel)
```
⚡ Building: Distributed task queue in Go
```
Small pill in the sticky left panel. Update manually in the codebase whenever relevant.
Signals: active, curious, always building.

### GitHub Activity Graph
Embed in About section or Experience section:
```html
<img src="https://ghchart.rshah.org/6366f1/yourusername" alt="GitHub contributions" />
```
Replace `6366f1` with your accent color. Shows consistent coding history.

### Keyboard Shortcut Easter Egg (optional)
Press `/` to open a command palette that filters projects.
Or: Konami code triggers a fun animation.
Only build this after the core site is done.

### Resume Hosting
Host as `yourname.dev/resume` — renders PDF in browser (new tab), not a download.
Use Next.js route with `<iframe>` or redirect to a Vercel-hosted PDF.
Name the file descriptively: `YourName_SDE_Resume_2025.pdf`

---

## 11. Folder Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Main single-page component
│   ├── globals.css         # CSS variables, base styles
│   └── og/
│       └── route.tsx       # Dynamic OG image generation
├── components/
│   ├── layout/
│   │   ├── Nav.tsx         # Sticky top nav
│   │   ├── SidePanel.tsx   # Sticky left panel (desktop)
│   │   └── MobileMenu.tsx  # Hamburger overlay
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── ProjectCard.tsx
│       ├── SkillLogo.tsx
│       ├── TechTag.tsx
│       ├── SectionHeading.tsx
│       └── CursorGlow.tsx
├── data/
│   ├── projects.ts         # All project data
│   ├── experience.ts       # Work/internship history
│   ├── skills.ts           # Skills with logo paths
│   └── config.ts           # Name, tagline, social links, contact
├── public/
│   ├── resume.pdf
│   ├── og-image.png
│   ├── images/
│   │   └── projects/       # Project screenshots
│   └── icons/
│       └── skills/         # SVG logos for skills
└── tailwind.config.ts      # Extended with CSS variable tokens
```

**Key principle:** All content lives in `/data/*.ts` files. No content hardcoded in components.
This makes updates instant and keeps components clean.

---

## 12. Content Templates

### data/config.ts
```typescript
export const config = {
  name: "Your Full Name",
  tagline: "I build systems that don't break at 3am.",
  descriptor: "4th-year CS @ [Institute] · Full-stack · Backend-leaning · Open to SDE roles",
  currentlyBuilding: "Distributed task queue in Go",
  email: "you@email.com",
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername", // optional
  },
  resumeUrl: "/resume.pdf",
  about: {
    paragraphs: [
      "Opening sentence — who you are as a thinker...",
      "Para 2 — what you build, what you care about technically...",
      "Para 3 — what makes you different...",
    ],
    quickFacts: [
      { icon: "MapPin", text: "City, State" },
      { icon: "GraduationCap", text: "Institute — ImTech CS, Graduating 20XX" },
      { icon: "Briefcase", text: "Open to: SDE / Backend / Full-stack" },
    ]
  }
}
```

### data/projects.ts
```typescript
export const projects = [
  {
    id: "project-slug",
    title: "Project Name",
    description: "One sentence description of what it does and why it matters. Lead with impact.",
    longDescription: "Longer description for modal or expanded view...",
    tech: ["React", "FastAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/you/repo",
    live: "https://project.vercel.app",
    image: "/images/projects/project-slug.png",
    featured: true, // only one project should be featured: true
    metric: "Used by 200+ students",  // optional
  },
]
```

### data/experience.ts
```typescript
export const experience = [
  {
    role: "Software Engineering Intern",
    company: "Company Name",
    companyUrl: "https://company.com",
    period: "May — Aug 2024",
    bullets: [
      "Built X that reduced Y by Z%.",
      "Designed and shipped W feature serving N users.",
      "Led integration of A with B, eliminating C pain point.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis"],
  },
]
```

---

## 13. Common Mistakes to Actively Avoid

| Mistake | Why It's Bad | Fix |
|---|---|---|
| Progress bar skill ratings | Meaningless metric, screams student template | Logo grid with hover |
| "Passionate, hardworking developer" | Every single portfolio says this | Specific, concrete voice |
| 8–10 projects listed | Recruiter judges you by the weakest | 3–5 strong ones only |
| Education as second section | Signals your degree is your best credential | Put it near the bottom |
| Resume opens in same tab | Interrupts the portfolio flow | `target="_blank"` always |
| Generic tagline ("CS Student") | Forgettable within 3 seconds | Sharp, specific one-liner |
| No live demos | Recruiter can't verify the project works | Deploy everything to Vercel/Render |
| No OG image meta tag | Link preview looks blank when shared | Always set og:image |
| Dark overlay text on project images | Hard to read | Use backdrop card below image |
| Skill tags inside hero section | Overwhelms before they know you | Let hero breathe, skills get own section |

---

## 14. Claude Code Starter Prompt

Use this as your **first message** when you open Claude Code in the project folder:

---

> I'm building a personal portfolio website for campus placements. Here's the complete design brief:
>
> **Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
> **Design:** Dark theme — deep slate (#0a0a0f) background, indigo (#6366f1) accent, Geist + Inter fonts
> **Layout:** Single-page scroll. Full-viewport hero → two-column sticky layout below (35% left panel, 65% right content)
> **Sections in order:** Hero, About, Skills, Projects, Experience, Education, Achievements, Contact
> **Key interactions:** Cursor-following radial gradient glow, scroll-triggered fade-up animations, skill logos greyscale → color on hover, project card lift + sliding left border on hover
> **Content in /data/*.ts files** — no hardcoded content in components
> **Personality features:** "Currently Building" badge in left panel, GitHub activity graph in About
>
> Please start by scaffolding the full folder structure, installing dependencies, and setting up the Tailwind config with my CSS variable color system. Then build the Hero section first.

---

## 15. Launch Checklist

Before sharing with recruiters, verify:

- [ ] OG image renders correctly (test at opengraph.xyz)
- [ ] Resume PDF loads in new tab at `/resume`
- [ ] All project links work (GitHub + live demo)
- [ ] Skill logos all load (no broken images)
- [ ] Mobile layout tested at 375px, 768px, 1280px
- [ ] Lighthouse score > 85 on Performance, Accessibility, SEO
- [ ] `<title>` and `<meta description>` set correctly
- [ ] Email link works (`mailto:` or copy-to-clipboard)
- [ ] No console errors in production build
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Fonts load without layout shift (FOUT)
- [ ] Domain configured (yourname.dev or yourname.vercel.app)
- [ ] Analytics enabled to track recruiter visits

---

*Design brief compiled from conversation context. Last updated: May 2026.*
*Reference inspiration: brittanychiang.com (layout pattern), Linear.app (cursor glow), Vercel.com (typography system)*
