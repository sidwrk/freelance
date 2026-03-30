import { cn } from "@/lib/cn";
import { Container } from "@/components/Container";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-14 sm:py-20", className)}>
      <Container>
        <div className="max-w-2xl">
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-slate-100/70">
              <span className="h-2 w-2 rounded-full bg-brand-300/80 shadow-[0_0_18px_rgba(103,232,249,0.85)]" />
              {eyebrow}
            </div>
          ) : null}
          <h2 className="mt-4 text-pretty text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-pretty text-sm leading-7 text-slate-100/72 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}
