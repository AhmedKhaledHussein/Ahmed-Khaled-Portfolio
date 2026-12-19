import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { StartClient } from "@tanstack/react-start/client";

/** Outline drawing time in the opening sequence (see .intro__line in cinema.css). */
const DRAWING_MS = 1300;

const hydrate = () =>
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>,
    );
  });

// React's start-up is the one long task on this page. It runs after the logo outline is drawn,
// while only opacity is animating, so the drawing never stutters. The server HTML is already there.
const delay = document.documentElement.dataset["intro"] === "play" ? DRAWING_MS : 0;
let started = false;
const start = () => {
  if (started) return;
  started = true;
  hydrate();
};
requestAnimationFrame(() => setTimeout(start, delay));
// Background tabs get no frames.
setTimeout(start, delay + 400);
