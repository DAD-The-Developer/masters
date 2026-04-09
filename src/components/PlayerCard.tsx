"use client";

import { Player } from "@/data/predictions";

function RankBadge({ rank }: { rank: number }) {
  const colors =
    rank === 1
      ? "bg-augusta-gold text-white rank-gold"
      : rank === 2
        ? "bg-gray-300 text-gray-800"
        : rank === 3
          ? "bg-amber-700 text-white"
          : "bg-augusta-green text-white";

  return (
    <div
      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg sm:text-xl shrink-0 ${colors}`}
    >
      {rank}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-augusta-cream rounded-lg p-3 text-center">
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="font-semibold text-augusta-dark text-sm sm:text-base">{value}</p>
    </div>
  );
}

export default function PlayerCard({
  player,
  isExpanded,
  onToggle,
  liveRanking,
}: {
  player: Player;
  isExpanded: boolean;
  onToggle: () => void;
  liveRanking?: number | null;
}) {
  const displayRanking = liveRanking ?? player.worldRanking;

  return (
    <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 card-hover overflow-hidden">
      {/* Collapsed header - always visible */}
      <button
        onClick={onToggle}
        className="w-full px-4 sm:px-6 py-4 flex items-center gap-3 sm:gap-4 text-left hover:bg-augusta-cream/30 transition-colors"
      >
        <RankBadge rank={player.rank} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-gray-900 truncate">
              {player.name}
            </h3>
            <span className="text-lg" title={player.country}>{player.countryFlag}</span>
          </div>
          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
            <span>World #{displayRanking}</span>
            <span className="text-augusta-gold font-semibold">{player.odds}</span>
            <span className="hidden sm:inline text-gray-400">{player.stats.majorWins} major{player.stats.majorWins !== 1 ? "s" : ""}</span>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expandable detail section */}
      <div className={`expand-grid ${isExpanded ? "expanded" : ""}`}>
        <div>
          <div className="px-4 sm:px-6 pb-6 border-t border-augusta-sand/30">
            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 mt-4">
              <StatCard label="Masters Wins" value={player.stats.mastersWins} />
              <StatCard label="Best Finish" value={player.stats.mastersBestFinish} />
              <StatCard label="Major Wins" value={player.stats.majorWins} />
              <StatCard label="Tour Wins" value={player.stats.pgaTourWins} />
              <StatCard label="Driving Dist." value={`${player.stats.drivingDistance} yds`} />
              <StatCard label="Driving Acc." value={`${player.stats.drivingAccuracy}%`} />
              <StatCard label="GIR %" value={`${player.stats.greensInRegulation}%`} />
              <StatCard label="SG: Total" value={player.stats.sgTotal > 0 ? `+${player.stats.sgTotal}` : `${player.stats.sgTotal}`} />
              <StatCard label="SG: Putting" value={player.stats.sgPutting > 0 ? `+${player.stats.sgPutting}` : `${player.stats.sgPutting}`} />
              <StatCard label="Scoring Avg" value={player.stats.scoringAverage} />
              <StatCard label="Top 10s (12mo)" value={player.stats.top10sLast12Months} />
              <StatCard label="Masters Apps" value={player.stats.mastersAppearances} />
            </div>

            {/* Recent form */}
            <div className="mt-4 bg-augusta-fairway/5 rounded-lg p-4 border-l-4 border-augusta-fairway">
              <p className="text-xs font-semibold uppercase tracking-wide text-augusta-fairway mb-1">
                Recent Form
              </p>
              <p className="text-sm text-gray-700">{player.stats.recentForm}</p>
            </div>

            {/* Expert reasoning */}
            <div className="mt-4 bg-augusta-gold/5 rounded-lg p-4 border-l-4 border-augusta-gold">
              <p className="text-xs font-semibold uppercase tracking-wide text-augusta-gold mb-2">
                Why This Pick
              </p>
              <p className="text-sm text-gray-700 leading-relaxed italic">
                &ldquo;{player.reasoning}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
