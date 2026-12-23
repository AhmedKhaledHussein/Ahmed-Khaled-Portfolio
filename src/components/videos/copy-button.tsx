import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies text, with a fallback for the in-app browsers that block the clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

export function CopyButton({
  text,
  label,
  strong,
}: {
  text: string;
  label: string;
  strong?: boolean;
}) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className="v-copy"
      data-strong={strong || undefined}
      data-state={state}
      onClick={async () => {
        setState((await copyText(text)) ? "done" : "failed");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 2000);
      }}
    >
      {state === "done" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">
        {state === "done" ? "اتنسخ" : state === "failed" ? "ظلّل النص وانسخه" : label}
      </span>
    </button>
  );
}
