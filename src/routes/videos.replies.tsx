import { Link, createFileRoute } from "@tanstack/react-router";
import { CopyButton } from "@/components/videos/copy-button";
import { VideosShell } from "@/components/videos/shell";
import { seoUrl } from "@/config/seo";
import { isLive, videoCover, videoPath, videos } from "@/data/videos";
import videosCss from "@/videos.css?url";

/** Ahmed's own page: what to send for each video. Unlisted, but not protected by a password. */
export const Route = createFileRoute("/videos/replies")({
  head: () => ({
    meta: [{ title: "رسايل الرد | أحمد خالد" }, { name: "robots", content: "noindex, nofollow" }],
    links: [{ rel: "stylesheet", href: videosCss }],
  }),
  component: Replies,
});

const opening = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Cairo",
});

const COMMENT = "بعتلك كل حاجة على الخاص 👌 لو مش ظاهرة، بص في طلبات الرسايل.";
const COMMENT_BIO = "كل حاجة في لينك البايو 👌 افتح صفحة الفيديوهات واختار الفيديو ده.";

function Replies() {
  const all = seoUrl("/videos");
  return (
    <VideosShell>
      <div className="v-head">
        <h1>رسايل الرد</h1>
        <p>شوف الكلمة اللي اتكتبت في الكومنت، وانسخ الرسالة بتاعتها وابعتها.</p>
      </div>
      <ul className="v-replies">
        {videos.map((video) => {
          const link = seoUrl(videoPath(video.slug));
          const message = video.message.replace("{link}", link);
          return (
            <li key={video.slug}>
              <img src={videoCover(video.slug)} width={720} height={1280} alt="" />
              <div>
                <h2>«{video.keyword}»</h2>
                <p className="v-body">{video.title}</p>
                <p className="v-message">{message}</p>
                <div className="v-actions">
                  <CopyButton text={message} label="انسخ الرسالة" strong />
                  <CopyButton text={link} label="انسخ اللينك بس" />
                  {isLive(video) ? (
                    <Link className="v-link" to="/videos/$slug" params={{ slug: video.slug }}>
                      افتح الصفحة
                    </Link>
                  ) : null}
                </div>
                {isLive(video) ? null : (
                  <p className="v-closed">
                    اللينك هيفتح لوحده {opening.format(new Date(video.opensAt))}، فماتبعتوش قبلها.
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <section className="v-block">
        <h2>ردود الكومنتات</h2>
        <dl className="v-lines">
          <div>
            <dt>بعد ما تبعت الرسالة</dt>
            <dd>{COMMENT}</dd>
            <CopyButton text={COMMENT} label="انسخ" />
          </div>
          <div>
            <dt>لو الرسالة مش راضية تتبعت</dt>
            <dd>{COMMENT_BIO}</dd>
            <CopyButton text={COMMENT_BIO} label="انسخ" />
          </div>
          <div>
            <dt>لينك البايو</dt>
            <dd dir="ltr">{all}</dd>
            <CopyButton text={all} label="انسخ" />
          </div>
        </dl>
      </section>
    </VideosShell>
  );
}
