// Per-video action row: add to lesson (admins/moderators) and copy short link.
// Further actions can be appended as additional buttons here.
import { useEffect, useRef, useState } from "react";
import { youtubeShortUrl, type YoutubeVideo } from "../../services/youtubeApi";

const BTN = "rounded p-1 text-neutral-300 hover:bg-neutral-700 hover:text-white";

interface Props {
  video: YoutubeVideo;
  canAdd: boolean;
  onAdd: (video: YoutubeVideo) => void;
  /** Called when the user actively used the video (add/copy) — feeds the history. */
  onUsed: (video: YoutubeVideo) => void;
}

export default function YoutubeVideoActions({ video, canAdd, onAdd, onUsed }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(youtubeShortUrl(video.id));
    } catch {
      return; // clipboard not permitted — stay silent
    }
    onUsed(video);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  function add() {
    onUsed(video);
    onAdd(video);
  }

  return (
    <div className="flex items-center gap-1">
      {canAdd && (
        <button onClick={add} className={BTN} title="Als Lektion/Inhalt hinzufügen" aria-label="Hinzufügen">
          ＋
        </button>
      )}
      <button onClick={copyLink} className={BTN} title="Kurzlink kopieren" aria-label="Link kopieren">
        ⧉
      </button>
      {copied && <span className="text-xs text-green-400">Kopiert</span>}
    </div>
  );
}
