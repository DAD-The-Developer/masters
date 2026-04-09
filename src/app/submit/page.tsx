import PredictionForm from "@/components/PredictionForm";

export const metadata = {
  title: "Make Your Picks | 2026 Masters Predictions",
  description: "Submit your top 10 predictions for the 2026 Masters Tournament.",
};

export default function SubmitPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-augusta-dark mb-3">
          Make Your Picks
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Think you can beat Claude&apos;s predictions? Select your top 10
          finishers for the 2026 Masters and see how you stack up.
        </p>
      </div>
      <PredictionForm />
    </div>
  );
}
