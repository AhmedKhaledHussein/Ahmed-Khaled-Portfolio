/** The AK mark as vector outlines traced from the original artwork. */
export const LOGO_VIEWBOX = "0 0 600 265.2";
export const LOGO_A =
  "M0 263.6 1.9 260.3 47.1 210.8 109.6 140 223.6 6.8 230.9 2.5 236.8.9 306.1.5 315 4 317.8 6.4 321.8 12.3 384.4 133.6 438.3 242.9 447.8 264.4 447 265.2H375.4L361.8 261.7 351.3 255.4 345 249 337.4 237.1 304.1 169.7 302.9 165.3 308.5 162.5 368.6 139.5 370.7 138.4 370.9 137.6 356.3 137.9 300.9 141.4 291.6 141.2 262.5 83.2 260.3 81.3 255 86 196.1 147.3 191.7 152.1 191.3 153.9 331.6 143.4 344.3 143 344.8 144.4 115.8 226.2 34.6 254.5 6 264 1.3 264.7Z";
export const LOGO_K = [
  "M386.1 114.4 386.2 112.1 388.8 109.1 480.3 19.1 492.3 7.6 497 4 500.8 2.1 508.3.1 600 0V1.1L584.9 15.4 485 106.1 474.9 110.4 449 114.8 394.1 125.9 391.6 125.3Z",
  "M397.7 137.1 397.9 135.7 402.4 134.3 460.9 121.5 471.3 121.9 479.4 125.4 485.8 131 558.6 218.5 591.6 258.3 594.4 262.3V263.8L507.1 264 499.6 262.5 493.5 259.8 485.9 254.2 480.3 247.5Z",
] as const;

/** Ink for the A, signal orange for the K, everywhere the mark appears. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={`ak ${className}`} viewBox={LOGO_VIEWBOX} aria-hidden="true">
      <path d={LOGO_A} fill="currentColor" />
      {LOGO_K.map((path) => (
        <path d={path} fill="var(--signal)" key={path} />
      ))}
    </svg>
  );
}
