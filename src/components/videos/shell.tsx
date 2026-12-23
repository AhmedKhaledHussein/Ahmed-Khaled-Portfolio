import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/cinema/logo";
import { profile } from "@/data/site";

/** Frame shared by the pages under /videos: Arabic only, and separate from the portfolio page. */
export function VideosShell({ children }: { children: ReactNode }) {
  return (
    <div className="videos" lang="ar" dir="rtl">
      <a className="skip-link" href="#main">
        تخطي إلى المحتوى
      </a>
      <header className="v-top">
        <a href="/" aria-label="أحمد خالد، الموقع الرئيسي">
          <Logo />
          <b>أحمد خالد</b>
        </a>
        <Link to="/videos">كل الفيديوهات</Link>
      </header>
      <main id="main">{children}</main>
      <footer className="v-end">
        <div>
          <p className="v-end__title">تابعني للمزيد</p>
          <p>كل فيديو جديد، حاجته بتنزل هنا.</p>
        </div>
        <div className="v-end__links">
          <a className="v-button" href={profile.instagram.url} target="_blank" rel="noreferrer">
            تابعني على Instagram
          </a>
          <a className="v-link" href="/">
            شوف شغلي
          </a>
        </div>
      </footer>
    </div>
  );
}
