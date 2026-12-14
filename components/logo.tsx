import Image from "next/image";
import { PARENT_LOGO_PATH, PARENT_NAME, PARENT_URL, SITE } from "@/data/content";

/** The Rasim Labs (parent company) mark from public/rasim-labs-logo.svg. Decorative: the wordmark sits next to it.
 *  `inverted` is for surfaces that stay dark in both themes (the footer), so the mark is always light there. */
export function RasimMark({ size = 32, className = "", inverted = false }: { size?: number; className?: string; inverted?: boolean }) {
  return (
    <Image
      src={PARENT_LOGO_PATH}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      unoptimized
      className={`shrink-0 object-contain ${inverted ? "invert" : "dark:invert"} ${className}`}
    />
  );
}

/** Mark, then "Maadhyam" with "BY RASIM LABS" beneath it. Same lockup as the Tasks product. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <RasimMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap text-[1.0625rem] font-bold tracking-[-0.01em] text-foreground">{SITE.name}</span>
        <span className="mt-1 whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          By {PARENT_NAME}
        </span>
      </span>
    </span>
  );
}

/** "An initiative by Rasim Labs" credit for the footer, linking to the parent company. */
export function RasimLabsCredit({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a
      href={PARENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`An initiative by ${PARENT_NAME}, opens ${PARENT_URL.replace("https://", "")} in a new tab`}
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
        inverted
          ? "text-white/70 hover:bg-white/10 hover:text-white"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      } ${className}`}
    >
      <RasimMark size={18} inverted={inverted} />
      <span>
        An initiative by{" "}
        <span className={`font-semibold ${inverted ? "text-white" : "text-foreground"}`}>{PARENT_NAME}</span>
      </span>
    </a>
  );
}
