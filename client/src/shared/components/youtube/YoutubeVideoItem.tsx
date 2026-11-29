// One video in the panel: title (links to YouTube), lazy embed, action row.
import { youtubeWatchUrl, type YoutubeVideo } from "../../services/youtubeApi";
import LazyYoutubeIframe from "./LazyYoutubeIframe";
import YoutubeVideoActions from "./YoutubeVideoActions";

interface Props {
  video: YoutubeVideo;
  canAdd: boolean;
  onAdd: (video: YoutubeVideo) => void;
  onUsed: (video: YoutubeVideo) => void;
}

export default function YoutubeVideoItem({ video, canAdd, onAdd, onUsed }: Props) {
  return (
    <li className="space-y-1">
      <a
        href={youtubeWatchUrl(video.id)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onUsed(video)}
        className="block text-xs font-semibold leading-tight text-neutral-100 hover:text-red-400"
      >
        {video.title}
      </a>
      <LazyYoutubeIframe videoId={video.id} title={video.title} />
      <YoutubeVideoActions video={video} canAdd={canAdd} onAdd={onAdd} onUsed={onUsed} />
    </li>
  );
}
