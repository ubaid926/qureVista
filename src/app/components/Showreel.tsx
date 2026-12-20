import ShowreelContent from "./ShowreelContent";
import { getVideoObject, getYouTubeEmbedUrl, videoConfig } from "./showreelConfig";

export default function Showreel() {
  if (!videoConfig.enabled) return null;

  const embedUrl = getYouTubeEmbedUrl(videoConfig.youtubeUrl);
  const videoObject = getVideoObject(videoConfig, embedUrl);

  return (
    <>
      <ShowreelContent
        embedUrl={embedUrl}
        thumbnailPath={videoConfig.metadata.thumbnailPath}
        videoTitle={videoConfig.metadata.name}
        details={embedUrl ? videoConfig.details : null}
      />
      {videoObject && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(videoObject).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </>
  );
}
