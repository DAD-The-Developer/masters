"use client";

import { Player } from "@/data/predictions";

function RankCell({ rank }: { rank: number }) {
  const colors =
    rank === 1
      ? "bg-augusta-gold text-white"
      : rank === 2
        ? "bg-gray-300 text-gray-800"
        : rank === 3
          ? "bg-amber-700 text-white"
          : "bg-augusta-green/10 text-augusta-green";

  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${colors}`}>
      {rank}
    </span>
  );
}

export default function PlayerTable({
  players,
  onSelectPlayer,
  liveRankings,
}: {
  players: Player[];
  onSelectPlayer: (rank: number) => void;
  liveRankings: Record<string, number | null>;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-augusta-green text-white text-left">
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">Player</th>
              <th className="px-4 py-3 font-medium text-center">World Rank</th>
              <th className="px-4 py-3 font-medium text-center">Odds</th>
              <th className="px-4 py-3 font-medium text-center hidden sm:table-cell">Majors</th>
              <th className="px-4 py-3 font-medium text-center hidden md:table-cell">SG: Total</th>
              <th className="px-4 py-3 font-medium text-center hidden lg:table-cell">GIR %</th>
              <th className="px-4 py-3 font-medium text-center hidden lg:table-cell">Masters Wins</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, i) => {
              const displayRanking = liveRankings[player.espnId] ?? player.worldRanking;
              return (
                <tr
                  key={player.rank}
                  onClick={() => onSelectPlayer(player.rank)}
                  className={`cursor-pointer transition-colors hover:bg-augusta-cream/50 ${
                    i % 2 === 0 ? "bg-white" : "bg-augusta-cream/20"
                  }`}
                >
                  <td className="px-4 py-3">
                    <RankCell rank={player.rank} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{player.name}</span>
                      <span>{player.countryFlag}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-gray-600">#{displayRanking}</td>
                  <td className="px-4 py-3 text-center font-semibold text-augusta-gold">{player.odds}</td>
                  <td className="px-4 py-3 text-center text-gray-600 hidden sm:table-cell">{player.stats.majorWins}</td>
                  <td className="px-4 py-3 text-center text-gray-600 hidden md:table-cell">
                    {player.stats.sgTotal > 0 ? `+${player.stats.sgTotal}` : player.stats.sgTotal}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-600 hidden lg:table-cell">{player.stats.greensInRegulation}%</td>
                  <td className="px-4 py-3 text-center text-gray-600 hidden lg:table-cell">{player.stats.mastersWins}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-3 bg-augusta-cream/30 text-xs text-gray-500 text-center border-t border-augusta-sand/30">
        Click any row to see detailed stats and analysis
      </div>
    </div>
  );
}
