"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/cn";

export function ProjectCard({
  name,
  description,
  url,
  tags,
  status,
  index = 0,
  className,
}: {
  name: string;
  description: string;
  url: string;
  tags: string[];
  status?: string;
  index?: number;
  className?: string;
}) {
  return (
    <motion.a
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{
        y: -10,
        rotateX: -6,
        rotateY: index % 2 === 0 ? -5 : 5,
        transition: { duration: 0.22, ease: "easeOut" },
      }}
      className={cn(
        "glass-strong pulse-glow group relative block overflow-hidden rounded-[28px] p-5 shadow-glow transition duration-300 hover:border-white/30 hover:bg-white/[0.12]",
        className,
      )}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="pointer-events-none absolute inset-x-10 top-0 h-24 rounded-full bg-brand-300/10 blur-3xl" />
      <div className="drift-x pointer-events-none absolute -right-10 top-10 h-20 w-20 rounded-full bg-emerald-300/10 blur-3xl" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          {status ? (
            <span className="inline-flex rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-100/90">
              {status}
            </span>
          ) : null}
          <div className="mt-3 text-lg font-semibold text-white">{name}</div>
          <p className="mt-3 text-sm leading-6 text-slate-100/72">
            {description}
          </p>
        </div>
        <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:bg-brand-300/20">
          <ExternalLink className="h-4 w-4 text-slate-100/80" />
        </span>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-slate-100/76"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-medium text-brand-100">Visit project</span>
        <span className="text-slate-100/55">Live preview</span>
      </div>
    </motion.a>
  );
}
