import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Video previews",
  description:
    "Watch sample video previews from the CamSession creator community.",
  path: "/videos.html",
});
const videos = [
  {
    src: "/image/Video/122180823aca07c2419fb552e0559b41.mp4",
    title: "A moment to unwind",
    description:
      "A short prerecorded sample clip from the CamSession media preview.",
  },
  {
    src: "/image/Video/bbf517c49ff05b21f6e87110d35fefbf_720w.mp4",
    title: "Creator spotlight",
    description:
      "Meet the style and personality of a sample CamSession creator.",
  },
  {
    src: "/image/Video/de7b1e7d801deed85a48876b75879456_720w.mp4",
    title: "A little everyday joy",
    description: "A prerecorded clip from the CamSession video library.",
  },
];
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">CAMSESSION WATCH</div>
          <h1 className="page-title">Video previews</h1>
          <p className="muted">
            A few sample moments from the creator community. These clips are
            prerecorded, not live.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="cards">
          {videos.map((video, index) => (
            <article className="tile" key={video.src}>
              <video
                className="video-player"
                controls
                preload="metadata"
                playsInline
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support video playback.
              </video>
              <div className="eyebrow">
                PREVIEW {String(index + 1).padStart(2, "0")}
              </div>
              <h3>{video.title}</h3>
              <p className="muted">{video.description}</p>
            </article>
          ))}
        </div>
        <p className="notice">
          These files are static sample videos. No webcam broadcast or live room
          is connected to this preview.
        </p>
      </section>
    </>
  );
}
