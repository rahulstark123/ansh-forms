"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  FileText,
  FolderOpen,
  Eye,
  Layers,
  Lock,
  Mail,
  Menu,
  Moon,
  Palette,
  Phone,
  QrCode,
  Rocket,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Sun,
  Wand2,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLockup, RasimLabsCredit } from "@/components/brand/brand-mark";
import { BRAND_WORDMARK, PARENT_URL } from "@/lib/site";
import { FREE_PLAN_EXCLUDED, FREE_PLAN_INCLUDED, PRICING_COPY, PRO_PLAN_FEATURES } from "@/lib/plan-features";
import { LANDING_FAQS } from "@/lib/landing-seo";

/*
 * Forms landing page. Same layout and design as Tasks (Rasim Labs style):
 * black, white and greys; Instrument Sans + JetBrains Mono. Only the content is forms-specific.
 * Tokens (bg-rl-*, text-rl-*) and atoms (.rl-hero-mesh, .rl-bg-grid, .rl-text-gradient)
 * live in globals.css under the `.rl` scope, so the in-app theme is untouched.
 */

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const CONTACT_PHONE = "+919110062950";
const WHATSAPP_URL = `https://wa.me/919110062950?text=${encodeURIComponent("Hi")}`;
const THEME_STORAGE_KEY = "ansh-landing-theme";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "AI", href: "#ai" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
] as const;

const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/anshapps" },
  { name: "Instagram", href: "https://www.instagram.com/anshapps?igsh=d2hwZHVmMWQ3cjJ1" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC87q1S2bTuzpj-VwFM6l6fw" },
  { name: "WhatsApp", href: WHATSAPP_URL },
] as const;

type Feature = { title: string; description: string; Icon: LucideIcon };

const FEATURES: Feature[] = [
  {
    title: "Visual builder",
    description: "Design multi-step forms on a drag-and-build canvas with live previews, validation rules and responsive inputs.",
    Icon: FileText,
  },
  {
    title: "AI form generation",
    description: "Describe the form you need in plain language and get a complete schema. Fine-tune every field afterwards.",
    Icon: Sparkles,
  },
  {
    title: "Brand customization",
    description: "Add your logo, header, footer and typography, and pick backgrounds that match your business identity.",
    Icon: Palette,
  },
  {
    title: "Response analytics",
    description: "Track views, conversion and completion from live charts. Export submissions to CSV whenever you need them.",
    Icon: BarChart3,
  },
  {
    title: "Media library",
    description: "Keep logos, form media and respondent uploads in one secure place, ready to reuse across forms.",
    Icon: FolderOpen,
  },
  {
    title: "Share anywhere",
    description: "Publish short links, embed codes or high-resolution QR codes for posters, counters and printed material.",
    Icon: QrCode,
  },
];

const AI_POINTS = [
  { title: "Schema from a prompt", description: "Describe the purpose of a form and get fields, labels and validation drafted for you." },
  { title: "Fields you can edit", description: "Every generated field is an ordinary field. Reorder, rename or remove it in the visual builder." },
  { title: "Templates to start", description: "Begin from ready-made layouts for admissions, feedback, events, orders and more." },
  { title: "Brand applied", description: "Generated forms pick up your logo, colors and background so they match the rest of your forms." },
] as const;

const HOW_IT_WORKS: Feature[] = [
  { title: "Create a workspace", description: "Sign up and name your workspace. It takes about two minutes.", Icon: Layers },
  { title: "Build your form", description: "Use the visual builder, a template, or let AI draft the first version.", Icon: Wand2 },
  { title: "Share it", description: "Send the short link, embed it or print the QR code.", Icon: Share2 },
  { title: "Act on responses", description: "Follow views, conversions and answers in the analytics dashboard.", Icon: Rocket },
];

const COMPARISONS = [
  {
    title: "Compared to Typeform",
    summary: "Brand-ready forms without premium paywalls.",
    them: "Typeform restricts basic features, custom colors and response volumes behind expensive pricing tiers.",
    us: "A visual builder, premium brand themes and analytics under one simple pricing structure.",
  },
  {
    title: "Compared to Google Forms",
    summary: "Custom branded forms, not rigid generic lists.",
    them: "Google Forms is free but offers basic layouts that do not represent your corporate identity.",
    us: "Logo styling, custom headers and background themes that match your business.",
  },
  {
    title: "Compared to Jotform",
    summary: "Fast building without heavy layouts.",
    them: "Jotform is complex, gets expensive quickly, limits file uploads and loads slowly.",
    us: "High-speed visual building, response analytics and secure file storage in one workspace.",
  },
] as const;

const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const SECTION = "py-24 sm:py-32";
const FOCUS = "outline-none focus-visible:ring-[3px] focus-visible:ring-rl-fg/30";
const BTN_BASE = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 [&_svg]:size-4 ${FOCUS}`;
const BTN_PRIMARY = `${BTN_BASE} bg-rl-primary text-rl-primary-fg shadow-sm hover:bg-rl-primary/90`;
const BTN_OUTLINE = `${BTN_BASE} border border-rl-border bg-rl-bg shadow-sm hover:bg-rl-muted`;
const PILL =
  "inline-flex items-center gap-2 rounded-full border border-rl-border bg-rl-bg/70 px-3.5 py-1.5 text-sm text-rl-muted-fg shadow-sm backdrop-blur";
const EYEBROW = "inline-flex items-center gap-1.5 rounded-full bg-rl-muted px-3 py-1 text-[0.8125rem] font-medium text-rl-fg";
const ICON_BOX = "flex size-11 items-center justify-center rounded-xl border border-rl-border bg-rl-muted text-rl-fg";
const LINK = `rounded-sm text-sm text-rl-muted-fg transition-colors hover:text-rl-fg ${FOCUS}`;

const noopSubscribe = () => () => {};

const THEME_EVENT = "ansh-landing-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

/** Landing opens in dark mode unless the visitor picked light before. */
function readStoredDark() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored ? stored === "dark" : true;
  } catch {
    return true;
  }
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

/** Fades and rises content into view once. Reduced-motion users see it immediately. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`transition-[opacity,transform] duration-600 ease-out motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-5 ${alignment}`}>
      <span className={dark ? "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.8125rem] font-medium text-zinc-200" : EYEBROW}>
        {eyebrow}
      </span>
      <h2 className={`text-4xl font-bold tracking-[-0.02em] sm:text-6xl ${dark ? "text-white" : "text-rl-fg"}`}>{title}</h2>
      {description && (
        <p className={`text-pretty text-base leading-relaxed sm:text-lg ${dark ? "text-zinc-400" : "text-rl-muted-fg"}`}>{description}</p>
      )}
    </Reveal>
  );
}

function LogoMark({ size = "md", productName = "Forms" }: { size?: "md" | "sm"; productName?: string }) {
  return <BrandLockup size={size === "md" ? 36 : 28} productName={productName} textClassName="text-rl-fg" />;
}

function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-rl-border bg-rl-bg text-rl-fg transition-colors hover:bg-rl-muted ${FOCUS}`}
    >
      {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Product mockups (forms content, Tasks visual style)                 */
/* ------------------------------------------------------------------ */

const HERO_STATS = [
  { label: "Views", value: "4.2k", delta: "+12%", icon: Eye },
  { label: "Responses", value: "890", delta: "+8%", icon: Users },
  { label: "Conversion", value: "24%", delta: "+3%", icon: TrendingUp },
];

const HERO_WEEK = [
  { day: "M", value: 40 },
  { day: "T", value: 65 },
  { day: "W", value: 50 },
  { day: "T", value: 80 },
  { day: "F", value: 58 },
  { day: "S", value: 92 },
  { day: "S", value: 70 },
];
const HERO_PEAK_INDEX = 5;

const HERO_FIELDS = [
  { label: "Full name", type: "Text", required: true, rating: 0 },
  { label: "Email address", type: "Email", required: true, rating: 0 },
  { label: "How would you rate us?", type: "Rating", required: false, rating: 4 },
  { label: "Anything else to share?", type: "Long text", required: false, rating: 0 },
];

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-rl-border bg-rl-muted/40 px-4 py-3">
      <div className="flex shrink-0 gap-1.5">
        <span className="size-2.5 rounded-full bg-rl-muted-fg/25" />
        <span className="size-2.5 rounded-full bg-rl-muted-fg/25" />
        <span className="size-2.5 rounded-full bg-rl-muted-fg/25" />
      </div>
      <div className="mx-auto flex min-w-0 max-w-md flex-1 items-center gap-2 rounded-md border border-rl-border bg-rl-bg px-3 py-1">
        <Lock className="size-3 shrink-0 text-rl-muted-fg" />
        <span className="truncate font-mono text-xs text-rl-muted-fg">{title}</span>
      </div>
      <span className="w-10 shrink-0" aria-hidden />
    </div>
  );
}

function HeroFormsMockup() {
  return (
    <div className="overflow-hidden rounded-3xl border border-rl-border bg-rl-card shadow-xl shadow-black/5">
      <WindowChrome title="forms.rasimlabs.store/customer-feedback" />
      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-5 border-b border-rl-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-rl-fg">Customer feedback</p>
              <p className="mt-1 text-xs text-rl-muted-fg">Published · 3 sections</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rl-border bg-rl-bg px-2.5 py-1 text-[11px] font-medium text-rl-fg">
              <span className="size-1.5 rounded-full bg-rl-fg" />
              Live
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="rounded-xl border border-rl-border bg-rl-bg p-3">
                <div className="flex items-center justify-between text-rl-muted-fg">
                  <s.icon className="size-3.5" />
                  <span className="font-mono text-[10px] text-rl-fg">{s.delta}</span>
                </div>
                <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-rl-fg">{s.value}</p>
                <p className="text-[11px] text-rl-muted-fg">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-rl-border bg-rl-bg p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-rl-fg">Responses this week</p>
              <p className="font-mono text-[11px] text-rl-muted-fg">Peak · Sat</p>
            </div>
            <div className="mt-4 flex h-28 items-end gap-2.5">
              {HERO_WEEK.map((d, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span
                    className={`w-full rounded-md ${i === HERO_PEAK_INDEX ? "bg-rl-fg" : "bg-rl-muted-fg/25"}`}
                    style={{ height: `${d.value}%` }}
                  />
                  <span className="text-[10px] font-medium text-rl-muted-fg">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-widest text-rl-muted-fg">Live preview</p>
            <span className="rounded-md border border-rl-border px-2 py-0.5 text-[10px] font-medium text-rl-muted-fg">
              Form
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {HERO_FIELDS.map((f, index) => (
              <li
                key={f.label}
                className={`rounded-xl border bg-rl-bg px-4 py-3 ${
                  index === 1 ? "border-rl-fg ring-[3px] ring-rl-fg/10" : "border-rl-border"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium text-rl-muted-fg">
                    {pad(index + 1)} · {f.type}
                  </p>
                  {f.required && <span className="text-[11px] text-rl-muted-fg">Required</span>}
                </div>
                <p className="mt-1 text-sm text-rl-fg">{f.label}</p>
                {f.rating > 0 && (
                  <div className="mt-2 flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`size-4 ${n <= f.rating ? "fill-rl-fg text-rl-fg" : "text-rl-muted-fg/40"}`}
                      />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <p className="text-[11px] text-rl-muted-fg">Responses sync to your sheet</p>
            <span className="inline-flex h-9 shrink-0 items-center rounded-lg bg-rl-primary px-4 text-xs font-medium text-rl-primary-fg">
              Submit
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiPromptMockup() {
  const generated = ["Student name", "Date of birth", "Previous grade", "Parent contact", "Admission year"];
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 text-white shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <Sparkles className="size-4 text-zinc-300" aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-300">Generate a form</span>
      </div>
      <div className="space-y-5 p-6">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-zinc-300">
          &ldquo;Create a school admission form&rdquo;
        </div>
        <ul className="space-y-2.5">
          {generated.map((field, index) => (
            <li key={field} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5">
              <span className="text-sm text-zinc-200">{field}</span>
              <span className="font-mono text-[11px] text-zinc-500">{pad(index + 1)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ResponsesMockup() {
  const rows = [
    { name: "Priya M.", form: "Customer feedback", time: "2m ago", status: "Submitted" },
    { name: "Rahul K.", form: "Contact request", time: "14m ago", status: "Approved" },
    { name: "Sneha D.", form: "Event registration", time: "1h ago", status: "Under review" },
  ];
  return (
    <div className="rounded-3xl border border-rl-border bg-rl-muted/50 p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-semibold text-rl-fg">Recent responses</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rl-bg px-2.5 py-1 text-[0.8125rem] font-medium text-rl-muted-fg ring-1 ring-rl-border">
          <span className="size-1.5 rounded-full bg-rl-fg/40" />
          Live
        </span>
      </div>
      <ul className="divide-y divide-rl-border overflow-hidden rounded-2xl border border-rl-border bg-rl-bg">
        {rows.map((row) => (
          <li key={row.name} className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm font-medium text-rl-fg">{row.name}</p>
              <p className="mt-0.5 text-xs text-rl-muted-fg">
                {row.form} · {row.time}
              </p>
            </div>
            <span className="rounded-full bg-rl-muted px-2.5 py-1 text-[0.75rem] font-medium text-rl-fg">{row.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function LandingPageClient({ freePrice, proPrice }: { freePrice: string; proPrice: string }) {
  // True only on the client, so theme-dependent UI never mismatches the server render.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = useSyncExternalStore(subscribeTheme, readStoredDark, () => true);

  const setTheme = (dark: boolean) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div className={isDark ? "dark" : undefined}>
      <div className="rl relative min-h-screen overflow-x-clip antialiased selection:bg-rl-fg selection:text-rl-bg">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-rl-primary px-4 py-2 text-sm font-medium text-rl-primary-fg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>

        {/* ---------------------------------------------------------- */}
        {/* Navbar                                                      */}
        {/* ---------------------------------------------------------- */}
        <header
          className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
            scrolled || menuOpen ? "border-rl-border bg-rl-bg/75 shadow-sm backdrop-blur-md" : "border-transparent bg-transparent"
          }`}
        >
          <nav aria-label="Main" className={`${CONTAINER} flex h-16 items-center justify-between gap-4`}>
            <Link href="/" aria-label={`${BRAND_WORDMARK} home`} className={`shrink-0 rounded-md ${FOCUS}`}>
              <LogoMark />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-md px-3 py-2 text-sm font-medium text-rl-muted-fg transition-colors hover:bg-rl-muted hover:text-rl-fg ${FOCUS}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {mounted && <ThemeToggle isDark={isDark} onToggle={() => setTheme(!isDark)} />}
              <Link href="/login" className={`${BTN_BASE} h-10 rounded-lg px-4 text-rl-fg hover:bg-rl-muted max-md:hidden`}>
                Sign in
              </Link>
              <Link href="/signup" className={`${BTN_PRIMARY} h-10 rounded-lg px-5 max-md:hidden`}>
                Start free trial
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-rl-border bg-rl-bg text-rl-fg hover:bg-rl-muted lg:hidden ${FOCUS}`}
              >
                {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </nav>

          {menuOpen && (
            <div id="mobile-menu" className="border-t border-rl-border bg-rl-bg lg:hidden">
              <ul className={`${CONTAINER} flex flex-col gap-1 py-4`}>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-md px-3 py-3 text-base font-medium text-rl-fg hover:bg-rl-muted ${FOCUS}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="grid grid-cols-2 gap-2 pt-2 md:hidden">
                  <Link href="/login" onClick={() => setMenuOpen(false)} className={`${BTN_OUTLINE} h-11 rounded-lg`}>
                    Sign in
                  </Link>
                  <Link href="/signup" onClick={() => setMenuOpen(false)} className={`${BTN_PRIMARY} h-11 rounded-lg`}>
                    Start free trial
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </header>

        <main id="main">
          {/* -------------------------------------------------------- */}
          {/* Hero                                                      */}
          {/* -------------------------------------------------------- */}
          <section id="top" className="relative -mt-16 overflow-hidden pt-16">
            <div aria-hidden="true" className="rl-hero-mesh pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="rl-bg-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className={`${CONTAINER} relative pt-20 pb-14 text-center md:pt-28 md:pb-20`}>
              <a href="#ai" className={`${PILL} transition-colors hover:text-rl-fg ${FOCUS}`}>
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-rl-fg/40" />
                  <span className="relative inline-flex size-2 rounded-full bg-rl-fg" />
                </span>
                Forms AI is now built in
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>

              <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-rl-fg sm:text-7xl lg:text-[5.5rem]">
                Build forms. Collect responses. <span className="rl-text-gradient">Run your ops.</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-rl-muted-fg sm:text-xl">
                Forms brings visual form building, brand control, AI-assisted drafting and response analytics into one
                calm workspace.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/signup" className={`${BTN_PRIMARY} group h-12 rounded-full px-7 text-base shadow-xl shadow-black/15`}>
                  Start 14-day free trial
                  <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a href="#product" className={`${BTN_OUTLINE} h-12 rounded-full bg-rl-bg/70 px-7 text-base backdrop-blur`}>
                  See how it works
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-rl-muted-fg">
                {["Free plan with 5 forms", "No credit card needed", "Set up in about two minutes"].map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-rl-fg" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1} className={`${CONTAINER} relative pb-24 sm:pb-32`}>
              <div id="product" className="scroll-mt-24">
                <HeroFormsMockup />
              </div>
            </Reveal>
          </section>

          {/* -------------------------------------------------------- */}
          {/* Features                                                  */}
          {/* -------------------------------------------------------- */}
          <section id="features" className={`scroll-mt-20 bg-rl-muted/50 ${SECTION}`}>
            <div className={CONTAINER}>
              <SectionHeading
                eyebrow="What's inside"
                title="One workspace for every form"
                description="Building, branding, sharing and analytics live together, so your team learns one tool and runs everything from it."
              />

              <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-rl-border bg-rl-border sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map(({ title, description, Icon }, index) => (
                  <li key={title} className="bg-rl-bg">
                    <Reveal
                      delay={(index % 3) * 0.06}
                      className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-rl-muted/60 sm:p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`${ICON_BOX} transition-colors duration-300 group-hover:bg-rl-fg group-hover:text-rl-bg`}>
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-sm tabular-nums text-rl-muted-fg">{pad(index + 1)}</span>
                      </div>
                      <h3 className="mt-8 text-lg font-semibold tracking-[-0.01em] text-rl-fg">{title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-rl-muted-fg">{description}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* AI (black section)                                        */}
          {/* -------------------------------------------------------- */}
          <section id="ai" className={`relative scroll-mt-20 overflow-hidden bg-black text-white ${SECTION}`}>
            <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
            <div aria-hidden="true" className="rl-bg-grid-dark pointer-events-none absolute inset-0 opacity-50" />
            <div className={`${CONTAINER} relative grid items-center gap-14 lg:grid-cols-2`}>
              <div>
                <SectionHeading
                  dark
                  align="left"
                  eyebrow="Forms AI"
                  title="Describe a form. Get a draft."
                  description="Tell AI what you need to collect and get a complete form you can publish after a quick review."
                />
                <ol className="mt-12 divide-y divide-white/10 border-y border-white/10">
                  {AI_POINTS.map((point, index) => (
                    <li key={point.title}>
                      <Reveal delay={index * 0.06} className="flex gap-5 py-5">
                        <span className="pt-0.5 font-mono text-sm tabular-nums text-zinc-500">{pad(index + 1)}</span>
                        <div>
                          <h3 className="font-semibold tracking-[-0.01em] text-white">{point.title}</h3>
                          <p className="mt-1 text-[0.95rem] leading-relaxed text-zinc-400">{point.description}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
              <Reveal delay={0.1}>
                <AiPromptMockup />
              </Reveal>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* How it works                                              */}
          {/* -------------------------------------------------------- */}
          <section id="how-it-works" className={`scroll-mt-20 ${SECTION}`}>
            <div className={CONTAINER}>
              <SectionHeading
                eyebrow="How it works"
                title="From first draft to first response"
                description="No consultants and no long setup. Most teams publish their first form on the same day."
              />
              <div className="relative mt-16">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-6 w-px bg-rl-border md:top-6 md:bottom-auto md:left-[12.5%] md:h-px md:w-[75%]"
                />
                <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                  {HOW_IT_WORKS.map(({ title, description, Icon }, index) => (
                    <li key={title}>
                      <Reveal delay={index * 0.08} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                        <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-rl-bg bg-rl-primary font-mono text-sm font-semibold text-rl-primary-fg shadow-md">
                          {pad(index + 1)}
                        </span>
                        <div className="space-y-2 md:mt-6">
                          <div className="flex items-center gap-2 md:justify-center">
                            <Icon className="size-4 text-rl-fg" aria-hidden="true" />
                            <h3 className="text-lg font-semibold text-rl-fg">{title}</h3>
                          </div>
                          <p className="text-sm leading-relaxed text-rl-muted-fg">{description}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* Responses                                                 */}
          {/* -------------------------------------------------------- */}
          <section id="responses" className={`scroll-mt-20 border-t border-rl-border ${SECTION}`}>
            <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-2`}>
              <Reveal className="order-2 lg:order-1">
                <ResponsesMockup />
              </Reveal>
              <div className="order-1 lg:order-2">
                <SectionHeading
                  align="left"
                  eyebrow="Response ops"
                  title="Every answer, in one place"
                  description="Responses land in a single list with status, source and time. Analytics show what is working, so you can improve the next form."
                />
                <ul className="mt-10 space-y-4">
                  {[
                    "Live response list with status and source for each submission",
                    "Views, conversion and completion analytics for every form",
                    "CSV export and approval status tracking on Pro",
                  ].map((item, index) => (
                    <li key={item}>
                      <Reveal delay={index * 0.06} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rl-primary text-rl-primary-fg">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="text-base text-rl-fg">{item}</span>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* Pricing                                                   */}
          {/* -------------------------------------------------------- */}
          <section id="pricing" className={`scroll-mt-20 bg-rl-muted/50 ${SECTION}`}>
            <div className={CONTAINER}>
              <SectionHeading
                eyebrow="Pricing"
                title="Simple plans for every team"
                description={PRICING_COPY.sectionSubtitle}
              />
              <Reveal className="mt-6 flex justify-center">
                <p className="max-w-xl text-center text-sm text-rl-muted-fg">{PRICING_COPY.trialNote}</p>
              </Reveal>

              <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
                {/* Free plan */}
                <Reveal className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-rl-border bg-rl-card p-8 text-rl-fg shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-[-0.01em]">Free</h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rl-muted px-2.5 py-1 text-[0.8125rem] font-medium text-rl-muted-fg">
                        <span className="size-1.5 rounded-full bg-rl-fg/40" />
                        For micro teams
                      </span>
                    </div>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-rl-muted-fg">{PRICING_COPY.freeDescription}</p>
                    <div className="mt-8 flex items-end gap-2">
                      <span className="text-5xl font-bold tracking-[-0.03em] tabular-nums">{freePrice}</span>
                      <span className="pb-1.5 text-sm text-rl-muted-fg">/ workspace</span>
                    </div>
                    <p className="mt-1 h-5 text-xs text-rl-muted-fg">No credit card needed to start</p>
                    <Link href="/signup" className={`${BTN_OUTLINE} mt-8 h-12 rounded-full px-7 text-base`}>
                      Start for free
                      <ArrowRight aria-hidden="true" />
                    </Link>
                    <ul className="mt-8 space-y-3 border-t border-rl-border pt-8">
                      {FREE_PLAN_INCLUDED.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="mt-0.5 size-4 shrink-0 text-rl-fg" aria-hidden="true" />
                          <span className="text-sm text-rl-fg">
                            <span className="sr-only">Included: </span>
                            {feature}
                          </span>
                        </li>
                      ))}
                      {FREE_PLAN_EXCLUDED.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <X className="mt-0.5 size-4 shrink-0 text-rl-silver" aria-hidden="true" />
                          <span className="text-sm text-rl-muted-fg line-through">
                            <span className="sr-only">Not included: </span>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                {/* Pro plan (featured, black) */}
                <Reveal delay={0.08} className="h-full">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-black p-8 text-white shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 sm:p-10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]"
                    />
                    <div className="relative flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-[-0.01em]">Pro</h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.8125rem] font-medium text-zinc-300">
                        <span className="size-1.5 rounded-full bg-zinc-300" />
                        For growing teams
                      </span>
                    </div>
                    <p className="relative mt-3 text-[0.95rem] leading-relaxed text-zinc-400">{PRICING_COPY.proDescription}</p>
                    <div className="relative mt-8 flex items-end gap-2">
                      <span className="text-5xl font-bold tracking-[-0.03em] tabular-nums">{proPrice}</span>
                      <span className="pb-1.5 text-sm text-zinc-400">/ workspace</span>
                    </div>
                    <p className="relative mt-1 h-5 text-xs text-zinc-500">Try every Pro feature for 14 days</p>
                    <Link
                      href="/signup"
                      className={`${BTN_BASE} group relative mt-8 h-12 rounded-full bg-white px-7 text-base text-zinc-950 hover:bg-zinc-200`}
                    >
                      Start 14-day free trial
                      <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <ul className="relative mt-8 space-y-3 border-t border-white/10 pt-8">
                      {PRO_PLAN_FEATURES.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="mt-0.5 size-4 shrink-0 text-white" aria-hidden="true" />
                          <span className="text-sm text-zinc-200">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* Compare                                                   */}
          {/* -------------------------------------------------------- */}
          <section id="compare" className={`scroll-mt-20 ${SECTION}`}>
            <div className={CONTAINER}>
              <SectionHeading
                eyebrow="Compare"
                title="Why teams switch to Forms"
                description="Built for organizations that want real data collection, professional branding and zero setup friction."
              />

              <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-rl-border bg-rl-border lg:grid-cols-3">
                {COMPARISONS.map((item, index) => (
                  <li key={item.title} className="bg-rl-bg">
                    <Reveal delay={index * 0.06} className="flex h-full flex-col p-7 sm:p-8">
                      <span className="font-mono text-sm tabular-nums text-rl-muted-fg">{pad(index + 1)}</span>
                      <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-rl-fg">{item.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-rl-muted-fg">{item.summary}</p>
                      <dl className="mt-auto space-y-5 border-t border-rl-border pt-8 text-sm leading-relaxed">
                        <div>
                          <dt className="text-xs font-medium uppercase tracking-widest text-rl-muted-fg">Them</dt>
                          <dd className="mt-1.5 text-rl-muted-fg">{item.them}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium uppercase tracking-widest text-rl-fg">Forms</dt>
                          <dd className="mt-1.5 text-rl-fg">{item.us}</dd>
                        </div>
                      </dl>
                    </Reveal>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Reveal className="h-full">
                  <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-black p-8 text-white shadow-xl shadow-black/15">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]" />
                    <p className="relative text-sm font-medium uppercase tracking-widest text-zinc-400">The Forms way</p>
                    <p className="relative mt-4 text-lg leading-relaxed text-zinc-200">
                      One workspace for building, branding, sharing and analyzing forms. Publish with your logo and colors, and see every
                      answer in one place, with AI to draft the first version.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.08} className="h-full">
                  <div className="h-full rounded-3xl border border-rl-border bg-rl-muted/50 p-8">
                    <p className="text-sm font-medium uppercase tracking-widest text-rl-muted-fg">The usual way</p>
                    <p className="mt-4 text-lg leading-relaxed text-rl-muted-fg">
                      Separate tools for forms, design and analytics, response caps on lower tiers, and upgrade fees just to remove
                      branding or export data.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* FAQ                                                       */}
          {/* -------------------------------------------------------- */}
          <section id="faq" className={`scroll-mt-20 border-t border-rl-border ${SECTION}`}>
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <SectionHeading eyebrow="FAQ" title="Questions we often hear" />
              <Reveal className="mt-12 divide-y divide-rl-border rounded-2xl border border-rl-border bg-rl-card px-6 shadow-sm">
                {LANDING_FAQS.map((faq, index) => {
                  const open = openFaq === index;
                  return (
                    <div key={faq.question}>
                      <h3>
                        <button
                          type="button"
                          id={`faq-trigger-${index}`}
                          aria-expanded={open}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpenFaq(open ? null : index)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-rl-fg transition-colors hover:text-rl-muted-fg ${FOCUS}`}
                        >
                          {faq.question}
                          <ChevronDown
                            className={`size-4 shrink-0 text-rl-muted-fg transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-5 text-[0.95rem] leading-relaxed text-rl-muted-fg">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </Reveal>
            </div>
          </section>

          {/* -------------------------------------------------------- */}
          {/* CTA banner                                                */}
          {/* -------------------------------------------------------- */}
          <section className="px-4 py-20 sm:px-6 sm:py-28">
            <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-black px-6 py-16 text-center text-white ring-1 ring-white/10 sm:px-12 sm:py-24">
              <div aria-hidden="true" className="rl-bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
                <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-6xl">Start building your first form today</h2>
                <p className="max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                  Create your free workspace in under two minutes. No credit card needed. Every Pro feature is yours for 14 days.
                </p>
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <Link href="/signup" className={`${BTN_BASE} group h-12 rounded-full bg-white px-7 text-base text-zinc-950 hover:bg-zinc-200`}>
                    Start 14-day free trial
                    <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={PARENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BTN_BASE} h-12 rounded-full border border-white/15 px-7 text-base text-white hover:bg-white/10`}
                  >
                    Visit Rasim Labs
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        {/* ---------------------------------------------------------- */}
        {/* Footer                                                      */}
        {/* ---------------------------------------------------------- */}
        <footer className="border-t border-rl-border bg-rl-bg">
          <div className={`${CONTAINER} grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4`}>
            <div className="space-y-4">
              <LogoMark size="sm" productName="Forms" />
              <p className="max-w-xs text-sm leading-relaxed text-rl-muted-fg">
                Forms is a forms and response platform for MSME teams. An initiative by Rasim Labs.
              </p>
              <ul className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex rounded-full border border-rl-border px-3 py-1 text-[0.8125rem] font-medium text-rl-muted-fg transition-colors hover:bg-rl-muted hover:text-rl-fg ${FOCUS}`}
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Product">
              <h2 className="text-sm font-semibold text-rl-fg">Product</h2>
              <ul className="mt-4 space-y-3">
                <li><a href="#features" className={LINK}>Features</a></li>
                <li><a href="#ai" className={LINK}>Forms AI</a></li>
                <li><a href="#responses" className={LINK}>Response analytics</a></li>
                <li><a href="#pricing" className={LINK}>Pricing</a></li>
                <li><a href="#compare" className={LINK}>Compare</a></li>
              </ul>
            </nav>

            <nav aria-label="Account">
              <h2 className="text-sm font-semibold text-rl-fg">Account</h2>
              <ul className="mt-4 space-y-3">
                <li><Link href="/login" className={LINK}>Sign in</Link></li>
                <li><Link href="/signup" className={LINK}>Create account</Link></li>
                <li><Link href="/support" className={LINK}>Support desk</Link></li>
                <li><Link href="/contact" className={LINK}>Contact us</Link></li>
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold text-rl-fg">Contact</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="mailto:hello@anshapps.com" className={`${LINK} inline-flex items-center gap-2`}>
                    <Mail className="size-4" aria-hidden="true" />
                    hello@anshapps.com
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT_PHONE}`} className={`${LINK} inline-flex items-center gap-2 font-mono`}>
                    <Phone className="size-4" aria-hidden="true" />
                    {CONTACT_PHONE}
                  </a>
                </li>
                <li className="text-sm text-rl-muted-fg">Proudly Indian</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-rl-border">
            <div className={`${CONTAINER} flex flex-col gap-2 py-6 text-sm text-rl-muted-fg sm:flex-row sm:items-center sm:justify-between`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <p>&copy; {new Date().getFullYear()} Forms, an initiative by Rasim Labs. All rights reserved.</p>
                <RasimLabsCredit className="px-0 py-0 hover:bg-transparent" />
              </div>
              <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
                <Link href="/privacy" className={LINK}>Privacy Policy</Link>
                <Link href="/terms" className={LINK}>Terms of Service</Link>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
