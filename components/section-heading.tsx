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
      <p
        className={`text-sm font-medium tracking-widest uppercase ${
          isDark ? "text-zinc-400" : "text-muted-foreground"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.01em] text-balance sm:text-5xl">{title}</h2>
    </Reveal>
  );
}
