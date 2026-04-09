"use client";

import { useEffect, useState } from "react";
import { predictions as claudePicks } from "@/data/predictions";

type UserPrediction = {
  id: string;
  name: string;
  picks: string[];
  createdAt: string;
};

function getMatchCount(userPicks: string[]): number {
  const claudeNames = claudePicks.map((p) => p.name);
  return userPicks.filter((pick) => claudeNames.includes(pick)).length;
}

export default function CommunityPredictions() {
  const [userPredictions, setUserPredictions] = useState<UserPrediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/predictions")
      .then((res) => res.json())
      .then((data) => {
        setUserPredictions(data.predictions || []);
        setConfigured(data.configured !== false);
      })
      .catch(() => setConfigured(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-augusta-green/20 border-t-augusta-green rounded-full" />
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 p-8 text-center">
        <div className="w-16 h-16 bg-augusta-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-augusta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="font-serif text-xl font-bold text-augusta-dark mb-2">Storage Not Connected</h3>
        <p className="text-gray-600 text-sm max-w-md mx-auto">
          Community predictions require Upstash Redis. Add <code className="bg-augusta-cream px-1.5 py-0.5 rounded text-xs">KV_REST_API_URL</code> and{" "}
          <code className="bg-augusta-cream px-1.5 py-0.5 rounded text-xs">KV_REST_API_TOKEN</code> environment variables to enable this feature.
        </p>
      </div>
    );
  }

  if (userPredictions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 p-8 text-center">
        <div className="w-16 h-16 bg-augusta-cream rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-augusta-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="font-serif text-xl font-bold text-augusta-dark mb-2">No Predictions Yet</h3>
        <p className="text-gray-600 text-sm mb-4">Be the first to submit your picks!</p>
        <a
          href="/submit"
          className="inline-block bg-augusta-green text-white px-6 py-3 rounded-lg font-medium hover:bg-augusta-dark transition-colors"
        >
          Make Your Picks
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-500 text-center">
        {userPredictions.length} prediction{userPredictions.length !== 1 ? "s" : ""} submitted
      </div>

      {userPredictions.map((prediction) => {
        const matchCount = getMatchCount(prediction.picks);
        const isExpanded = expandedId === prediction.id;

        return (
          <div
            key={prediction.id}
            className="bg-white rounded-xl shadow-md border border-augusta-sand/50 overflow-hidden card-hover"
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : prediction.id)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-augusta-cream/30 transition-colors"
            >
              <div>
                <h4 className="font-serif font-bold text-lg text-gray-900">{prediction.name}</h4>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span>{new Date(prediction.createdAt).toLocaleDateString()}</span>
                  <span className="text-augusta-green font-medium">
                    {matchCount}/10 match Claude&apos;s picks
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1">
                  <span className="text-sm text-gray-500">Winner pick:</span>
                  <span className="font-medium text-augusta-dark">{prediction.picks[0]}</span>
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
              </div>
            </button>

            <div className={`expand-grid ${isExpanded ? "expanded" : ""}`}>
              <div>
                <div className="px-6 pb-4 border-t border-augusta-sand/30">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 mt-4">
                    {prediction.picks.map((pick, i) => {
                      const isInClaude = claudePicks.some((cp) => cp.name === pick);
                      return (
                        <div key={i} className="flex items-center gap-3 py-1.5">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              i === 0
                                ? "bg-augusta-gold text-white"
                                : i === 1
                                  ? "bg-gray-300 text-gray-800"
                                  : i === 2
                                    ? "bg-amber-700 text-white"
                                    : "bg-augusta-green/10 text-augusta-green"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <span className={`text-sm ${isInClaude ? "text-augusta-green font-medium" : "text-gray-700"}`}>
                            {pick}
                          </span>
                          {isInClaude && (
                            <span className="text-xs bg-augusta-green/10 text-augusta-green px-2 py-0.5 rounded-full">
                              Claude&apos;s pick too
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
