// Text dropdown at the top of the panel ("YT-Suche ▼"). Options live in one list so
// more modes can be added later.
import { useEffect, useRef, useState } from "react";
import type { YoutubeTab } from "../../hooks/useYoutubePanelState";

const OPTIONS: { value: YoutubeTab; label: string }[] = [
  { value: "search", label: "YT-Suche" },
  { value: "history", label: "YT-Verlauf" },
];

interface Props {
  value: YoutubeTab;
  onChange: (tab: YoutubeTab) => void;
}

export default function YoutubeModeDropdown({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on outside click and Escape while open.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="text-sm font-semibold text-neutral-100 hover:text-white"
      >
        {current.label} ▼
      </button>
      {open && (
        <ul role="listbox" className="absolute left-0 top-full z-10 mt-1 w-full min-w-[120px] rounded-md border border-neutral-700 bg-neutral-800 py-1 shadow-lg">
          {OPTIONS.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`w-full px-3 py-1 text-left text-sm hover:bg-neutral-700 ${
                  o.value === value ? "text-red-400" : "text-neutral-200"
                }`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
