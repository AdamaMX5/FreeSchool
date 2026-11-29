// Debounced YouTube search for the panel. Aborts stale
// requests and keeps an in-memory per-query cache so re-renders/re-opens don't burn quota.
import { useEffect, useState } from "react";
import { hasYoutubeApiKey, searchVideos, type YoutubeVideo } from "../services/youtubeApi";
import { errMessage } from "../utils/errors";

const DEBOUNCE_MS = 500;
const MAX_CACHE = 50;
const cache = new Map<string, YoutubeVideo[]>();

function cacheResult(query: string, videos: YoutubeVideo[]) {
  cache.set(query, videos);
  if (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value as string);
}

export function useYoutubeSearch(term: string) {
  const query = term.trim();
  const [results, setResults] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    if (!hasYoutubeApiKey || !query) {
      setResults([]);
      setLoading(false);
      return;
    }
    const cached = cache.get(query);
    if (cached) {
      setResults(cached);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const timer = setTimeout(() => {
      searchVideos(query, controller.signal)
        .then((videos) => {
          if (controller.signal.aborted) return;
          cacheResult(query, videos);
          setResults(videos);
          setLoading(false);
        })
        .catch((e) => {
          if (controller.signal.aborted) return;
          setError(errMessage(e));
          setLoading(false);
        });
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { results, loading, error };
}
