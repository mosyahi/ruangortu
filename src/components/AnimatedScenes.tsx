/**
 * 7 Ultra-lightweight, GPU-accelerated Animated Mother & Baby SVG Scenes.
 * Pure inline SVG + CSS keyframes = ~2 KB each, 60 FPS on entry-level phones,
 * zero external video/GIF/Lottie bandwidth or server cost.
 */

/**
 * 1. Hero Scene: Ibu menggendong & menimang bayi dengan hati melayang & mata berkedip
 */
export function MotherBabyScene({ className = "h-44 w-44 sm:h-48 sm:w-48" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      role="img"
      aria-label="Ilustrasi animasi ibu menimang bayi penuh kasih sayang"
      className={`shrink-0 select-none ${className}`}
    >
      {/* Soft pastel halo backdrop */}
      <circle cx="110" cy="108" r="78" fill="#FFEFE4" />
      <circle cx="110" cy="108" r="64" fill="#FFFFFF" fillOpacity="0.65" />

      {/* Drifting mini cloud */}
      <g className="animate-ro-cloud">
        <path
          d="M24 58h34a8 8 0 0 0 1-16 11 11 0 0 0-21-3 9 9 0 0 0-14 7 6 6 0 0 0 0 12Z"
          fill="#FFFFFF"
          stroke="#F4D8C6"
          strokeWidth="1.6"
        />
      </g>

      {/* Twinkling stars */}
      <path
        d="M180 42l2.2 5.4 5.8.6-4.4 3.7 1.3 5.7-4.9-3-4.9 3 1.3-5.7-4.4-3.7 5.8-.6L180 42Z"
        fill="#F8C152"
        className="animate-ro-twinkle"
      />
      <path
        d="M40 144l1.7 4 4.3.5-3.3 2.8 1 4.2-3.7-2.2-3.7 2.2 1-4.2-3.3-2.8 4.3-.5L40 144Z"
        fill="#7AD0A8"
        className="animate-ro-twinkle-delayed"
      />

      {/* Rising floating hearts */}
      <path
        d="M124 44c-2.2-3.4-7-3.4-9.2 0-2.2-3.4-7-3.4-9.2 0-2 3.2-.3 7.6 9.2 13.2 9.5-5.6 11.2-10 9.2-13.2Z"
        fill="#F28A8A"
        className="animate-ro-heart"
      />
      <path
        d="M148 64c-1.5-2.3-4.6-2.3-6.1 0-1.5-2.3-4.6-2.3-6.1 0-1.3 2.1-.2 5 6.1 8.6 6.3-3.6 7.4-6.5 6.1-8.6Z"
        fill="#F7A88D"
        className="animate-ro-heart-delayed"
      />

      {/* Rocking Mother + Baby Group */}
      <g className="animate-ro-rock">
        {/* Mother's back hair / bun */}
        <circle cx="76" cy="64" r="15" fill="#5A3C31" />
        <path
          d="M72 78c0-20 14-32 30-32s26 11 26 28c0 12-5 24-12 31H80c-5-7-8-16-8-27Z"
          fill="#69473A"
        />

        {/* Mother's body / warm terracotta blouse */}
        <path
          d="M58 176c2-34 20-56 48-56 26 0 46 18 50 56H58Z"
          fill="#E48461"
        />
        {/* Soft cream shawl/sling */}
        <path
          d="M66 130c18 14 48 18 82 6-6 20-22 34-44 36-22 2-36-10-38-42Z"
          fill="#FFF1E6"
        />

        {/* Mother's neck & face (warm skin tone) */}
        <rect x="92" y="102" width="14" height="18" rx="7" fill="#F8CBAF" />
        <circle cx="99" cy="84" r="22" fill="#FAD2B8" />
        {/* Hair fringe */}
        <path
          d="M78 78c4-14 18-20 31-16 6 2 10 6 12 12-7-4-16-5-26-2-7 2-12 5-17 6Z"
          fill="#5A3C31"
        />
        {/* Mother's happy eyes looking tenderly at baby */}
        <g className="animate-ro-blink">
          <path
            d="M91 84c2-2.6 5.2-2.6 7.2 0"
            stroke="#4B3229"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M106 84c2-2.6 5.2-2.6 7.2 0"
            stroke="#4B3229"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
        {/* Rosy cheeks & gentle smile */}
        <ellipse cx="89" cy="90" rx="4" ry="2.2" fill="#F59D92" opacity="0.65" />
        <ellipse cx="114" cy="90" rx="4" ry="2.2" fill="#F59D92" opacity="0.65" />
        <path
          d="M96 93c3 2.8 7.5 2.8 10.5 0"
          stroke="#A8543F"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Baby cradled in mother's arms */}
        <g className="animate-ro-breathe">
          {/* Cute mint baby swaddle */}
          <ellipse cx="122" cy="144" rx="28" ry="19" fill="#BFEAD6" stroke="#8BD0B2" strokeWidth="2" />
          {/* Baby head */}
          <circle cx="136" cy="126" r="17" fill="#FDE0CB" />
          {/* Cute baby curl hair */}
          <path
            d="M134 109c3-5 10-4 9 1-4-1-7 1-9 2"
            stroke="#5A3C31"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Baby blinking eyes & big cute smile */}
          <g className="animate-ro-blink">
            <circle cx="131" cy="126" r="2.1" fill="#463028" />
            <circle cx="143" cy="126" r="2.1" fill="#463028" />
          </g>
          <ellipse cx="127" cy="130" rx="2.8" ry="1.6" fill="#F59D92" opacity="0.7" />
          <ellipse cx="147" cy="130" rx="2.8" ry="1.6" fill="#F59D92" opacity="0.7" />
          <path
            d="M133.5 132c2.2 2.2 5.2 2.2 7.4 0"
            stroke="#9C4D3B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Tiny baby hand waving happily */}
          <g className="animate-ro-wave">
            <circle cx="114" cy="136" r="5" fill="#FDE0CB" />
          </g>
        </g>

        {/* Mother's cradling foreground arm */}
        <path
          d="M66 142c10 18 36 26 64 16 6-2 10 4 6 9-16 14-56 14-74-10-4-5-1-13 4-15Z"
          fill="#FAD2B8"
        />
      </g>
    </svg>
  );
}

/**
 * 2. Alert / Tanda Bahaya (Segera ke Dokter/IGD) Scene:
 * Animasi anak/bayi demam dengan kompres di dahi, termometer naik-turun, & palang merah berdenyut!
 */
export function BabyAlertScene({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const sizeClass =
    className ?? (compact ? "h-20 w-20 sm:h-24 sm:w-24" : "h-32 w-32 sm:h-36 sm:w-36");

  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      role="img"
      aria-label="Animasi anak demam tanda bahaya segera ke dokter atau IGD"
      className={`shrink-0 select-none ${sizeClass}`}
    >
      {/* Pulsing soft medical alert halo */}
      <circle
        cx="78"
        cy="82"
        r="54"
        fill="#FFE4E8"
        className="animate-ro-alert-ring"
      />
      <circle cx="78" cy="82" r="50" fill="#FFF1F3" stroke="#F8C8D0" strokeWidth="2" />

      {/* Cute feverish baby breathing gently */}
      <g className="animate-ro-breathe">
        {/* Baby shoulders/pajama */}
        <path
          d="M44 128c4-18 16-28 34-28s30 10 34 28H44Z"
          fill="#9ED3F5"
        />
        {/* Baby head */}
        <circle cx="78" cy="76" r="28" fill="#FCE0CC" />
        {/* Cute hair tuft */}
        <path
          d="M72 48c3-6 11-6 12 0"
          stroke="#5A3C31"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Cool compress cloth on forehead */}
        <rect
          x="59"
          y="55"
          width="38"
          height="11"
          rx="5.5"
          fill="#7CC7F2"
          stroke="#4BA3D9"
          strokeWidth="1.5"
        />
        <line x1="66" y1="60.5" x2="90" y2="60.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3" />

        {/* Worried blinking eyes */}
        <g className="animate-ro-blink">
          <circle cx="67" cy="78" r="3" fill="#463028" />
          <circle cx="89" cy="78" r="3" fill="#463028" />
          <path d="M62 72l8 2" stroke="#5A3C31" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M94 72l-8 2" stroke="#5A3C31" strokeWidth="1.7" strokeLinecap="round" />
        </g>

        {/* Warm red fever cheeks */}
        <ellipse cx="60" cy="85" rx="5.5" ry="3.2" fill="#F26B7A" opacity="0.72" />
        <ellipse cx="96" cy="85" rx="5.5" ry="3.2" fill="#F26B7A" opacity="0.72" />

        {/* Small worried mouth */}
        <path
          d="M73 90c2.5-2.5 7.5-2.5 10 0"
          stroke="#9E4A4A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Animated fever thermometer on the right */}
      <g transform="translate(116, 46)">
        <rect
          x="4"
          y="2"
          width="12"
          height="46"
          rx="6"
          fill="#FFFFFF"
          stroke="#E59AA5"
          strokeWidth="2"
        />
        <circle cx="10" cy="48" r="8" fill="#E04356" />
        <rect
          x="7.5"
          y="14"
          width="5"
          height="30"
          rx="2.5"
          fill="#E04356"
          className="animate-ro-mercury"
        />
      </g>

      {/* Pulsing Medical Cross Badge (IGD / Dokter) */}
      <g className="animate-ro-alert-pulse">
        <circle cx="34" cy="42" r="15" fill="#D9384A" />
        <path
          d="M34 34v16M26 42h16"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * 3. KMS & Growth Scene: Bayi ceria di timbangan bergoyang lembut + bintang tumbuh
 */
export function BabyGrowthScene({ className = "h-32 w-32 sm:h-36 sm:w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      role="img"
      aria-label="Animasi bayi ceria menimbang berat badan di KMS digital"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="90" cy="82" r="62" fill="#E6F7EE" />
      <path
        d="M148 34l2 5 5 .5-3.8 3.2 1.1 5-4.3-2.6-4.3 2.6 1.1-5-3.8-3.2 5-.5 2-5Z"
        fill="#F4B740"
        className="animate-ro-twinkle"
      />
      <path
        d="M32 48l1.6 3.8 4 .4-3 2.6.9 4-3.5-2.1-3.5 2.1.9-4-3-2.6 4-.4 1.6-3.8Z"
        fill="#6BC69A"
        className="animate-ro-twinkle-delayed"
      />

      {/* Scale base */}
      <rect x="46" y="114" width="88" height="18" rx="9" fill="#5CB88D" />
      <rect x="74" y="118" width="32" height="10" rx="5" fill="#FFFFFF" />
      <circle cx="90" cy="123" r="2.5" fill="#D4623E" />

      {/* Gently bobbing scale tray + happy baby */}
      <g className="animate-ro-scale-bob">
        <path d="M40 104c8 12 92 12 100 0H40Z" fill="#9EE0C0" stroke="#4BA67B" strokeWidth="2" />
        {/* Baby body */}
        <ellipse cx="90" cy="95" rx="22" ry="13" fill="#FFE6A8" />
        {/* Baby head */}
        <circle cx="90" cy="68" r="22" fill="#FDE0CB" />
        <path d="M86 46c3-5 10-4 9 1" stroke="#5A3C31" strokeWidth="2.4" strokeLinecap="round" />
        <g className="animate-ro-blink">
          <circle cx="82" cy="67" r="2.5" fill="#463028" />
          <circle cx="98" cy="67" r="2.5" fill="#463028" />
        </g>
        <ellipse cx="76" cy="72" rx="3.8" ry="2" fill="#F59D92" opacity="0.7" />
        <ellipse cx="104" cy="72" rx="3.8" ry="2" fill="#F59D92" opacity="0.7" />
        <path d="M84 74c3 3 9 3 12 0" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />
        {/* Waving joyful arm */}
        <g className="animate-ro-wave">
          <circle cx="117" cy="84" r="6" fill="#FDE0CB" />
        </g>
        <circle cx="63" cy="88" r="6" fill="#FDE0CB" />
      </g>
    </svg>
  );
}

/**
 * 4. Immunization Scene: Bayi pemberani tersenyum dengan perisai pelindung berkilau
 */
export function BabyShieldScene({ className = "h-32 w-32 sm:h-36 sm:w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      role="img"
      aria-label="Animasi bayi sehat terlindungi perisai imunisasi"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="90" cy="80" r="60" fill="#E9F4FF" />

      {/* Floating sparkling shield */}
      <g className="animate-ro-float">
        <path
          d="M132 34l22 9v18c0 14-9.5 24-22 29-12.5-5-22-15-22-29V43l22-9Z"
          fill="#4DA1E0"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <path
          d="M123 61l6 6 12-13"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Brave smiling baby */}
      <g className="animate-ro-breathe">
        <path d="M46 130c4-22 18-32 36-32s32 10 36 32H46Z" fill="#7AC0F2" />
        {/* Cute tiny bandage on arm */}
        <rect x="98" y="108" width="14" height="6" rx="3" transform="rotate(-15 98 108)" fill="#FFE5C4" stroke="#E0B17E" strokeWidth="1.2" />
        <circle cx="82" cy="74" r="24" fill="#FDE0CB" />
        <path d="M77 50c3-6 11-5 10 1" stroke="#5A3C31" strokeWidth="2.4" strokeLinecap="round" />
        <g className="animate-ro-blink">
          <circle cx="74" cy="73" r="2.6" fill="#463028" />
          <circle cx="90" cy="73" r="2.6" fill="#463028" />
        </g>
        <ellipse cx="68" cy="78" rx="4" ry="2.2" fill="#F59D92" opacity="0.65" />
        <ellipse cx="96" cy="78" rx="4" ry="2.2" fill="#F59D92" opacity="0.65" />
        <path d="M76 81c3 3.2 9 3.2 12 0" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />
      </g>

      <path
        d="M36 44l2 4.5 4.8.5-3.6 3 1 4.7-4.2-2.5-4.2 2.5 1-4.7-3.6-3 4.8-.5L36 44Z"
        fill="#F4B740"
        className="animate-ro-twinkle"
      />
    </svg>
  );
}

/**
 * 5. Milestone & MPASI Scene: Bayi melambai ceria + mangkuk MPASI hangat mengepul
 */
export function BabyMpasiScene({ className = "h-32 w-32 sm:h-36 sm:w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      role="img"
      aria-label="Animasi bayi ceria melambai dengan mangkuk MPASI hangat"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="90" cy="80" r="60" fill="#FFF5DA" />

      {/* Happy baby */}
      <g className="animate-ro-breathe">
        <path d="M36 128c4-20 16-30 34-30s30 10 34 30H36Z" fill="#F7B766" />
        <circle cx="70" cy="74" r="23" fill="#FDE0CB" />
        <path d="M66 51c3-5 10-4 9 1" stroke="#5A3C31" strokeWidth="2.3" strokeLinecap="round" />
        <g className="animate-ro-blink">
          <circle cx="62" cy="73" r="2.5" fill="#463028" />
          <circle cx="78" cy="73" r="2.5" fill="#463028" />
        </g>
        <ellipse cx="56" cy="78" rx="3.8" ry="2" fill="#F59D92" opacity="0.7" />
        <ellipse cx="84" cy="78" rx="3.8" ry="2" fill="#F59D92" opacity="0.7" />
        <path d="M64 81c3 3 9 3 12 0" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />
        <g className="animate-ro-wave">
          <circle cx="38" cy="96" r="6.5" fill="#FDE0CB" />
        </g>
      </g>

      {/* Warm MPASI bowl with gently rising steam */}
      <g transform="translate(102, 74)">
        <path
          d="M14 14c-2-5 3-9 1-14"
          stroke="#E8A26A"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-ro-steam"
        />
        <path
          d="M28 12c-2-5 3-9 1-14"
          stroke="#E8A26A"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-ro-steam-delayed"
        />
        <path
          d="M42 15c-2-5 3-9 1-14"
          stroke="#E8A26A"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-ro-steam"
        />
        {/* Food mound */}
        <ellipse cx="28" cy="26" rx="22" ry="8" fill="#FFE08A" />
        <circle cx="20" cy="24" r="3" fill="#6BBF8E" />
        <circle cx="34" cy="23" r="3" fill="#E67A5B" />
        {/* Bowl */}
        <path
          d="M4 26h48c-2 16-12 24-24 24S6 42 4 26Z"
          fill="#E47B58"
        />
        <rect x="16" y="48" width="24" height="4" rx="2" fill="#C75E3C" />
      </g>
    </svg>
  );
}

/**
 * 6. Pustaka Parenting Scene: Ibu & anak membaca buku cerita dengan bintang ilmu melayang
 */
export function ParentReadingScene({ className = "h-32 w-32 sm:h-36 sm:w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      role="img"
      aria-label="Animasi orang tua dan anak membaca buku bersama"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="90" cy="80" r="60" fill="#F2EDFF" />

      {/* Floating knowledge stars */}
      <path
        d="M90 22l2.2 5.4 5.8.6-4.4 3.7 1.3 5.7-4.9-3-4.9 3 1.3-5.7-4.4-3.7 5.8-.6L90 22Z"
        fill="#F4B740"
        className="animate-ro-heart"
      />
      <path
        d="M138 40l1.6 3.8 4 .4-3 2.6.9 4-3.5-2.1-3.5 2.1.9-4-3-2.6 4-.4 1.6-3.8Z"
        fill="#9D82E0"
        className="animate-ro-twinkle-delayed"
      />

      {/* Parent + child heads */}
      <g className="animate-ro-breathe">
        <circle cx="66" cy="64" r="18" fill="#FAD2B8" />
        <path d="M48 62c2-14 14-20 26-17 6 2 9 7 10 12-7-4-20-5-36 5Z" fill="#5A3C31" />
        <g className="animate-ro-blink">
          <circle cx="61" cy="65" r="2" fill="#463028" />
          <circle cx="72" cy="65" r="2" fill="#463028" />
        </g>
        <path d="M62 72c2.5 2 6 2 8.5 0" stroke="#9C4D3B" strokeWidth="1.8" strokeLinecap="round" />

        {/* Little child beside parent */}
        <circle cx="110" cy="76" r="15" fill="#FDE0CB" />
        <path d="M107 60c2-4 8-4 8 1" stroke="#5A3C31" strokeWidth="2.1" strokeLinecap="round" />
        <g className="animate-ro-blink">
          <circle cx="105" cy="76" r="1.9" fill="#463028" />
          <circle cx="115" cy="76" r="1.9" fill="#463028" />
        </g>
        <path d="M106 82c2 1.8 5 1.8 7 0" stroke="#9C4D3B" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Open colorful storybook gently floating */}
      <g className="animate-ro-float">
        <path
          d="M46 98c14-6 30-4 44 4 14-8 30-10 44-4v30c-14-6-30-4-44 4-14-8-30-10-44-4V98Z"
          fill="#FFFFFF"
          stroke="#9D82E0"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="90" y1="102" x2="90" y2="132" stroke="#C5B5EE" strokeWidth="2" />
        <line x1="56" y1="108" x2="80" y2="112" stroke="#DCD2F5" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="56" y1="117" x2="78" y2="120" stroke="#DCD2F5" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="100" y1="112" x2="124" y2="108" stroke="#DCD2F5" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="102" y1="120" x2="124" y2="117" stroke="#DCD2F5" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 7. Family Profile Scene: Keluarga ceria dengan hati melayang
 */
export function FamilyHeartScene({ className = "h-28 w-28 sm:h-32 sm:w-32" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      role="img"
      aria-label="Animasi profil keluarga dan anak"
      className={`shrink-0 select-none ${className}`}
    >
      <circle cx="90" cy="80" r="60" fill="#FFEFE5" />
      <path
        d="M96 28c-2-3-6.2-3-8.2 0-2-3-6.2-3-8.2 0-1.8 2.8-.2 6.8 8.2 11.8 8.4-5 10-9 8.2-11.8Z"
        fill="#E97C7C"
        className="animate-ro-heart"
      />
      <g className="animate-ro-breathe">
        {/* Ayah */}
        <path d="M36 130c2-18 12-26 24-26s22 8 24 26H36Z" fill="#7AB8E8" />
        <circle cx="60" cy="78" r="16" fill="#F6C8AC" />
        <path d="M44 74c2-12 14-16 26-12 4 2 6 6 6 10-8-4-20-4-32 2Z" fill="#4A352C" />
        <g className="animate-ro-blink">
          <circle cx="55" cy="78" r="2" fill="#3B2821" />
          <circle cx="65" cy="78" r="2" fill="#3B2821" />
        </g>

        {/* Ibu */}
        <path d="M96 130c2-18 12-26 24-26s22 8 24 26H96Z" fill="#E88E6E" />
        <circle cx="120" cy="78" r="16" fill="#FAD2B8" />
        <path d="M104 75c2-13 14-17 26-13 4 2 6 6 6 11-7-4-20-5-32 2Z" fill="#5A3C31" />
        <g className="animate-ro-blink">
          <circle cx="115" cy="78" r="2" fill="#3B2821" />
          <circle cx="125" cy="78" r="2" fill="#3B2821" />
        </g>

        {/* Si Kecil di tengah */}
        <path d="M70 132c2-14 10-20 20-20s18 6 20 20H70Z" fill="#89D4AE" />
        <circle cx="90" cy="96" r="14" fill="#FDE0CB" />
        <g className="animate-ro-blink">
          <circle cx="85" cy="96" r="1.9" fill="#3B2821" />
          <circle cx="95" cy="96" r="1.9" fill="#3B2821" />
        </g>
        <path d="M86 101c2 2 6 2 8 0" stroke="#9C4D3B" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
