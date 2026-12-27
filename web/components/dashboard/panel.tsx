import { cn } from "@/lib/utils";

/** The builder's card: every boxed section in the dashboard uses it, so spacing and headings match. */
export function Panel({
  title,
  description,
  action,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-2xl border bg-card p-4 sm:p-6", className)} {...props}>
      {title && <SectionTitle title={title} description={description} action={action} className="mb-5" />}
      {children}
    </section>
  );
}

/** Heading for a section, inside a Panel or above a list. */
export function SectionTitle({ title, description, action, className }: { title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-x-4 gap-y-3", action && "sm:flex-nowrap sm:[&>*:last-child]:shrink-0", className)}>
      <div className="min-w-0">
        <h2 className="font-heading font-semibold text-lg tracking-tight">{title}</h2>
        {description && <p className="mt-0.5 text-muted-foreground text-sm">{description}</p>}
      </div>
      {action}
    </div>
  );
}
