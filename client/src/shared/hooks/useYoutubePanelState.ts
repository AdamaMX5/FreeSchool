// Persisted UI state of the YouTube panel (localStorage, independent of the category):
// visibility, active tab, search term and whether the term was typed by the user.
// While the term is not user-entered, it follows the current category's name on every
// category change; once the user clears it, auto-fill resumes on the next change.
import { useCallback, useEffect, useState } from "react";
import { readJson, writeJson } from "../utils/storage";

export type YoutubeTab = "search" | "history";

interface PanelState {
  visible: boolean;
  tab: YoutubeTab;
  term: string;
  userEntered: boolean;
}

const KEY = "freeschool.youtubePanel";
const DEFAULTS: PanelState = { visible: false, tab: "search", term: "", userEntered: false };

function load(): PanelState {
  const v = readJson(KEY) as Partial<PanelState> | null;
  if (!v || typeof v !== "object") return DEFAULTS;
  return {
    visible: v.visible === true,
    tab: v.tab === "history" ? "history" : "search",
    term: typeof v.term === "string" ? v.term.slice(0, 200) : "",
    userEntered: v.userEntered === true,
  };
}

export function useYoutubePanelState(categoryId: string, categoryName: string) {
  const [state, setState] = useState<PanelState>(load);

  useEffect(() => writeJson(KEY, state), [state]);

  // Follow the category name unless the user typed their own term.
  useEffect(() => {
    setState((s) => (s.userEntered || s.term === categoryName ? s : { ...s, term: categoryName }));
  }, [categoryId, categoryName]);

  const toggleVisible = useCallback(() => setState((s) => ({ ...s, visible: !s.visible })), []);
  const setTab = useCallback((tab: YoutubeTab) => setState((s) => ({ ...s, tab })), []);
  const setTerm = useCallback(
    (term: string) => setState((s) => ({ ...s, term, userEntered: term !== "" })),
    []
  );

  return { ...state, toggleVisible, setTab, setTerm };
}
