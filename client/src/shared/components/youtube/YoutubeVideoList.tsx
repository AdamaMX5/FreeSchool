import type { YoutubeVideo } from "../../services/youtubeApi";
import YoutubeVideoItem from "./YoutubeVideoItem";

interface Props {
  videos: YoutubeVideo[];
  canAdd: boolean;
  onAdd: (video: YoutubeVideo) => void;
  onUsed: (video: YoutubeVideo) => void;
}

export default function YoutubeVideoList({ videos, ...rest }: Props) {
  return (
    <ul className="space-y-4">
      {videos.map((v) => (
        <YoutubeVideoItem key={v.id} video={v} {...rest} />
      ))}
    </ul>
  );
}
