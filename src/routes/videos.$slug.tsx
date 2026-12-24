import { createFileRoute, notFound } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Block } from "@/components/videos/blocks";
import { VideosShell } from "@/components/videos/shell";
import { seoUrl } from "@/config/seo";
import { findVideo, videoCover, videoPath, videoPdf, videoPreview } from "@/data/videos";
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
  return (
    <VideosShell>
      <article className="v-page">
        <div className="v-head">
          <h1>{video.title}</h1>
          <p>{video.lead}</p>
          {video.pdf ? (
            <a
              className="v-button v-pdf"
              href={videoPdf(video.slug)}
              download={`ahmed-khaled-${video.slug}.pdf`}
            >
              <Download aria-hidden="true" />
              نزّل الـ PDF
            </a>
          ) : null}
          {video.watch ? (
            <a className="v-link" href={video.watch} target="_blank" rel="noreferrer">
              شوف الفيديو
            </a>
          ) : null}
        </div>
        <img
          className="v-cover"
          src={videoCover(video.slug)}
          width={720}
          height={1280}
          alt={`غلاف فيديو ${video.title}`}
        />
        <div className="v-blocks">
          {video.blocks.map((block) => (
            <Block block={block} key={block.title} />
          ))}
        </div>
      </article>
    </VideosShell>
  );
}
