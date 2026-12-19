import { useEffect, useRef, type ReactNode } from "react";
import { useDevice } from "./engine";

/** Pill button with a filled hover and a gentle magnetic pull towards the pointer. */
export function Cta({
  href,
  label,
  icon,
  large,
  download,
  type,
}: {
  href?: string;
  label: string;
  icon: ReactNode;
  large?: boolean;
  download?: string;
  type?: "submit";
}) {
  const ref = useRef<HTMLElement>(null);
  const { fine, reduced } = useDevice();

  useEffect(() => {
    const node = ref.current;
    if (!node || !fine || reduced) return;
    const text = node.querySelector<HTMLElement>(".cta__label");
    const strength = large ? 0.38 : 0.28;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let raf = 0;
    const step = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      node.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      if (text) text.style.translate = `${(x * 0.35).toFixed(2)}px ${(y * 0.35).toFixed(2)}px`;
      const moving = Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05;
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      targetX = (event.clientX - (box.left - x + box.width / 2)) * strength;
      targetY = (event.clientY - (box.top - y + box.height / 2)) * strength * 1.2;
      go();
    };
    const leave = () => {
      targetX = 0;
      targetY = 0;
      go();
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduced, large]);

  const className = large ? "cta cta--large" : "cta";
  const content = (
    <>
      <span className="cta__label">{label}</span>
      <span className="cta__icon" aria-hidden="true">
        {icon}
      </span>
    </>
  );
  return href ? (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      className={className}
      href={href}
      download={download}
    >
      {content}
    </a>
  ) : (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={className}
      type={type ?? "button"}
    >
      {content}
    </button>
  );
}
