// "YT-Suche": search field (prefilled with the category title by the panel state)
// plus the result list. Without an API key it shows a hint and a plain YouTube link.
import { useYoutubeSearch } from "../../hooks/useYoutubeSearch";
import { hasYoutubeApiKey, youtubeSearchUrl, type YoutubeVideo } from "../../services/youtubeApi";
import YoutubeSearchInput from "./YoutubeSearchInput";
import YoutubeVideoList from "./YoutubeVideoList";

interface Props {
  term: string;
  onTermChange: (term: string) => void;
  canAdd: boolean;
  onAdd: (video: YoutubeVideo) => void;
  onUsed: (video: YoutubeVideo) => void;
}

export default function YoutubeSearchTab({ term, onTermChange, ...list }: Props) {
  const { results, loading, error } = useYoutubeSearch(term);
  const query = term.trim();

  return (
    <>
      <YoutubeSearchInput value={term} onChange={onTermChange} placeholder="Suchen…" />
      <div className="mt-3">
        {!hasYoutubeApiKey && <NoKeyHint query={query} />}
        {hasYoutubeApiKey && loading && <p className="text-xs text-neutral-400">Sucht…</p>}
        {error && <p className="text-xs text-red-400">{error}</p>}
        {hasYoutubeApiKey && !loading && !error && query && results.length === 0 && (
          <p className="text-xs text-neutral-500">Keine Ergebnisse.</p>
        )}
        <YoutubeVideoList videos={results} {...list} />
      </div>
    </>
  );
}

function NoKeyHint({ query }: { query: string }) {
  return (
    <div className="space-y-2 text-xs text-neutral-400">
      <p>Die YouTube-Suche ist nicht konfiguriert (kein API-Schlüssel).</p>
      {query && (
        <a
          href={youtubeSearchUrl(query)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-400 underline hover:text-red-300"
        >
          Auf YouTube suchen
        </a>
      )}
    </div>
  );
}
