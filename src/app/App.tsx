import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, Leaf, Brain, BarChart3, Globe, TreePine, Wind, Droplets, Sun, ChevronDown, Menu, X, Zap, Shield, TrendingUp } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Brain,
    title: "AI Climate Modeling",
    desc: "Real-time neural network analysis of atmospheric data across 12,000+ global monitoring stations to forecast regional climate shifts with 94.3% accuracy.",
    tag: "Predictive",
    stat: "94.3% accuracy",
  },
  {
    icon: Globe,
    title: "Ecosystem Health Monitor",
    desc: "Satellite-driven biodiversity index tracking for forests, wetlands, and coastal zones. Detects stress signals 6–8 weeks before visible degradation.",
    tag: "Detection",
    stat: "6–8 wk early warning",
  },
  {
    icon: BarChart3,
    title: "Carbon Intelligence",
    desc: "Enterprise carbon footprint analysis with AI-optimized reduction pathways. Benchmarks against 3,200+ industry peers and regulatory frameworks.",
    tag: "Analytics",
    stat: "3,200+ benchmarks",
  },
  {
    icon: Wind,
    title: "Renewable Grid Optimizer",
    desc: "Dynamic load balancing and storage allocation for solar and wind assets. Reduces curtailment by an average of 31% on connected microgrids.",
    tag: "Optimization",
    stat: "31% less curtailment",
  },
  {
    icon: Droplets,
    title: "Water Stress Forecasting",
    desc: "Watershed-level hydrological models trained on 40 years of precipitation, groundwater, and consumption data. Covers 87 critical river basins.",
    tag: "Forecasting",
    stat: "87 river basins",
  },
  {
    icon: TreePine,
    title: "Reforestation Intelligence",
    desc: "Site selection and species matching for reforestation projects. AI models survival probability under projected 2050 and 2075 climate scenarios.",
    tag: "Planning",
    stat: "2.1M ha analyzed",
  },
];

const STATS = [
  { value: "2.4B", label: "Tons CO₂ tracked", sub: "across 190 countries" },
  { value: "98k", label: "Climate sensors", sub: "in our global network" },
  { value: "6.7M", label: "Hectares monitored", sub: "forest & wetland cover" },
  { value: "340+", label: "Partner organizations", sub: "NGOs, govts, enterprises" },
];

const TICKER_ITEMS = [
  "Arctic sea ice 13% below 30-yr average",
  "Amazon deforestation down 18% YoY",
  "Solar capacity up 41% globally in 2024",
  "Pacific coral bleaching alert: Level 2",
  "EU carbon price: €67.40/t",
  "Methane concentration: 1,923 ppb",
];

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const handler = () => setY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return y;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setOffset(center * 0.18);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return { ref, offset };
}

function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}) {
  const { ref, inView } = useInView();
  const translate = {
    up: "translateY(40px)",
    down: "translateY(-40px)",
    left: "translateX(40px)",
    right: "translateX(-40px)",
    none: "none",
  }[direction];

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Ticker() {
  const [offset, setOffset] = useState(0);
  const text = TICKER_ITEMS.join("   ·   ") + "   ·   " + TICKER_ITEMS.join("   ·   ");
  useEffect(() => {
    let raf: number;
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      setOffset((o) => (o - dt * 0.04) % (text.length * 7.8));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text.length]);

  return (
    <div className="overflow-hidden whitespace-nowrap border-b border-border bg-muted py-2 text-xs font-mono tracking-wider text-muted-foreground">
      <span style={{ display: "inline-block", transform: `translateX(${offset}px)` }}>
        {text}
      </span>
    </div>
  );
}

function Nav({ scrollY }: { scrollY: number }) {
  const [open, setOpen] = useState(false);
  const solid = scrollY > 60;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: solid ? "rgba(7,26,12,0.95)" : "transparent",
        backdropFilter: solid ? "blur(12px)" : "none",
        borderBottom: solid ? "1px solid rgba(163,245,66,0.1)" : "none",
        transform: scrollY > 20 ? "translateY(0)" : "translateY(0)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary transition-transform duration-300 group-hover:scale-110">
            <Leaf className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-foreground" style={{ fontFamily: "'Fraunces', serif" }}>
            Green<span className="text-primary">Future</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="rounded border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:text-primary">
            Log in
          </a>
          <a href="#contact" className="rounded bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:scale-105">
            Get started
          </a>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card px-6 py-4">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-muted-foreground hover:text-primary">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="mt-4 block w-full rounded bg-primary py-2 text-center text-sm font-medium text-primary-foreground">
            Get started
          </a>
        </div>
      )}
    </header>
  );
}

function Hero({ scrollY }: { scrollY: number }) {
  const heroOpacity = Math.max(0, 1 - scrollY / 500);
  const heroY = scrollY * 0.4;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(163,245,66,0.15) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 20%, rgba(34,197,94,0.08) 0%, transparent 60%), #071a0c",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(163,245,66,1) 1px, transparent 1px), linear-gradient(90deg, rgba(163,245,66,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      <div
        className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "#a3f542", transform: `translateY(${scrollY * -0.2}px)` }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-1/5 h-96 w-96 rounded-full opacity-6 blur-3xl"
        style={{ background: "#22c55e", transform: `translateY(${scrollY * -0.15}px)` }}
      />

      <div
        className="relative mx-auto max-w-7xl px-6 pt-32 pb-20"
        style={{ transform: `translateY(${heroY}px)`, opacity: heroOpacity }}
      >
        <div className="max-w-4xl">
          <FadeIn delay={0} direction="up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                AI-Powered · Real-Time · Global
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={150} direction="up">
            <h1
              className="mb-6 text-6xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              The planet
              <br />
              <em className="text-primary not-italic">deserves</em>
              <br />
              better data.
            </h1>
          </FadeIn>

          <FadeIn delay={300} direction="up">
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              GreenFuture fuses satellite imagery, IoT sensor networks, and frontier AI to give
              scientists, policymakers, and enterprises the environmental intelligence they need —
              before it&apos;s too late.
            </p>
          </FadeIn>

          <FadeIn delay={450} direction="up">
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:opacity-90 hover:scale-105"
              >
                Explore platform
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded border border-border px-7 py-3.5 text-base font-medium text-muted-foreground transition-all hover:border-primary hover:text-primary"
              >
                Our mission
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={600} direction="up">
          <div className="mt-20 grid grid-cols-2 gap-px rounded-xl border border-border overflow-hidden md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="bg-card px-6 py-5 transition-all duration-300 hover:bg-secondary"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="text-3xl font-bold text-primary md:text-4xl" style={{ fontFamily: "'Fraunces', serif" }}>
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">{s.label}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary">
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

function About() {
  const { ref: imgRef, offset: imgOffset } = useParallax();

  return (
    <section id="about" className="bg-background py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn direction="none">
          <div className="mb-16 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">About GreenFuture</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="right">
            <div className="relative" ref={imgRef}>
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "4/5" }}>
                <img
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1000&fit=crop&auto=format"
                  alt="Dense temperate rainforest with shafts of light through canopy"
                  className="h-full w-full object-cover"
                  style={{ transform: `translateY(${imgOffset}px) scale(1.15)`, transition: "transform 0.1s linear" }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(7,26,12,0.7) 0%, transparent 50%)" }}
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      <span className="font-mono text-xs text-primary uppercase tracking-widest">Live feed</span>
                    </div>
                    <div className="font-mono text-xs text-muted-foreground space-y-1">
                      <div>Borneo canopy health: <span className="text-primary">67.2 CHI</span></div>
                      <div>Deforestation rate: <span className="text-red-400">↑ 2.1%</span> this month</div>
                      <div>Carbon sequestration: <span className="text-primary">4.3t/ha/yr</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 top-16 hidden rounded-xl border border-border bg-card p-5 shadow-2xl lg:block" style={{ width: "200px" }}>
                <Sun className="mb-3 h-6 w-6 text-primary" />
                <div className="font-mono text-2xl font-bold text-foreground">+41%</div>
                <div className="text-xs text-muted-foreground">Global solar capacity added in 2024</div>
              </div>
            </div>
          </FadeIn>

          <div className="flex flex-col justify-center">
            <FadeIn delay={100} direction="left">
              <h2 className="mb-6 text-5xl font-bold leading-tight text-foreground lg:text-6xl" style={{ fontFamily: "'Fraunces', serif" }}>
                Intelligence
                <br />
                <em className="text-primary not-italic">at the</em>
                <br />
                speed of crisis.
              </h2>
            </FadeIn>

            <FadeIn delay={200} direction="left">
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Founded in 2021 by a team of climate scientists, ML engineers, and policy analysts,
                GreenFuture was built on a single conviction: the environmental crisis is fundamentally
                an information crisis.
              </p>
              <p className="mb-10 text-base leading-relaxed text-muted-foreground">
                We built the infrastructure to fix that. Our platform integrates 98,000+ terrestrial
                and ocean sensors, 14 satellite data streams, and models trained on 40 years of
                climate records — delivering actionable intelligence in hours, not quarters.
              </p>
            </FadeIn>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shield, title: "Peer-reviewed models", desc: "Published in Nature Climate Change & Science", delay: 0 },
                { icon: TrendingUp, title: "Outcome-linked", desc: "Tracked against real-world measurables", delay: 80 },
                { icon: Globe, title: "Open data layer", desc: "Core datasets free for researchers", delay: 160 },
                { icon: Zap, title: "Sub-hour latency", desc: "From sensor to insight in <45 minutes", delay: 240 },
              ].map((item) => (
                <FadeIn key={item.title} delay={300 + item.delay} direction="up">
                  <div className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg">
                    <item.icon className="mb-2 h-5 w-5 text-primary" />
                    <div className="mb-1 text-sm font-semibold text-foreground">{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-28 overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(163,245,66,0.06) 0%, transparent 60%), #071a0c",
      }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn direction="none">
          <div className="mb-16 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Our services</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </FadeIn>

        <div className="mb-12 max-w-3xl">
          <FadeIn delay={100} direction="up">
            <h2 className="mb-4 text-5xl font-bold leading-tight text-foreground lg:text-6xl" style={{ fontFamily: "'Fraunces', serif" }}>
              Six ways AI is
              <br />
              <em className="text-primary not-italic">rewiring</em> how we
              <br />
              protect Earth.
            </h2>
          </FadeIn>
          <FadeIn delay={200} direction="up">
            <p className="text-lg text-muted-foreground">
              Each service is a standalone module or part of an integrated workflow —
              deployed via API, dashboard, or embedded analytics.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 80} direction="up">
              <div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 cursor-default h-full"
                style={{
                  borderColor: active === i ? "rgba(163,245,66,0.4)" : undefined,
                  background: active === i ? "#0d2614" : undefined,
                  transform: active === i ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: active === i ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
                }}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
                    style={{ background: active === i ? "#a3f542" : "rgba(163,245,66,0.1)" }}
                  >
                    <s.icon className="h-5 w-5 transition-colors duration-300" style={{ color: active === i ? "#071a0c" : "#a3f542" }} />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-0.5">{s.tag}</span>
                </div>

                <h3 className="mb-3 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-xs text-primary">{s.stat}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200} direction="up">
          <div className="mt-12 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-8 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:text-primary hover:scale-105"
            >
              See full platform documentation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function AnimatedBar({ value }: { value: number }) {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
      <div
        className="h-full rounded-full bg-primary"
        style={{
          width: inView ? `${Math.min(value, 100)}%` : "0%",
          transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1) 200ms",
        }}
      />
    </div>
  );
}

function Impact() {
  return (
    <section id="impact" className="bg-card py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn direction="none">
          <div className="mb-16 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Measured impact</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <FadeIn direction="right">
            <h2 className="mb-6 text-5xl font-bold leading-tight text-foreground" style={{ fontFamily: "'Fraunces', serif" }}>
              Numbers that
              <br />
              <em className="text-primary not-italic">matter</em>, not
              <br />
              metrics that flatter.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              Every claim on this page is independently verified by our scientific advisory board
              and published in our annual transparency report. We measure what matters.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline group">
              Download 2024 impact report
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </FadeIn>

          <div className="space-y-4">
            {[
              { label: "Early wildfire detection rate", value: 89, unit: "%" },
              { label: "Species habitat models deployed", value: 74, unit: "k" },
              { label: "Enterprise emissions reduced (avg)", value: 23, unit: "%" },
              { label: "Policy decisions informed by our data", value: 100, unit: "180+" },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 100} direction="left">
                <div className="rounded-xl border border-border bg-background p-5 transition-all duration-300 hover:border-primary/30">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className="font-mono text-2xl font-bold text-primary" style={{ fontFamily: "'Fraunces', serif" }}>
                      {item.unit.length > 2 ? item.unit : `${item.value}${item.unit}`}
                    </span>
                  </div>
                  <AnimatedBar value={item.value} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-background py-28 overflow-hidden">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <FadeIn direction="up">
          <div className="mb-6 inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary transition-transform hover:scale-110">
            <Leaf className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="mb-4 text-5xl font-bold leading-tight text-foreground" style={{ fontFamily: "'Fraunces', serif" }}>
            Join the
            <em className="text-primary not-italic"> coalition</em>.
          </h2>
          <p className="mb-10 text-lg text-muted-foreground">
            Whether you&apos;re a researcher, enterprise sustainability team, or government agency —
            GreenFuture has a tier for you. Start free, scale on impact.
          </p>
        </FadeIn>

        <FadeIn delay={200} direction="up">
          {!submitted ? (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="your@organization.org"
                className="flex-1 rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 hover:scale-105"
              >
                Request access
              </button>
            </form>
          ) : (
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-2 text-primary font-semibold">Thank you — we&apos;ll be in touch within 24 hours.</div>
              <div className="text-sm text-muted-foreground">Check your inbox for a confirmation from team@greenfuture.earth</div>
            </div>
          )}
          <p className="mt-4 text-xs text-muted-foreground">No credit card. No lock-in. Cancel any time. SOC 2 Type II certified.</p>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          <FadeIn direction="up">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-primary">
                  <Leaf className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground" style={{ fontFamily: "'Fraunces', serif" }}>
                  Green<span className="text-primary">Future</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                AI-powered environmental intelligence for a world that can&apos;t afford to wait.
              </p>
            </div>
          </FadeIn>

          {[
            { heading: "Platform", links: ["AI Climate Modeling", "Ecosystem Monitor", "Carbon Intelligence", "Grid Optimizer"] },
            { heading: "Company", links: ["About", "Team", "Careers", "Press"] },
            { heading: "Resources", links: ["Documentation", "API Reference", "Open Data", "Impact Report"] },
          ].map((col, i) => (
            <FadeIn key={col.heading} delay={(i + 1) * 80} direction="up">
              <div>
                <div className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">{col.heading}</div>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <span className="font-mono text-xs text-muted-foreground">© 2025 GreenFuture PBC — Public Benefit Corporation</span>
          <span className="font-mono text-xs text-muted-foreground">Monitoring 12,000+ stations · Updated every 43 minutes</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const scrollY = useScrollY();

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Ticker />
      <Nav scrollY={scrollY} />
      <Hero scrollY={scrollY} />
      <About />
      <Services />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
}
