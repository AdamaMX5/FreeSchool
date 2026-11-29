// Text field with a clear (x) button, shared by the search and history tabs.
interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export default function YoutubeSearchInput({ value, onChange, placeholder }: Props) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        maxLength={200}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-neutral-600 bg-neutral-900 py-1 pl-2 pr-6 text-sm outline-none focus:border-red-400"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Suchfeld leeren"
          className="absolute right-1 top-1/2 -translate-y-1/2 px-1 text-neutral-400 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>
  );
}
