import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/cinema/logo";
import { seoUrl } from "@/config/seo";
import { Pixels } from "./pixels";

/** Frame shared by the pages under /videos: Arabic only, and separate from the portfolio page. */
export function VideosShell({ children }: { children: ReactNode }) {
  return (
    <div className="videos" lang="ar" dir="rtl">
      <a className="skip-link" href="#main">
        تخطي إلى المحتوى
      </a>
      <header className="v-top">
        <Link to="/videos" dir="ltr">
          {seoUrl("/videos").replace("https://", "")}
        </Link>
        <a href="/" aria-label="أحمد خالد، الموقع الرئيسي">
          <Logo />
        </a>
      </header>
      <main id="main">{children}</main>
      <Pixels />
    </div>
  );
}
