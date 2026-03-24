import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/cn";

export function ProjectCard({
  name,
  description,
  url,
  tags,
  className,
}: {
  name: string;
  description: string;
  url: string;
  tags: string[];
  className?: string;
}) {
  return (
    <a
      className={cn(
        "group glass block rounded-3xl p-5 shadow-soft transition hover:bg-white/10 hover:shadow-glow",
        className,
      )}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-slate-50">{name}</div>
          <p className="mt-2 text-sm leading-6 text-slate-100/70">
            {description}
          </p>
        </div>
        <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 transition group-hover:bg-white/10">
          <ExternalLink className="h-4 w-4 text-slate-100/70" />
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-100/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mt-4 text-sm font-medium text-brand-200/90">
        Visit project
      </div>
    </a>
  );
}

