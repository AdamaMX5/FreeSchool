// YouTube Data API v3 search (search.list) straight from the browser. The key is a
// referrer-restricted browser key (VITE_YOUTUBE_API_KEY). Titles arrive HTML-escaped
// and are decoded to plain text — callers must render them as text only.
import { YOUTUBE_API_KEY } from "../config";
import { youtubeId } from "../utils/video";

export interface YoutubeVideo {
  id: string;
  title: string;
}

const SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

/** Decode HTML entities without ever parsing markup into the live document. */
export function decodeEntities(text: string): string {
  const doc = new DOMParser().parseFromString(text, "text/html");
  return doc.documentElement.textContent ?? "";
}

export function youtubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export const youtubeShortUrl = (id: string) => `https://youtu.be/${id}`;
export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const hasYoutubeApiKey = YOUTUBE_API_KEY !== "";

function toVideo(item: unknown): YoutubeVideo | null {
  const it = item as { id?: { videoId?: unknown }; snippet?: { title?: unknown } };
  const rawId = it?.id?.videoId;
  const title = it?.snippet?.title;
  if (typeof rawId !== "string" || typeof title !== "string") return null;
  const id = youtubeId(rawId);
  return id ? { id, title: decodeEntities(title) } : null;
}

export async function searchVideos(query: string, signal: AbortSignal): Promise<YoutubeVideo[]> {
  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    maxResults: "10",
    q: query,
    relevanceLanguage: "de",
    safeSearch: "strict",
    key: YOUTUBE_API_KEY,
  });
  const res = await fetch(`${SEARCH_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`YouTube-Suche fehlgeschlagen (${res.status})`);
  const data: unknown = await res.json();
  const items = (data as { items?: unknown })?.items;
  if (!Array.isArray(items)) return [];
  return items.map(toVideo).filter((v): v is YoutubeVideo => v !== null);
}
