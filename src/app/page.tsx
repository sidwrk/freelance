import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { Navbar } from "@/components/Navbar";
import { Section } from "@/components/Section";
import { PROJECTS, PROFILE, SKILLS } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/Button";
import { ChatContact } from "@/components/ChatContact";

export default function Home() {
  return (
    <div id="top" className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      <Navbar />

      {/* background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl" />
      </div>

      {/* hero */}
      <main className="pt-8 sm:pt-12">
        <Container className="py-10 sm:py-16">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-100/70">
                <Sparkles className="h-4 w-4 text-brand-200/90" />
                {PROFILE.availability}
              </div>

              <h1 className="mt-5 text-pretty text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
                {PROFILE.name}
                <span className="text-slate-100/70"> — {PROFILE.headline}</span>
              </h1>

              <p className="mt-5 text-pretty text-base leading-7 text-slate-100/70 sm:text-lg">
                {PROFILE.summary}
              </p>

              <p className="mt-4 text-sm text-slate-100/60">
                {PROFILE.skillsHeadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button variant="primary" href="#contact">
                  Let’s talk <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" href="#projects">
                  See projects
                </Button>
                <Button variant="ghost" href="#skills">
                  Skills
                </Button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="glass relative overflow-hidden rounded-3xl p-5 shadow-glow">
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-brand-300/25 blur-3xl" />
                <div className="absolute -bottom-14 -left-14 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
                <div className="relative">
                  <div className="text-sm font-semibold text-slate-50">
                    Quick highlights
                  </div>
                  <div className="mt-4 grid gap-3">
                    {[
                      "MERN + Next.js for fast, modern frontends",
                      "NestJS/Node APIs with clean architecture",
                      "Postgres/SQL + MongoDB, performance-first queries",
                      "AWS/Azure deployments + solid Git workflows",
                    ].map((t) => (
                      <div
                        key={t}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100/75"
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        <Section
          id="about"
          eyebrow="About"
          title="I build products that feel premium."
          description="From idea → launch, I focus on clarity, performance, and scalability. I’m comfortable owning full-stack delivery end-to-end, including cloud deployment."
        />

        <Section
          id="skills"
          eyebrow="Skills"
          title="Tools I use to ship reliably"
          description="A practical, production-oriented stack across frontend, backend, databases, and cloud."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SKILLS.map((g) => (
              <div key={g.group} className="glass rounded-3xl p-5 shadow-soft">
                <div className="text-sm font-semibold text-slate-50">
                  {g.group}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-100/70"
                    >
                      {s}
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
          title="Recent freelance work"
          description="A couple of MERN stack builds delivered end-to-end."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <ProjectCard
                key={p.url}
                name={p.name}
                description={p.description}
                url={p.url}
                tags={p.tags}
              />
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="Contact"
          title="Let’s build something great"
          description="Send a message in chat — I’ll reply back to your email."
        >
          <ChatContact />
        </Section>

        <footer className="pb-10">
          <Container>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-slate-100/60 sm:flex-row">
              <div>
                © {new Date().getFullYear()} {PROFILE.name}
              </div>
              <div className="text-slate-100/50">
                Built with Next.js + Tailwind
              </div>
            </div>
          </Container>
        </footer>
      </main>
    </div>
  );
}
