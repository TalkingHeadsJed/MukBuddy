import { Helmet } from "react-helmet-async";

// Law 9 (seo-operator-mukbuddy, 2026-11-29): one 4+ minute YouTube video on the
// homepage that answers the buyer question, plus its VideoObject node.
// youtube-nocookie.com is already allowed by frame-src in deploy/htaccess.template.
const YT_ID = "ylEdUGT4G6o";
const YT_TITLE =
  "16 Gallon Shop Vac Bags: The Reusable One-Time Alternative (Muk Buddy, 2026)";

const videoLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: YT_TITLE,
  description:
    "A 4:50 walkthrough of 16 gallon shop vac bags and the reusable one-time alternative, Muk Buddy.",
  thumbnailUrl: `https://i.ytimg.com/vi/${YT_ID}/maxresdefault.jpg`,
  uploadDate: "2026-11-23",
  duration: "PT4M50S",
  embedUrl: `https://www.youtube-nocookie.com/embed/${YT_ID}`,
  contentUrl: `https://www.youtube.com/watch?v=${YT_ID}`,
};

export default function VideoExplainer() {
  return (
    <section
      id="video"
      data-testid="video-explainer-section"
      className="relative bg-cream py-12 sm:py-16"
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(videoLd)}</script>
      </Helmet>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-bowlby text-2xl sm:text-3xl lg:text-4xl leading-tight text-ink">
          {YT_TITLE}
        </h2>
        <div className="mt-6 relative aspect-video border-4 border-ink shadow-brutal bg-ink overflow-hidden">
          <iframe
            data-testid="video-explainer-iframe"
            src={`https://www.youtube-nocookie.com/embed/${YT_ID}?rel=0`}
            title={YT_TITLE}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
