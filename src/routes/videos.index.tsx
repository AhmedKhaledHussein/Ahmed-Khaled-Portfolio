import { Link, createFileRoute } from "@tanstack/react-router";
import { VideosShell } from "@/components/videos/shell";
import { seoUrl } from "@/config/seo";
import { isLive, videoCover, videos } from "@/data/videos";
import videosCss from "@/videos.css?url";

const title = "حاجة الفيديوهات | أحمد خالد";
const description = "الأدوات واللينكات والحلول اللي اتكلمت عنها في كل فيديو، في مكان واحد.";

export const Route = createFileRoute("/videos/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: seoUrl("/videos") },
      { property: "og:image", content: seoUrl("/images/og-preview.png") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: videosCss },
      { rel: "canonical", href: seoUrl("/videos") },
    ],
  }),
  component: VideosIndex,
});

function VideosIndex() {
  const live = videos.filter(isLive);
  return (
    <VideosShell>
      <div className="v-head">
        <h1>كل اللي وعدتك بيه في الفيديوهات</h1>
        <p>
          {live.length
            ? "اختار الفيديو اللي شفته، وهتلاقي أدواته ولينكاته وخطواته."
            : "أول فيديو نازل قريب، وحاجته هتبقى هنا."}
        </p>
      </div>
      <ul className="v-grid">
        {live.map((video, index) => (
          <li key={video.slug}>
            <Link to="/videos/$slug" params={{ slug: video.slug }}>
              <img
                src={videoCover(video.slug)}
                width={720}
                height={1280}
                alt=""
                loading={index < 2 ? "eager" : "lazy"}
              />
              <b>{video.title}</b>
            </Link>
          </li>
        ))}
      </ul>
    </VideosShell>
  );
}
