// "YT-Verlauf": local FreeSchool history with its own filter field. YouTube does not
// expose the personal watch history through its API, hence the explanatory note.
import { useState } from "react";
import type { YoutubeVideo } from "../../services/youtubeApi";
import YoutubeSearchInput from "./YoutubeSearchInput";
import YoutubeVideoList from "./YoutubeVideoList";

interface Props {
  history: YoutubeVideo[];
  canAdd: boolean;
  onAdd: (video: YoutubeVideo) => void;
  onUsed: (video: YoutubeVideo) => void;
}

export default function YoutubeHistoryTab({ history, ...list }: Props) {
  const [filter, setFilter] = useState("");
  const q = filter.trim().toLowerCase();
  const shown = q ? history.filter((v) => v.title.toLowerCase().includes(q)) : history;

  return (
    <>
      <YoutubeSearchInput value={filter} onChange={setFilter} placeholder="Verlauf durchsuchen…" />
      <p className="mt-2 text-[11px] leading-snug text-neutral-500">
        YouTube stellt den persönlichen Wiedergabeverlauf leider nicht über seine Schnittstelle bereit. Hier siehst du die Videos, die du in der Freischule angesehen oder verwendet hast.
      </p>
      <div className="mt-3">
        {shown.length === 0 && <p className="text-xs text-neutral-500">Keine Videos im Verlauf.</p>}
        <YoutubeVideoList videos={shown} {...list} />
      </div>
    </>
  );
}
