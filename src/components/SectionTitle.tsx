interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionTitle({
  label,
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <span className="text-xs font-semibold tracking-[0.3em] text-brand-yellow uppercase">
        {label}
      </span>
      <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-white/60">{subtitle}</p>
      )}
    </div>
  );
}
