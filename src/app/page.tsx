import {
  ArrowRight,
  BriefcaseBusiness,
  Globe,
  Layers3,
  Sparkles,
  Star,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Navbar } from "@/components/Navbar";
import { Section } from "@/components/Section";
import { PROJECTS, PROFILE, SKILLS } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/Button";
import { ChatContact } from "@/components/ChatContact";

const heroStats = [
  { label: "Years building", value: "4+" },
  {
    label: "Domains",
    value: "Ecommerce, healthcare, education, astrology, SaaS",
  },
  { label: "Focus", value: "Premium UX + scalable systems" },
];

const processSteps = [
  {
    title: "Concept to interface",
    description:
      "I turn rough ideas into crisp interfaces that feel modern, useful, and ready to convert.",
  },
  {
    title: "Frontend to backend",
    description:
      "From polished UI to production APIs, I handle full-stack delivery with performance in mind.",
  },
  {
    title: "Launch with confidence",
    description:
      "Deployments, cleanup, and iteration are part of the work so the product is usable beyond the first demo.",
  },
];

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden font-[family-name:var(--font-geist-sans)]"
    >
      <Navbar />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="hero-orb absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="hero-orb-alt absolute right-[-6rem] top-40 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="hero-orb absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-300/10 blur-3xl" />
      </div>

      <main className="pt-8 sm:pt-12">
        <Container className="py-8 sm:py-14">
          <div className="grid gap-10 xl:grid-cols-[1.15fr_0.85fr] xl:items-center">
            <div>
              <div className="reveal-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-100/75">
                <Sparkles className="h-4 w-4 text-brand-200/90" />
                {PROFILE.availability}
              </div>

              <h1 className="reveal-up reveal-delay-1 text-glow mt-6 max-w-4xl text-pretty text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl xl:text-7xl">
                Freelance web products with
                <span className="bg-gradient-to-r from-brand-100 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                  {" "}
                  depth, polish, and speed.
                </span>
              </h1>

              <p className="reveal-up reveal-delay-2 mt-6 max-w-2xl text-pretty text-base leading-8 text-slate-100/72 sm:text-lg">
                I am {PROFILE.name}, a {PROFILE.headline.toLowerCase()} crafting
                modern portfolio sites, product experiences, and scalable web
                apps with premium visual direction and solid engineering under
                the hood.
              </p>

              <p className="reveal-up reveal-delay-3 mt-4 max-w-2xl text-sm leading-7 text-slate-100/58 sm:text-base">
                {PROFILE.summary}
              </p>

              <div className="reveal-up reveal-delay-4 mt-8 flex flex-wrap items-center gap-3">
                <Button variant="primary" href="#contact">
                  Start a project <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" href="#projects">
                  Explore portfolio
                </Button>
                <Button
                  variant="ghost"
                  href={PROFILE.linkedinUrl}
                  className="border border-white/10"
                >
                  LinkedIn
                </Button>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {heroStats.map((item, index) => (
                  <div
                    key={item.label}
                    className={`reveal-up reveal-delay-4 glass-strong float-slow rounded-[26px] border border-white/10 p-5 ${
                      index === 1 ? "float-delay-1" : ""
                    } ${index === 2 ? "float-delay-2" : ""}`}
                  >
                    <div className="text-xs uppercase tracking-[0.24em] text-slate-100/45">
                      {item.label}
                    </div>
                    <div className="mt-3 text-lg font-semibold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="perspective-1200">
              <div className="preserve-3d relative mx-auto max-w-xl">
                <div className="glass-strong float-delayed absolute inset-x-12 top-10 h-[88%] rounded-[34px] border border-white/10 opacity-50 blur-sm" />
                <div className="float-delay-3 drift-x absolute -left-6 top-24 hidden h-20 w-20 rounded-full border border-white/10 bg-white/[0.05] blur-[2px] sm:block" />
                <div className="soft-spin absolute right-8 top-8 hidden h-16 w-16 rounded-full border border-white/10 bg-white/[0.03] sm:block" />
                <div className="orbital-spin absolute left-1/2 top-1/2 hidden h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 sm:block">
                  <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-brand-200/70 shadow-[0_0_24px_rgba(103,232,249,0.65)]" />
                  <div className="absolute bottom-12 left-6 h-3 w-3 rounded-full bg-emerald-200/70 shadow-[0_0_20px_rgba(110,231,183,0.55)]" />
                </div>

                <div className="reveal-up reveal-delay-2 glass-strong beam-sweep tilt-panel float-slow aurora relative rounded-[36px] border border-white/10 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-7">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-300/20 blur-3xl" />
                  <div className="absolute -bottom-10 left-10 h-28 w-28 rounded-full bg-emerald-300/10 blur-3xl" />
                  <div className="absolute left-10 top-10 h-20 w-20 rounded-full border border-white/10 bg-white/[0.04] blur-sm" />

                  <div className="relative space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="tilt-card">
                        <div className="text-xs uppercase tracking-[0.3em] text-slate-100/45">
                          Current direction
                        </div>
                        <div className="mt-2 text-2xl font-semibold text-white">
                          Visual-first full-stack delivery
                        </div>
                      </div>
                      <div className="tilt-card rounded-2xl border border-white/10 bg-white/[0.07] p-3">
                        <Layers3 className="h-6 w-6 text-brand-100" />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="tilt-card rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(103,232,249,0.14),rgba(255,255,255,0.04))] p-5 shadow-[0_18px_45px_rgba(8,145,178,0.16)]">
                        <div className="flex items-center gap-2 text-sm font-medium text-brand-100">
                          <Globe className="h-4 w-4" />
                          Live client work
                        </div>
                        <div className="mt-4 text-3xl font-semibold text-white">
                          4 projects
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-100/68">
                          Including two active builds now shown in the portfolio
                          with live preview links.
                        </p>
                      </div>

                      <div className="tilt-card rounded-[28px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_18px_45px_rgba(16,185,129,0.10)]">
                        <div className="flex items-center gap-2 text-sm font-medium text-emerald-100">
                          <Star className="h-4 w-4" />
                          Stack strength
                        </div>
                        <p className="mt-4 text-sm leading-7 text-slate-100/70">
                          {PROFILE.skillsHeadline}
                        </p>
                      </div>
                    </div>

                    <div className="tilt-card rounded-[30px] border border-white/10 bg-[#070d1c]/80 p-5">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-50">
                        <BriefcaseBusiness className="h-4 w-4 text-brand-100" />
                        Freelance approach
                      </div>
                      <div className="mt-4 grid gap-3">
                        {processSteps.map((step, index) => (
                          <div
                            key={step.title}
                            className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-300/15 text-sm font-semibold text-brand-100">
                              0{index + 1}
                            </div>
                            <div>
                              <div className="font-medium text-white">
                                {step.title}
                              </div>
                              <p className="mt-1 text-sm leading-6 text-slate-100/62">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        <Section
          id="about"
          eyebrow="About"
          title="I design web experiences that feel dimensional, polished, and ready to ship."
          description="My work blends strong UI instincts with dependable engineering, so the product looks sharp on the surface and stays maintainable underneath."
        >
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-strong pulse-glow rounded-[30px] p-6 shadow-glow">
              <p className="text-base leading-8 text-slate-100/72">
                Whether it is a marketing site, SaaS dashboard, patient flow,
                or niche product experience, I aim for clarity in the user
                journey and confidence in the codebase. That means thoughtful
                interaction design, responsive layouts, and backend decisions
                that do not create future friction.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-strong float-slow rounded-[28px] p-5">
                <div className="text-xs uppercase tracking-[0.24em] text-slate-100/45">
                  Best fit
                </div>
                <div className="mt-3 text-sm leading-7 text-slate-100/72">
                  Businesses, startups, creators, and growing teams that want a
                  cleaner digital presence, a stronger product experience, or a
                  web app that feels easier to use.
                </div>
              </div>
              <div className="glass-strong float-slow float-delay-1 rounded-[28px] p-5">
                <div className="text-xs uppercase tracking-[0.24em] text-slate-100/45">
                  Delivery style
                </div>
                <div className="mt-3 text-sm leading-7 text-slate-100/72">
                  Fast iteration, practical architecture, and clean handoff
                  across design, development, and deployment.
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="skills"
          eyebrow="Skills"
          title="Tools I use to build fast and keep quality high"
          description="A practical stack for shipping product interfaces, scalable APIs, and clean deployments."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SKILLS.map((group, index) => (
              <div
                key={group.group}
                className={`glass-strong rounded-[28px] p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-white/20 ${
                  index % 3 === 0 ? "float-slow" : ""
                } ${index % 3 === 1 ? "float-slow float-delay-1" : ""} ${
                  index % 3 === 2 ? "float-slow float-delay-2" : ""
                }`}
              >
                <div className="text-sm font-semibold text-white">
                  {group.group}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-slate-100/72"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          eyebrow="Projects"
          title="Freelance projects, including active in-progress builds"
          description="Both Mystic Orbit and FynFettle Patient are still in progress, and their live preview links are now included in the portfolio."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.url}
                name={project.name}
                description={project.description}
                url={project.url}
                tags={project.tags}
                status={project.status}
                index={index}
              />
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="Contact"
          title="Let's turn your next idea into a polished product"
          description="Send your details in chat and I will reply back to your email."
        >
          <ChatContact />
        </Section>

        <footer className="pb-10 pt-4">
          <Container>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-slate-100/55 sm:flex-row">
              <div>
                (c) {new Date().getFullYear()} {PROFILE.name}
              </div>
              <div className="text-slate-100/45">
                Built with Next.js, Tailwind CSS, and a 3D-inspired visual system
              </div>
            </div>
          </Container>
        </footer>
      </main>
    </div>
  );
}
