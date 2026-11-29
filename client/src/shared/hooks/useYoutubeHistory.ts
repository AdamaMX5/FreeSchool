// Local FreeSchool watch history (localStorage). YouTube's Data API does not expose a
// user's real watch history, so this records videos the user opened, copied or added
// through the YouTube panel. Newest first, deduplicated by video id, capped.
import { useCallback, useState } from "react";
import type { YoutubeVideo } from "../services/youtubeApi";
import { readJson, writeJson } from "../utils/storage";
import { youtubeId } from "../utils/video";

const KEY = "freeschool.youtubeHistory";
const MAX_ENTRIES = 100;

function load(): YoutubeVideo[] {
  const raw = readJson(KEY);
  if (!Array.isArray(raw)) return [];
  const valid: YoutubeVideo[] = [];
  for (const e of raw) {
    const id = typeof e?.id === "string" ? youtubeId(e.id) : null;
    if (id && typeof e.title === "string") valid.push({ id, title: e.title.slice(0, 300) });
  }
  return valid.slice(0, MAX_ENTRIES);
}

export function useYoutubeHistory() {
  const [history, setHistory] = useState<YoutubeVideo[]>(load);

  const record = useCallback((video: YoutubeVideo) => {
    setHistory((prev) => {
      const next = [video, ...prev.filter((v) => v.id !== video.id)].slice(0, MAX_ENTRIES);
      writeJson(KEY, next);
      return next;
    });
  }, []);

  return { history, record };
}
