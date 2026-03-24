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
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-100/70">
              <span className="h-2 w-2 rounded-full bg-brand-300/80" />
              {eyebrow}
            </div>
          ) : null}
          <h2 className="mt-4 text-pretty text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-pretty text-sm leading-6 text-slate-100/70 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}

