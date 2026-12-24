import { Link, createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Download, X } from "lucide-react";
import { useEffect } from "react";
import { Block } from "@/components/videos/blocks";
import { CopyButton } from "@/components/videos/copy-button";
import { VideosShell } from "@/components/videos/shell";
import { seoUrl } from "@/config/seo";
import {
  findVideo,
  videoLink,
  videoNumber,
  videoPath,
  videoPdf,
  videoPreview,
} from "@/data/videos";
import videosCss from "@/videos.css?url";

export const Route = createFileRoute("/videos/$slug")({
  loader: ({ params }) => {
    const video = findVideo(params.slug);
    if (!video) throw notFound();
    return video;
  },
  head: ({ loaderData: video }) => ({
    meta: video
      ? [
          { title: `${video.title} | أحمد خالد` },
          { name: "description", content: video.lead },
          { property: "og:title", content: video.title },
          { property: "og:description", content: video.lead },
          { property: "og:type", content: "article" },
          { property: "og:url", content: seoUrl(videoPath(video.slug)) },
          { property: "og:image", content: seoUrl(videoPreview(video.slug)) },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
    links: [
      { rel: "stylesheet", href: videosCss },
      ...(video ? [{ rel: "canonical", href: seoUrl(videoPath(video.slug)) }] : []),
    ],
  }),
  component: VideoPage,
});

function VideoPage() {
  const video = Route.useLoaderData();
  const navigate = useNavigate();
  const link = videoLink(video);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") navigate({ to: "/videos" });
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [navigate]);
  return (
    <VideosShell>
      <article className="v-panel" tabIndex={0} aria-label={video.title} key={video.slug}>
        <nav className="v-crumbs" aria-label="مكانك في الصفحات">
          <Link to="/videos">كل اللينكات</Link>
          <ChevronLeft aria-hidden="true" />
          <span aria-current="page">
            فيديو <i dir="ltr">#{videoNumber(video.slug)}</i>
          </span>
          <Link className="v-close" to="/videos">
            اقفل
            <X aria-hidden="true" />
          </Link>
        </nav>
        <header className="v-hero">
          <div>
            <h1>{video.title}</h1>
            <p>{video.lead}</p>
          </div>
          <div className="v-actions">
            {video.pdf ? (
              <a
                className="v-button"
                href={videoPdf(video.slug)}
                download={`ahmed-khaled-${video.slug}.pdf`}
              >
                <Download aria-hidden="true" />
                نزّل الـ PDF
              </a>
            ) : link ? (
              <a className="v-button" href={link.url} target="_blank" rel="noreferrer">
                افتح {link.name}
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {video.watch ? (
              <a className="v-link" href={video.watch} target="_blank" rel="noreferrer">
                شوف الفيديو
              </a>
            ) : null}
            <CopyButton text={seoUrl(videoPath(video.slug))} label="انسخ لينك الصفحة" />
          </div>
        </header>
        {video.blocks.map((block) => (
          <Block block={block} key={block.title} />
        ))}
      </article>
    </VideosShell>
  );
}
