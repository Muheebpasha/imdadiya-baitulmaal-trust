import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  light?: boolean;
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  light = false,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-sm font-semibold uppercase tracking-widest",
            light ? "text-brand-300" : "text-leaf-600",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("text-3xl font-extrabold sm:text-4xl", light ? "text-white" : "text-brand-800")}>
        {title}
      </Tag>
      <span
        aria-hidden="true"
        className={cn(
          "mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-leaf-500",
          align === "center" && "mx-auto",
        )}
      />
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed", light ? "text-white/85" : "text-ink-soft")}>{description}</p>
      )}
    </div>
  );
}
