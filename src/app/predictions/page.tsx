import CommunityPredictions from "@/components/CommunityPredictions";

export const metadata = {
  title: "Community Predictions | 2026 Masters",
  description: "See what the community is predicting for the 2026 Masters Tournament.",
};

export default function PredictionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-augusta-dark mb-3">
          Community Predictions
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          See how everyone else thinks the 2026 Masters will play out.
        </p>
      </div>

      {/* Claude's picks summary for comparison */}
      <div className="bg-white rounded-xl shadow-md border border-augusta-sand/50 p-6 mb-8">
        <h3 className="font-serif text-lg font-bold text-augusta-dark mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-augusta-gold" />
          Claude&apos;s Picks for Reference
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            "Scheffler", "McIlroy", "Schauffele", "Aberg", "Morikawa",
            "Rahm", "DeChambeau", "Fleetwood", "Matsuyama", "Koepka",
          ].map((name, i) => (
            <div
              key={name}
              className="flex items-center gap-2 bg-augusta-cream rounded-lg px-3 py-2"
            >
              <span className="text-augusta-gold font-bold text-sm">{i + 1}.</span>
              <span className="text-sm text-gray-700 truncate">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <CommunityPredictions />
    </div>
  );
}
