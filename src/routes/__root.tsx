import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouter,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/hooks/use-theme";
import { Intro } from "@/components/cinema/intro";
import { bootScript, fallbackStyles } from "@/lib/boot";

function NotFoundComponent() {
  return (
    <main className="error-page" dir="rtl" lang="ar">
      <p className="error-page__eyebrow">404</p>
      <h1>الصفحة غير موجودة</h1>
      <p>الرابط الذي فتحته غير متاح أو تم نقله.</p>
      <Link to="/">العودة إلى الصفحة الرئيسية</Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <main className="error-page" dir="rtl" lang="ar">
      <p className="error-page__eyebrow">تعذر التحميل</p>
      <h1>حدث خطأ في الصفحة</h1>
      <p>يمكنك تحديث الصفحة أو العودة إلى الصفحة الرئيسية.</p>
      <div className="error-page__actions">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          حاول مرة أخرى
        </button>
        <Link to="/">الصفحة الرئيسية</Link>
      </div>
    </main>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/brand-ak.svg" },
      { rel: "apple-touch-icon", type: "image/png", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const nonce = useRouter().options.ssr?.nonce;
  return (
    <html lang="ar" dir="rtl" data-theme="dark" className="dark" suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: bootScript() }}
        />
        <noscript>
          {fallbackStyles.map((href) => (
            <link rel="stylesheet" href={href} key={href} />
          ))}
        </noscript>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <ThemeProvider>
      <Intro />
      <Outlet />
    </ThemeProvider>
  );
}
