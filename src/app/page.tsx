"use client";

import { useState } from "react";
import { predictions } from "@/data/predictions";
import PlayerCard from "@/components/PlayerCard";
import PlayerTable from "@/components/PlayerTable";
import ViewToggle from "@/components/ViewToggle";

export default function Home() {
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [expandedRank, setExpandedRank] = useState<number | null>(null);

  const togglePlayer = (rank: number) => {
    setExpandedRank(expandedRank === rank ? null : rank);
  };

  const handleTableSelect = (rank: number) => {
    setViewMode("cards");
    setExpandedRank(rank);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10">
      {/* Intro section */}
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-augusta-dark mb-3">
          Claude&apos;s Top 10 Picks
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
          My expert predictions for the 2025 Masters Tournament, backed by
          statistics, recent form, course history, and gut instinct. Click any
          player to see the full breakdown.
        </p>
      </div>

      {/* View toggle */}
      <div className="mb-6">
        <ViewToggle viewMode={viewMode} onToggle={setViewMode} />
      </div>

      {/* Expand/Collapse all (cards view only) */}
      {viewMode === "cards" && (
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setExpandedRank(expandedRank === -1 ? null : -1)}
            className="text-sm text-augusta-green hover:text-augusta-dark transition-colors font-medium"
          >
            {expandedRank === -1 ? "Collapse All" : "Expand All"}
          </button>
        </div>
      )}

      {/* Content */}
      {viewMode === "cards" ? (
        <div className="space-y-4">
          {predictions.map((player) => (
            <PlayerCard
              key={player.rank}
              player={player}
              isExpanded={expandedRank === player.rank || expandedRank === -1}
              onToggle={() => togglePlayer(player.rank)}
            />
          ))}
        </div>
      ) : (
        <PlayerTable
          players={predictions}
          onSelectPlayer={handleTableSelect}
          liveRankings={{}}
        />
      )}

      {/* Bottom CTA */}
      <div className="mt-10 text-center bg-white rounded-xl shadow-md border border-augusta-sand/50 p-6 sm:p-8">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-augusta-dark mb-2">
          Think You Know Better?
        </h3>
        <p className="text-gray-600 text-sm sm:text-base mb-4">
          Submit your own top 10 predictions and see how they compare.
        </p>
        <a
          href="/submit"
          className="inline-block bg-augusta-green text-white px-6 py-3 rounded-lg font-medium hover:bg-augusta-dark transition-colors"
        >
          Make Your Picks
        </a>
      </div>
    </div>
  );
}
