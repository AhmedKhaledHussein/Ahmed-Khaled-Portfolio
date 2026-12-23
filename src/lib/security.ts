/**
 * Browser protections sent with every page.
 *
 * Scripts run only from this site, or inline with the nonce made for that one response, so
 * markup that slips into a page cannot execute. General headers for all files, pictures
 * included, are in nitro.config.ts.
 */

/** Lovable shows the site inside its editor; nobody else may put it in a frame. */
const FRAMES = "'self' https://lovable.dev https://*.lovable.dev";

const policy = (scripts: string) =>
  [
    "default-src 'self'",
    `script-src ${scripts}`,
    // React writes style attributes, which a nonce cannot cover.
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    `frame-ancestors ${FRAMES}`,
    "upgrade-insecure-requests",
  ].join("; ");

export const createNonce = () => crypto.randomUUID().replaceAll("-", "");

export const pagePolicy = (nonce: string) => policy(`'self' 'nonce-${nonce}'`);

/** The stand-alone error page is fixed text with two tiny inline scripts and no visitor input. */
export const errorPagePolicy = policy("'unsafe-inline'");
