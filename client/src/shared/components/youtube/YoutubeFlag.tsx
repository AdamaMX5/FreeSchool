// Small YouTube "tab" on the right edge that opens/closes the YouTube panel.
export default function YoutubeFlag({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "YouTube-Liste schließen" : "YouTube-Liste öffnen"}
      aria-expanded={open}
      title="YouTube"
      className="absolute right-full top-[20%] z-20 flex h-8 w-8 items-center justify-center rounded-l-md border border-r-0 border-neutral-700 bg-neutral-800 text-red-500 shadow hover:bg-neutral-700"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    </button>
  );
}
