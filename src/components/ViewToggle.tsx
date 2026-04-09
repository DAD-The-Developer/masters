"use client";

type ViewMode = "cards" | "table";

export default function ViewToggle({
  viewMode,
  onToggle,
}: {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-1 bg-white rounded-full p-1 shadow-sm border border-augusta-sand w-fit mx-auto">
      <button
        onClick={() => onToggle("cards")}
        className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
          viewMode === "cards"
            ? "bg-augusta-green text-white shadow-sm"
            : "text-gray-600 hover:text-augusta-green"
        }`}
      >
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Cards
        </span>
      </button>
      <button
        onClick={() => onToggle("table")}
        className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
          viewMode === "table"
            ? "bg-augusta-green text-white shadow-sm"
            : "text-gray-600 hover:text-augusta-green"
        }`}
      >
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M3 6h18M3 18h18" />
          </svg>
          Table
        </span>
      </button>
    </div>
  );
}
