// Renders the YouTube embed only once the placeholder has scrolled near the viewport,
// so a long result list doesn't load ten players at once. Uses the privacy-enhanced
// nocookie domain; the id is validated before building the URL.
import { useContext, useEffect, useRef, useState } from "react";
import { YoutubeScrollRootContext } from "./YoutubeScrollRootContext";
import { youtubeId } from "../../utils/video";

export default function LazyYoutubeIframe({ videoId, title }: { videoId: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const root = useContext(YoutubeScrollRootContext);
  const id = youtubeId(videoId);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setVisible(true);
      },
      { root, rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, root]);

  return (
    <div ref={ref} className="aspect-video w-full overflow-hidden rounded bg-neutral-900">
      {visible && id && (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
