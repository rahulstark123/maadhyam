import { ShieldCheck } from "lucide-react";

const TONES = ["bg-sun", "bg-pink", "bg-mint", "bg-sky", "bg-lilac"];

/* Initials on a coloured tile. The colour is picked from the id, so one person always has the same colour. */
export function Avatar({ name, id, size = "md" }: { name: string; id: string; size?: "sm" | "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const seed = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const dims = size === "lg" ? "size-20 text-2xl" : size === "sm" ? "size-9 text-xs" : "size-12 text-sm";
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-2xl font-display font-extrabold text-[#1d1640] ${dims} ${TONES[seed % TONES.length]}`}>
      {initials}
    </span>
  );
}

export function VerifiedBadge({ label = "ID verified" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-mint px-2.5 py-1 text-xs font-bold text-foreground">
      <ShieldCheck className="size-3.5 text-[#0b6b52]" aria-hidden="true" />
      {label}
    </span>
  );
}
