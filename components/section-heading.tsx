import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span
        className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase ${
          isDark ? "bg-white/15 text-white" : "bg-tint-lilac text-primary"
        }`}
      >
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-5xl">{title}</h2>
    </Reveal>
  );
}
