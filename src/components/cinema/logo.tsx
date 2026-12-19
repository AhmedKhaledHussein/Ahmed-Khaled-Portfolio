/** The AK mark in the current palette. The original artwork is the mask, so its shape is untouched. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`ak ${className}`} aria-hidden="true">
      <i className="ak__a" />
      <i className="ak__k" />
    </span>
  );
}
