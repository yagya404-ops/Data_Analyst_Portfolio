import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Award, BarChart3, Briefcase, Database, FileSpreadsheet, FileText, GraduationCap, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Coverflow } from "@/components/Coverflow";
import portrait from "@/assets/vishal-portrait.png.asset.json";
import { certifications, education, experience, profile, projects, skillBars, skills, stats, type ProjectKind } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishal Kumar — Data Analyst & AI Trainer" },
      { name: "description", content: "Portfolio of Vishal Kumar: Power BI, Excel, SQL dashboards, MIS reporting, experience and certifications." },
      { property: "og:title", content: "Vishal Kumar — Data Analyst & AI Trainer" },
      { property: "og:description", content: "Power BI, Excel and SQL dashboards, MIS reporting and 10+ certifications." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["certifications", "Certifications"], ["education", "Education"], ["contact", "Contact"]] as const;

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-sm text-primary">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
    </Reveal>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) { setV(0); return; }
    const c = animate(0, to, { duration: 1.6, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function HeroChart() {
  const bars = [40, 65, 50, 80, 60, 95, 75, 100];
  return (
    <TiltCard className="relative rounded-3xl border border-border bg-card/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>placement_rate.pbix</span>
        <span className="flex items-center gap-1 text-primary"><span className="size-2 animate-pulse rounded-full bg-primary" />LIVE</span>
      </div>
      <div className="mt-6 flex h-48 items-end gap-3">
        {bars.map((h, i) => (
          <motion.div key={i} className="flex-1 rounded-t-lg bg-gradient-brand" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.6 + i * 0.1, duration: 0.8, ease: "easeOut" }} />
        ))}
      </div>
      <svg viewBox="0 0 300 60" className="mt-4 h-14 w-full">
        <motion.path d="M0 50 C40 45 60 20 100 30 S160 55 200 25 S260 5 300 10" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 2 }} />
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {[["KPIs", "24"], ["Reports", "120+"], ["Accuracy", "99%"]].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-muted p-3"><p className="font-display text-xl font-bold">{v}</p><p className="text-xs text-muted-foreground">{k}</p></div>
        ))}
      </div>
    </TiltCard>
  );
}

const kindIcon: Record<ProjectKind, typeof BarChart3> = { Excel: FileSpreadsheet, "Power BI": BarChart3, SQL: Database, Report: FileText };
const filters = ["All", "Power BI", "Excel", "SQL", "Report"] as const;

function Projects() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => f === "All" || p.kind === f);
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
      <Heading kicker="// 02 — work" title="Projects & Dashboards" />
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${f === x ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {f === x && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{x}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, idx) => {
          const Icon = kindIcon[p.kind];
          return (
            <motion.div layout key={p.title} initial={{ opacity: 0, y: 80, rotateX: 25 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: (idx % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 900 }}>
              <TiltCard className="group h-full rounded-3xl border border-border bg-card shadow-soft p-6 transition-colors hover:border-primary/60">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground"><Icon className="size-6" /></span>
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{p.kind}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-md bg-muted px-2 py-1 text-xs">{t}</span>)}</div>
                <p className="mt-6 font-mono text-sm text-primary">▲ {p.metric}</p>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

function Index() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const mx = useMotionValue(-500), my = useMotionValue(-500);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 }), sy = useSpring(my, { stiffness: 80, damping: 20 });
  const words = profile.name.split(" ");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const nameX = useTransform(heroP, [0, 1], ["0%", "-40%"]);
  const textY = useTransform(heroP, [0, 1], [0, 160]);
  const photoY = useTransform(heroP, [0, 1], [0, -80]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground" onMouseMove={(e) => { mx.set(e.clientX - 250); my.set(e.clientY - 250); }}>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-brand" />
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-0 size-[500px] rounded-full bg-sky/40 blur-3xl" />

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl bg-navy px-4 py-3 text-navy-foreground shadow-soft">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">VK</span>
            <span className="hidden sm:inline">Vishal Kumar</span>
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="rounded-lg px-3 py-1.5 text-sm text-navy-foreground/75 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground">{label}</a>)}
          </div>
          <a href="#contact" className="rounded-xl bg-sky px-4 py-2 text-sm font-semibold text-navy transition-transform hover:scale-105">Hire me</a>
        </nav>
      </header>

      <main className="relative z-10">
        <section id="top" ref={heroRef} className="relative overflow-hidden bg-gradient-sky">
          <motion.div aria-hidden style={{ x: nameX }} className="pointer-events-none absolute bottom-10 left-0 whitespace-nowrap font-display text-[18vw] font-bold leading-none text-card/60">
            DATA · INSIGHTS · DATA · INSIGHTS
          </motion.div>
          <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pt-32 pb-20 lg:grid-cols-[1.15fr_1fr]">
            <motion.div style={{ y: textY }}>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 font-mono text-xs text-primary shadow-soft">
                <span className="size-2 animate-pulse rounded-full bg-secondary" /> Open to opportunities
              </motion.p>
              <h1 className="mt-6 font-display text-6xl font-bold leading-[0.95] tracking-tighter text-navy md:text-8xl">
                {words.map((w, i) => (
                  <span key={w} className="block overflow-hidden pb-2">
                    <motion.span className={`block ${i === 1 ? "text-gradient" : ""}`} initial={{ y: "110%", rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: 0.1 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 font-display text-2xl text-navy">{profile.role} <span className="text-primary">& AI Trainer</span></motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-4 max-w-xl text-muted-foreground">{profile.summary}</motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-navy-foreground shadow-soft transition-transform hover:scale-105">View my work <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 font-semibold text-navy shadow-soft transition-colors hover:bg-muted"><Linkedin className="size-4" /> LinkedIn</a>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute -inset-6 animate-spin-slow rounded-full border-2 border-dashed border-primary/40" />
              <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1, type: "spring", bounce: 0.35 }} className="relative aspect-[4/5] overflow-hidden animate-blob bg-linear-to-b from-sky-deep to-primary/70 shadow-soft">
                <motion.img src={portrait.url} alt="Vishal Kumar" fetchPriority="high" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply" />
              </motion.div>
              {[
                { t: "Power BI", s: "Dashboards", c: "-left-8 top-12", d: 1 },
                { t: "3+ yrs", s: "Experience", c: "-right-6 top-1/2", d: 1.2 },
                { t: "10+", s: "Certificates", c: "-left-4 bottom-8", d: 1.4 },
              ].map((b) => (
                <motion.div key={b.t} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }} transition={{ opacity: { delay: b.d }, scale: { delay: b.d, type: "spring" }, y: { delay: b.d, duration: 3.5, repeat: Infinity, ease: "easeInOut" } }} className={`absolute ${b.c} rounded-2xl bg-card px-4 py-3 shadow-soft`}>
                  <p className="font-display text-lg font-bold text-primary">{b.t}</p>
                  <p className="text-xs text-muted-foreground">{b.s}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto -mt-10 max-w-5xl px-6 relative z-10"><HeroChart /></section>

        <div className="mt-20 -rotate-1 overflow-hidden bg-navy py-5">
          <div className="flex w-max animate-marquee gap-8">
            {[...skills, ...skills].map((s, i) => <span key={i} className="flex items-center gap-8 font-display text-2xl font-bold text-navy-foreground">{s}<span className="text-accent">✦</span></span>)}
          </div>
        </div>

        <section id="about" className="mx-auto max-w-7xl px-6 py-28">
          <Heading kicker="// 01 — about" title="Data with purpose." />
          <div className="grid gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="rounded-3xl border border-border bg-card shadow-soft p-6">
                  <p className="font-display text-5xl font-bold text-gradient"><Counter to={s.value} suffix={s.suffix} /></p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skillBars.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.05}>
                <div className="flex justify-between text-sm"><span>{s.name}</span><span className="font-mono text-primary">{s.level}%</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div className="h-full rounded-full bg-gradient-brand" initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: false, margin: "-60px" }} transition={{ duration: 1.6, ease: "easeOut" }} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Projects />

        <section id="experience" className="mx-auto max-w-5xl px-6 py-28">
          <Heading kicker="// 03 — journey" title="Experience" />
          <div className="relative border-l-2 border-border pl-8 md:pl-12">
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 0.1} className="relative mb-14 last:mb-0">
                <span className="absolute -left-[45px] top-1 grid size-8 place-items-center rounded-full bg-gradient-brand text-primary-foreground md:-left-[61px]"><Briefcase className="size-4" /></span>
                <p className="font-mono text-sm text-primary">{e.period}</p>
                <h3 className="mt-1 font-display text-3xl font-bold">{e.role}</h3>
                <p className="text-muted-foreground">{e.org}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p) => <li key={p} className="flex gap-3 text-foreground/85"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="certifications" className="overflow-hidden bg-gradient-sky py-28">
          <div className="mx-auto max-w-7xl px-6"><Heading kicker="// 04 — proof" title="Certifications" /></div>
          <Reveal>
            <Coverflow
              label="Certificates"
              items={certifications.filter((c) => c.image)}
              getKey={(c) => c.title}
              height="h-[300px] sm:h-[440px]"
              cardClass="w-[80vw] max-w-[560px]"
              render={(c, active) => (
                <div className={`overflow-hidden rounded-2xl bg-card p-2 transition-shadow ${active ? "shadow-soft ring-4 ring-primary/30" : ""}`}>
                  <div className="aspect-[1.414] overflow-hidden rounded-xl bg-muted">
                    <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="h-full w-full object-contain" />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-display font-bold text-navy">{c.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{c.issuer}</p>
                    </div>
                    {active && c.link && (
                      <a href={c.link} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground">Verify <ArrowUpRight className="size-3" /></a>
                    )}
                  </div>
                </div>
              )}
            />
          </Reveal>
          <div className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-3 px-6">
            {certifications.filter((c) => !c.image).map((c) => (
              <span key={c.title} className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm text-navy shadow-soft"><Award className="size-4 text-secondary" />{c.title} · <span className="text-muted-foreground">{c.issuer}</span></span>
            ))}
          </div>
        </section>

        <section id="education" className="overflow-hidden py-28">
          <div className="mx-auto max-w-7xl px-6"><Heading kicker="// 05 — learning" title="Education" /></div>
          <Coverflow
            label="Education"
            items={education}
            getKey={(e) => e.degree}
            interval={3000}
            height="h-[320px]"
            cardClass="w-[70vw] max-w-[340px]"
            render={(e, active) => (
              <div className={`h-full rounded-3xl p-7 transition-colors duration-500 ${active ? "bg-navy text-navy-foreground shadow-soft" : "border border-border bg-card text-navy"}`}>
                <GraduationCap className={`size-10 ${active ? "text-accent" : "text-primary"}`} />
                <p className="mt-6 font-mono text-sm text-accent">{e.year}</p>
                <h3 className="mt-1 font-display text-2xl font-bold">{e.degree}</h3>
                <p className="text-sm opacity-75">{e.school}</p>
                <p className="mt-5 font-display text-4xl font-bold text-gradient">{e.score}</p>
              </div>
            )}
          />
        </section>

        <section id="contact" className="px-6 py-28">
          <Reveal className="mx-auto max-w-5xl rounded-[2.5rem] bg-gradient-brand p-1">
            <div className="rounded-[2.3rem] bg-background p-10 text-center md:p-16">
              <p className="font-mono text-sm text-primary">// 06 — let's talk</p>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">Let's turn your data <span className="text-gradient">into decisions.</span></h2>
              <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
                {[
                  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/-/g, "")}` },
                  { icon: Linkedin, label: "LinkedIn profile", href: profile.linkedin },
                  { icon: MapPin, label: profile.location },
                ].map(({ icon: Icon, label, href }) => {
                  const body = <><Icon className="size-5 shrink-0 text-primary" /><span className="min-w-0 truncate">{label}</span></>;
                  const cls = "flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/60";
                  return href ? <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{body}</a> : <div key={label} className={cls}>{body}</div>;
                })}
              </div>
            </div>
          </Reveal>
          <p className="mt-12 text-center font-mono text-xs text-muted-foreground">© 2026 {profile.name} · Built with data & ✦</p>
        </section>
      </main>
    </div>
  );
}
