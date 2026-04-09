"use client";

import { useState } from "react";
import { predictions } from "@/data/predictions";

const SUGGESTED_PLAYERS = [
  ...predictions.map((p) => p.name),
  "Justin Thomas",
  "Jordan Spieth",
  "Viktor Hovland",
  "Patrick Cantlay",
  "Max Homa",
  "Cameron Smith",
  "Dustin Johnson",
  "Tony Finau",
  "Sahith Theegala",
  "Wyndham Clark",
  "Shane Lowry",
  "Matt Fitzpatrick",
  "Min Woo Lee",
  "Robert MacIntyre",
  "Tiger Woods",
  "Phil Mickelson",
  "Joaquin Niemann",
  "Tom Kim",
  "Cameron Young",
  "Sungjae Im",
  "Corey Conners",
  "Russell Henley",
  "Sepp Straka",
  "Adam Scott",
  "Jason Day",
  "Si Woo Kim",
  "Keegan Bradley",
  "Sergio Garcia",
  "Tyrrell Hatton",
  "Denny McCarthy",
];

export default function PredictionForm() {
  const [name, setName] = useState("");
  const [picks, setPicks] = useState<string[]>(Array(10).fill(""));
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [focusedPick, setFocusedPick] = useState<number | null>(null);
  const [searchTerms, setSearchTerms] = useState<string[]>(Array(10).fill(""));

  const updatePick = (index: number, value: string) => {
    const newPicks = [...picks];
    newPicks[index] = value;
    setPicks(newPicks);
    const newSearchTerms = [...searchTerms];
    newSearchTerms[index] = value;
    setSearchTerms(newSearchTerms);
  };

  const selectSuggestion = (index: number, playerName: string) => {
    const newPicks = [...picks];
    newPicks[index] = playerName;
    setPicks(newPicks);
    const newSearchTerms = [...searchTerms];
    newSearchTerms[index] = playerName;
    setSearchTerms(newSearchTerms);
    setFocusedPick(null);
  };

  const getFilteredSuggestions = (index: number) => {
    const term = searchTerms[index]?.toLowerCase() || "";
    if (!term) return SUGGESTED_PLAYERS.filter((p) => !picks.includes(p));
    return SUGGESTED_PLAYERS.filter(
      (p) => p.toLowerCase().includes(term) && !picks.includes(p)
    );
  };

  const isValid = name.trim().length > 0 && picks.every((p) => p.trim().length > 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), picks: picks.map((p) => p.trim()) }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit predictions");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 p-8 text-center">
        <div className="w-16 h-16 bg-augusta-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-augusta-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-augusta-dark mb-2">Picks Submitted!</h3>
        <p className="text-gray-600 mb-6">Your predictions have been saved. Good luck!</p>
        <div className="bg-augusta-cream rounded-lg p-4 mb-6 text-left max-w-sm mx-auto">
          <p className="text-sm font-semibold text-augusta-dark mb-2">{name}&apos;s Top 10:</p>
          <ol className="text-sm text-gray-700 space-y-1">
            {picks.map((pick, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-augusta-gold font-bold w-6 text-right">{i + 1}.</span>
                <span>{pick}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex gap-3 justify-center">
          <a
            href="/predictions"
            className="inline-block bg-augusta-green text-white px-6 py-3 rounded-lg font-medium hover:bg-augusta-dark transition-colors"
          >
            View All Predictions
          </a>
          <button
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPicks(Array(10).fill(""));
              setSearchTerms(Array(10).fill(""));
            }}
            className="inline-block bg-white text-augusta-green border-2 border-augusta-green px-6 py-3 rounded-lg font-medium hover:bg-augusta-cream transition-colors"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md border border-augusta-sand/50 overflow-hidden">
      <div className="bg-augusta-green px-6 py-4">
        <h3 className="font-serif text-xl font-bold text-white">Your Top 10 Picks</h3>
        <p className="text-white/70 text-sm mt-1">Predict who will finish in the top 10 at the 2026 Masters</p>
      </div>

      <div className="p-6 space-y-4">
        {/* Name input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            maxLength={50}
            className="w-full px-4 py-2.5 rounded-lg border border-augusta-sand focus:border-augusta-green focus:ring-2 focus:ring-augusta-green/20 outline-none transition-all text-sm"
          />
        </div>

        {/* 10 picks */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">Your Picks (1 = Winner)</label>
          {picks.map((pick, index) => (
            <div key={index} className="relative">
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                    index === 0
                      ? "bg-augusta-gold text-white"
                      : index === 1
                        ? "bg-gray-300 text-gray-800"
                        : index === 2
                          ? "bg-amber-700 text-white"
                          : "bg-augusta-green/10 text-augusta-green"
                  }`}
                >
                  {index + 1}
                </span>
                <input
                  type="text"
                  value={pick}
                  onChange={(e) => updatePick(index, e.target.value)}
                  onFocus={() => setFocusedPick(index)}
                  onBlur={() => setTimeout(() => setFocusedPick(null), 200)}
                  placeholder={`Pick #${index + 1}`}
                  className="w-full px-4 py-2.5 rounded-lg border border-augusta-sand focus:border-augusta-green focus:ring-2 focus:ring-augusta-green/20 outline-none transition-all text-sm"
                />
              </div>
              {/* Suggestions dropdown */}
              {focusedPick === index && getFilteredSuggestions(index).length > 0 && (
                <div className="absolute left-11 right-0 top-full z-10 mt-1 bg-white rounded-lg shadow-lg border border-augusta-sand max-h-40 overflow-y-auto">
                  {getFilteredSuggestions(index).slice(0, 8).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onMouseDown={() => selectSuggestion(index, suggestion)}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-augusta-cream/50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={!isValid || submitting}
          className={`w-full py-3 rounded-lg font-medium text-white transition-all ${
            isValid && !submitting
              ? "bg-augusta-green hover:bg-augusta-dark"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          {submitting ? "Submitting..." : "Submit Predictions"}
        </button>
      </div>
    </form>
  );
}
