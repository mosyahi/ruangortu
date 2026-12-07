/**
 * Feather-light, playful inline SVG illustrations for RuangOrtu.
 * Pure CSS animations only — zero extra JS bundle weight.
 */

export function FloatingSkyDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {/* Soft pastel watercolor blobs */}
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#ffe6d5]/70 blur-2xl" />
      <div className="absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-[#dff5ea]/65 blur-2xl" />

      {/* Gently floating cute smiling cloud */}
      <svg
        viewBox="0 0 110 64"
        fill="none"
        className="animate-ro-float-slow absolute top-4 right-5 hidden h-12 w-20 sm:block"
      >
        <path
          d="M25 50h60a15 15 0 0 0 2.5-29.8A22 22 0 0 0 45 14a18 18 0 0 0-17.5 13.5A11.5 11.5 0 0 0 25 50Z"
          fill="#FFFFFF"
          stroke="#F2D8C8"
          strokeWidth="2"
        />
        {/* Cute eyes & rosy cheeks */}
        <circle cx="48" cy="34" r="2.2" fill="#5A4239" />
        <circle cx="64" cy="34" r="2.2" fill="#5A4239" />
        <path
          d="M52.5 38.5c2 2 5 2 7 0"
          stroke="#5A4239"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="43.5" cy="37.5" rx="3" ry="1.8" fill="#F8B4A0" opacity="0.7" />
        <ellipse cx="68.5" cy="37.5" rx="3" ry="1.8" fill="#F8B4A0" opacity="0.7" />
      </svg>

      {/* Twinkling pastel stars */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="animate-ro-twinkle absolute top-5 right-28 hidden h-5 w-5 sm:block"
      >
        <path
          d="M12 2.5l2.3 5.7 6.2.6-4.7 4 1.4 6.1L12 15.7 6.8 18.9l1.4-6.1-4.7-4 6.2-.6L12 2.5Z"
          fill="#FFD479"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="animate-ro-twinkle-delayed absolute right-14 bottom-5 hidden h-4 w-4 sm:block"
      >
        <path
          d="M12 3l1.9 4.8L19 9.5l-4 3.3 1.2 5.2L12 15.3 7.8 18 9 12.8 5 9.5l5.1-1.7L12 3Z"
          fill="#8FD5B6"
        />
      </svg>
    </div>
  );
}

export function CuteBearCompanion({
  ageMonths,
  size = 64,
}: {
  ageMonths?: number;
  size?: number;
}) {
  // Subtle pastel hat/badge tint adapts to child's developmental stage
  const isNewborn = ageMonths !== undefined && ageMonths < 6;
  const isMpasi = ageMonths !== undefined && ageMonths >= 6 && ageMonths < 12;
  const isToddler = ageMonths !== undefined && ageMonths >= 12 && ageMonths < 24;

  const badgeBg = isNewborn
    ? "#EEF6FF"
    : isMpasi
      ? "#FFF4D9"
      : isToddler
        ? "#ECF8F2"
        : "#F4F0FF";

  const cheekColor = "#F7A894";

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size, backgroundColor: badgeBg }}
      className="animate-ro-float flex shrink-0 items-center justify-center rounded-2xl border border-[#f2e2d6] shadow-2xs"
    >
      <svg viewBox="0 0 64 64" fill="none" className="h-[82%] w-[82%]">
        {/* Cute Bear Ears */}
        <circle cx="17" cy="20" r="8" fill="#E6A984" />
        <circle cx="17" cy="20" r="4.2" fill="#FBE1D3" />
        <circle cx="47" cy="20" r="8" fill="#E6A984" />
        <circle cx="47" cy="20" r="4.2" fill="#FBE1D3" />

        {/* Cute Round Head */}
        <circle cx="32" cy="34" r="20" fill="#EEB795" />

        {/* Soft Snout */}
        <ellipse cx="32" cy="40" rx="9" ry="7" fill="#FFF6EF" />

        {/* Cute Eyes */}
        <circle cx="24.5" cy="32" r="2.4" fill="#46322B" />
        <circle cx="25.2" cy="31.2" r="0.8" fill="#FFFFFF" />
        <circle cx="39.5" cy="32" r="2.4" fill="#46322B" />
        <circle cx="40.2" cy="31.2" r="0.8" fill="#FFFFFF" />

        {/* Nose & Happy Smile */}
        <ellipse cx="32" cy="37.5" rx="2.6" ry="1.9" fill="#5A3F35" />
        <path
          d="M28.5 41.2c1.6 2 5.4 2 7 0"
          stroke="#5A3F35"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="20" cy="37" rx="3.2" ry="2" fill={cheekColor} opacity="0.65" />
        <ellipse cx="44" cy="37" rx="3.2" ry="2" fill={cheekColor} opacity="0.65" />

        {/* Little Sprout / Star Accessory on top */}
        <path
          d="M32 14c0-4 3-7 7-7-1 4-3 7-7 7Z"
          fill="#69BF94"
        />
        <path
          d="M32 14c0-3.5-2.5-6-6-6 1 3.5 2.5 6 6 6Z"
          fill="#8FD5B6"
        />
      </svg>
    </div>
  );
}

export function FloatingSparkle({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`animate-ro-twinkle ${className}`}
    >
      <path
        d="M12 2.5l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2 2-5.5Z"
        fill="#F4B740"
      />
    </svg>
  );
}
