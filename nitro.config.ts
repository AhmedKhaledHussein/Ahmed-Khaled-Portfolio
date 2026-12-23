import { defineConfig } from "nitro";

/**
 * Sent with every response, static files included. The script policy is in src/lib/security.ts,
 * and Vercel adds the HTTPS-only header itself.
 */
export default defineConfig({
  routeRules: {
    "/**": {
      headers: {
        "x-content-type-options": "nosniff",
        "x-frame-options": "SAMEORIGIN",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy":
          "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
        "cross-origin-opener-policy": "same-origin-allow-popups",
      },
    },
  },
});
