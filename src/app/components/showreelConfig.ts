import { siteUrl } from "../seo";

export type VideoDetails =
  | { transcript: string }
  | { summary: readonly [string, string, string, string?] };

type VideoConfig = {
  enabled: boolean;
  youtubeUrl: string;
  metadata: {
    name: string;
    description: string;
    thumbnailPath: string;
    uploadDate: string;
    duration: string;
  };
  details: VideoDetails | null;
};

export const videoConfig: VideoConfig = {
  enabled: true,
  youtubeUrl: "",
  metadata: {
    name: "How Qure Vista Creates Brand Identities - Graphic Design Process",
    description: `Discover how Qure Vista, a UK graphic design agency, creates logos, branding, packaging and social media designs. Get a free design quote.`,
    thumbnailPath: "/graphic-design-process-video.webp",
    uploadDate: "", // YYYY-MM-DD
    duration: "", // ISO 8601 duration
  },
  details: null,
};

export function getYouTubeEmbedUrl(youtubeUrl: string) {
  const url = URL.parse(youtubeUrl);
  if (!url || !["https:", "http:"].includes(url.protocol)) return null;

  const [, path, segment] = url.pathname.split("/");
  let videoId: string | null | undefined;

  if (url.hostname === "youtu.be") {
    videoId = path;
  } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
    if (path === "watch") videoId = url.searchParams.get("v");
    if (["embed", "shorts", "live"].includes(path)) videoId = segment;
  }

  return videoId && /^[\w-]{11}$/.test(videoId)
    ? `https://www.youtube-nocookie.com/embed/${videoId}`
    : null;
}

export function getVideoObject(config: VideoConfig, embedUrl: string | null) {
  const { name, description, thumbnailPath, uploadDate, duration } = config.metadata;
  const timestamp = Date.parse(uploadDate);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(uploadDate) &&
    Number.isFinite(timestamp) && new Date(timestamp).toISOString().startsWith(uploadDate);
  const validDuration = /^PT(?=\d)(?:\d+H)?(?:\d+M)?(?:\d+S)?$/.test(duration) && /[1-9]/.test(duration);

  if (!siteUrl || !config.enabled || !embedUrl || !validDate || !validDuration) return null;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: new URL(thumbnailPath, siteUrl).href,
    uploadDate,
    duration,
    embedUrl,
  };
}
