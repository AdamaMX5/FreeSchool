// Right-hand YouTube dock for the category view: an edge flag plus a 200 px panel with
// a mode dropdown (search / history). Its state is persisted independent of the
// category (see useYoutubePanelState). The panel body is only mounted while visible,
// so no searches run (and no iframes load) while it is closed.
import { useState } from "react";
import type { Category } from "../../types";
import { useYoutubePanelState } from "../../hooks/useYoutubePanelState";
import { useYoutubeHistory } from "../../hooks/useYoutubeHistory";
import type { YoutubeVideo } from "../../services/youtubeApi";
import { YoutubeScrollRootContext } from "./YoutubeScrollRootContext";
import YoutubeFlag from "./YoutubeFlag";
import YoutubeModeDropdown from "./YoutubeModeDropdown";
import YoutubeSearchTab from "./YoutubeSearchTab";
import YoutubeHistoryTab from "./YoutubeHistoryTab";

export const YOUTUBE_PANEL_WIDTH = 200;

interface Props {
  category: Category;
  canAdd: boolean;
  /** Add the video to a lesson (the host decides new lesson vs. open lesson). */
  onAddVideo: (video: YoutubeVideo) => void;
}

export default function YoutubePanel({ category, canAdd, onAddVideo }: Props) {
  const panel = useYoutubePanelState(category.id, category.name);
  const { history, record } = useYoutubeHistory();
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null);
  const list = { canAdd, onAdd: onAddVideo, onUsed: record };

  return (
    <aside
      className="relative h-full shrink-0 border-l border-neutral-700 bg-neutral-900"
      style={{ width: panel.visible ? YOUTUBE_PANEL_WIDTH : 0, borderLeftWidth: panel.visible ? 1 : 0 }}
    >
      <YoutubeFlag open={panel.visible} onClick={panel.toggleVisible} />
      {panel.visible && (
        <div className="flex h-full flex-col p-2">
          <div className="mb-2 shrink-0">
            <YoutubeModeDropdown value={panel.tab} onChange={panel.setTab} />
          </div>
          <div ref={setScrollRoot} className="scrollbar-hide min-h-0 flex-1 overflow-y-auto">
            <YoutubeScrollRootContext.Provider value={scrollRoot}>
              {panel.tab === "search" ? (
                <YoutubeSearchTab term={panel.term} onTermChange={panel.setTerm} {...list} />
              ) : (
                <YoutubeHistoryTab history={history} {...list} />
              )}
            </YoutubeScrollRootContext.Provider>
          </div>
        </div>
      )}
    </aside>
  );
}
