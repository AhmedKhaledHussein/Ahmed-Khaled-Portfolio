import { getGlobalStartContext } from "@tanstack/react-start";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

/** Set for each page by the policy middleware in src/start.ts; absent in the browser. */
const pageNonce = () => {
  if (!import.meta.env.SSR) return undefined;
  const context = getGlobalStartContext() as { nonce?: string } | undefined;
  return context?.nonce;
};

export const getRouter = () => {
  const nonce = pageNonce();
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    ...(nonce ? { ssr: { nonce } } : {}),
  });
};
