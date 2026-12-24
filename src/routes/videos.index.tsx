import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/videos/copy-button";
import { VideosShell } from "@/components/videos/shell";
import { Socials } from "@/components/videos/social";
import { seoUrl } from "@/config/seo";
import { profile } from "@/data/site";
import { isLive, videoNumber, videos } from "@/data/videos";
import videosCss from "@/videos.css?url";

const title = "لينكات الفيديوهات | أحمد خالد";
const description = "الأدوات واللينكات والحلول اللي اتكلمت عنها في كل فيديو، في مكان واحد.";

export const Route = createFileRoute("/videos/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: seoUrl("/videos") },
      { property: "og:image", content: seoUrl("/images/videos-og.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: seoUrl("/images/videos-og.jpg") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: videosCss },
      { rel: "canonical", href: seoUrl("/videos") },
    ],
  }),
  component: VideosIndex,
});

/** Rows that fit in the closed list. */
const FITS = 4;
const whatsapp = `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`;

function VideosIndex() {
  const [open, setOpen] = useState(false);
  const live = videos.filter(isLive).sort((a, b) => b.opensAt.localeCompare(a.opensAt));
  const long = live.length > FITS;
  return (
    <VideosShell>
      <div className="v-bento">
        <header className="v-tile v-me">
          <img src="/images/ahmed-khaled-links.webp" width={900} height={900} alt="" />
          <div>
            <h1>أحمد خالد</h1>
            <p>مهندس برمجيات</p>
            <small dir="ltr">{profile.instagram.handle}</small>
          </div>
        </header>
        <Socials />
        <div className="v-side">
          <section className="v-tile v-list" data-closed={(long && !open) || undefined}>
            <div className="v-list__in">
              <div className="v-list__head">
                <h2>لينكات الفيديوهات</h2>
                <small>حاجة كل فيديو</small>
              </div>
              <ul>
                {live.map((video, index) => (
                  <li key={video.slug}>
                    <Link
                      to="/videos/$slug"
                      params={{ slug: video.slug }}
                      onFocus={() => index >= FITS && setOpen(true)}
                    >
                      <span>
                        <b>{video.title}</b>
                        <small>{video.lead}</small>
                      </span>
                      <span className="v-number" dir="ltr">
                        <i>#{videoNumber(video.slug)}</i>
                        <ArrowLeft aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="v-list__foot">
                {long ? (
                  <>
                    <span>
                      <b>{live.length}</b> فيديو لحد دلوقتي
                    </span>
                    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
                      {open ? "شوف أقل" : "شوف الكل"}
                      <ArrowDown aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <span>كل فيديو جديد بينزل، لينكاته بتظهر هنا.</span>
                )}
              </div>
            </div>
          </section>
          <section className="v-tile v-talk">
            <h2>عندك فكرة أو سؤال؟</h2>
            <p>ابعتلي على واتساب وهرد عليك بنفسي.</p>
            <a className="v-mail" href={`mailto:${profile.email}`} dir="ltr">
              {profile.email.toLowerCase()}
            </a>
            <div className="v-actions">
              <a className="v-button" href={whatsapp} target="_blank" rel="noreferrer">
                كلّمني على واتساب
                <span aria-hidden="true">↗</span>
              </a>
              <CopyButton text={profile.email} label="انسخ الإيميل" />
            </div>
          </section>
        </div>
        <section className="v-tile v-hire">
          <div>
            <h2>اشتغل معايا</h2>
            <p>بصمّم وأبرمج مواقع وتطبيقات، من الفكرة لحد ما تشتغل.</p>
          </div>
          <div className="v-hire__links" dir="ltr">
            <a href={profile.linkedin.url} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="/">portfolio ↗</a>
          </div>
        </section>
      </div>
    </VideosShell>
  );
}
