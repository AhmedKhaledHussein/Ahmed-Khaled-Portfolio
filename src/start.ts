import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { createNonce, errorPagePolicy, pagePolicy } from "./lib/security";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "content-security-policy": errorPagePolicy,
      },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

// A fresh nonce per page. The router reads it (src/router.tsx) and stamps every script with it.
// Development is left alone, since its tooling injects scripts of its own.
const policyMiddleware = createMiddleware().server(async ({ next }) => {
  if (!import.meta.env.PROD) return next();
  const nonce = createNonce();
  const result = await next({ context: { nonce } });
  const headers = result.response.headers;
  if (headers.get("content-type")?.includes("text/html") && !headers.has("content-security-policy"))
    headers.set("content-security-policy", pagePolicy(nonce));
  return result;
});

export const startInstance = createStart(() => ({
  requestMiddleware: [policyMiddleware, errorMiddleware, csrfMiddleware],
}));
