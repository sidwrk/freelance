"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { PROFILE } from "@/lib/data";
import { cn } from "@/lib/cn";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <div className="sticky top-0 z-50">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050816] via-[#050816]/80 to-transparent" />
      <Container className="relative">
        <motion.nav
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={cn(
            "glass-strong mt-3 flex items-center justify-between rounded-[24px] border border-white/10 px-3 py-2 shadow-glow backdrop-blur-xl",
          )}
        >
          <a href="#top" className="flex items-center gap-2 px-2 py-1">
            <span className="relative inline-flex h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5 ring-1 ring-white/10">
              <Image
                src="/siddhant.png"
                alt={PROFILE.name}
                width={36}
                height={36}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-50">
                {PROFILE.name}
              </div>
              <div className="text-xs text-slate-100/60">{PROFILE.headline}</div>
            </div>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3 py-2 text-sm text-slate-100/70 transition hover:bg-white/[0.08] hover:text-slate-50"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full px-3 py-2 text-sm text-slate-100/70 transition hover:bg-white/[0.08] hover:text-slate-50 sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="ml-2">LinkedIn</span>
            </a>
            <Button variant="ghost" href="#projects" className="hidden sm:inline-flex">
              View work
            </Button>
            <Button variant="primary" href="#contact">
              Start a Project
            </Button>
          </div>
        </motion.nav>
      </Container>
    </div>
  );
}
