// Add a video picked in the YouTube panel: to the single currently open lesson (as a
// new content), otherwise as the first content of a new lesson.
import type { Category } from "../../types";
import { youtubeShortUrl, type YoutubeVideo } from "../../services/youtubeApi";
import ContentEditModal from "../ContentEditModal";
import LessonEditModal from "../LessonEditModal";

interface Props {
  video: YoutubeVideo;
  category: Category;
  /** Lesson whose popover is currently open, if exactly one is. */
  openLessonId?: string;
  defaultPosition: { x: number; y: number };
  defaultOrder: string;
  onClose: () => void;
  onLessonCreated: () => void;
  onContentAdded: () => void;
}

export default function AddVideoDialog(props: Props) {
  const { video, category, openLessonId, onClose } = props;
  const url = youtubeShortUrl(video.id);

  if (openLessonId) {
    return (
      <ContentEditModal
        mode="create"
        lessonId={openLessonId}
        initialYoutube={url}
        onClose={onClose}
        onSaved={props.onContentAdded}
      />
    );
  }
  return (
    <LessonEditModal
      mode="create"
      category={category}
      defaultPosition={props.defaultPosition}
      defaultOrder={props.defaultOrder}
      initialYoutube={url}
      onClose={onClose}
      onSaved={props.onLessonCreated}
    />
  );
}
