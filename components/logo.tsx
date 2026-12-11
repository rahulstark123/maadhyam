import Image from "next/image";
import { PARENT_LOGO_PATH, PARENT_NAME, PARENT_URL, SITE } from "@/data/content";

/** The Rasim Labs (parent company) mark from public/rasim-labs-logo.svg. Decorative: the wordmark sits next to it. */
export function RasimMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src={PARENT_LOGO_PATH}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      unoptimized
      className={`shrink-0 object-contain dark:invert ${className}`}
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
export function RasimLabsCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href={PARENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`An initiative by ${PARENT_NAME}, opens ${PARENT_URL.replace("https://", "")} in a new tab`}
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${className}`}
    >
      <RasimMark size={18} />
      <span>
        An initiative by <span className="font-semibold text-foreground">{PARENT_NAME}</span>
      </span>
    </a>
  );
}
