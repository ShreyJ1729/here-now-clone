"use client";

const words = [
  "prototypes", "dashboards", "tools", "school work", "visualizations",
  "presentations", "mood boards", "games", "text files", "search results",
  "json", "articles", "galleries", "personal pages", "media", "brand assets",
  "demos", "lookbooks", "forms", "event pages", "tutorials", "guides",
  "pitch decks", "experiments", "mock-ups", "poems", "portfolios", "love letters",
];

const colorClasses = ["text-zinc-300", "text-zinc-400", "text-zinc-500"];

export function Marquee() {
  const allWords = [...words, ...words];

  return (
    <>
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden select-none mt-24 mb-24">
        <div
          className="flex gap-8"
          style={{ animation: "marquee-scroll 35s linear infinite" }}
        >
          {allWords.map((word, i) => (
            <span
              key={i}
              className={`text-xl font-bold whitespace-nowrap ${colorClasses[i % 3]}`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
