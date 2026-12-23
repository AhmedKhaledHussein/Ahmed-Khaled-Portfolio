import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check } from "lucide-react";

export type PreferenceOption<Value extends string> = {
  value: Value;
  label: string;
  icon: ReactNode;
  /** What the option currently amounts to, e.g. "Dark" beside "Match device". */
  hint?: string | undefined;
  lang?: string | undefined;
};

/** A navigation icon that opens a short list of choices, one of them always checked. */
export function PreferenceMenu<Value extends string>({
  label,
  icon,
  value,
  options,
  onChange,
  onOpen,
}: {
  label: string;
  icon: ReactNode;
  value: Value;
  options: PreferenceOption<Value>[];
  /** `from` is the centre of the icon, for effects that start where the visitor clicked. */
  onChange: (value: Value, from: { x: number; y: number }) => void;
  /** Runs as the menu opens, to fetch what a choice will need before it is made. */
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const items = () => [
    ...(host.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []),
  ];
  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    host.current
      ?.querySelector<HTMLElement>('[aria-checked="true"]')
      ?.focus({ preventScroll: true });
    const outside = (event: Event) => {
      if (!host.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    const list = items();
    const at = list.indexOf(document.activeElement as HTMLElement);
    const go = (index: number) => list[(index + list.length) % list.length]?.focus();
    if (event.key === "Escape") close();
    else if (event.key === "ArrowDown") go(at + 1);
    else if (event.key === "ArrowUp") go(at - 1);
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(list.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div className="preference" ref={host} onKeyDown={onKeyDown}>
      <button
        type="button"
        className="nav__icon"
        ref={trigger}
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (!open) onOpen?.();
          setOpen(!open);
        }}
      >
        {icon}
      </button>
      <div
        className="preference__menu"
        id={id}
        role="menu"
        aria-label={label}
        data-open={open || undefined}
        inert={!open}
      >
        <p aria-hidden="true">{label}</p>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="menuitemradio"
            aria-checked={option.value === value}
            lang={option.lang}
            tabIndex={-1}
            onClick={() => {
              const box = trigger.current?.getBoundingClientRect();
              onChange(option.value, {
                x: box ? box.left + box.width / 2 : window.innerWidth / 2,
                y: box ? box.top + box.height / 2 : 0,
              });
              close();
            }}
          >
            {option.icon}
            <span>
              {option.label}
              {option.hint ? <small>{option.hint}</small> : null}
            </span>
            <Check className="preference__check" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
