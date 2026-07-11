interface Props {
  content?: string;
}

export default function PitchDeck({
  content = "",
}: Props) {

  const copyContent = () => {
    navigator.clipboard.writeText(content);
    alert("Pitch deck copied!");
  };

  const downloadContent = () => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "pitch-deck.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="rounded-2xl bg-gradient-to-r from-violet-700 via-fuchsia-700 to-pink-700 p-8">

        <h2 className="text-3xl font-bold">
          💼 AI Investor Pitch Deck
        </h2>

        <p className="mt-2 text-zinc-200">
          AI-generated startup pitch deck ready for investors.
        </p>

      </div>

      {/* Actions */}

      <div className="flex gap-3">

        <button
          onClick={copyContent}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          📋 Copy
        </button>

        <button
          onClick={downloadContent}
          className="rounded-xl bg-green-600 px-5 py-3 hover:bg-green-700"
        >
          ⬇ Download
        </button>

        <button
          onClick={() => window.print()}
          className="rounded-xl bg-orange-600 px-5 py-3 hover:bg-orange-700"
        >
          🖨 Print
        </button>

      </div>

      {/* Content */}

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">

        {content ? (

          <pre className="whitespace-pre-wrap leading-8 text-zinc-300">
            {content}
          </pre>

        ) : (

          <div className="grid gap-5">

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🚨 Problem
              </h3>

              <p className="text-zinc-400">
                Define the customer pain point your business solves.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                💡 Solution
              </h3>

              <p className="text-zinc-400">
                Present your AI-powered solution and value proposition.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🌍 Market Opportunity
              </h3>

              <p className="text-zinc-400">
                TAM, SAM and SOM with market size estimates.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                💰 Revenue Model
              </h3>

              <p className="text-zinc-400">
                Explain how your company earns revenue.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                ⚔ Competitors
              </h3>

              <p className="text-zinc-400">
                Compare your solution with competitors and highlight your advantages.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📈 Go-To-Market Strategy
              </h3>

              <p className="text-zinc-400">
                Customer acquisition channels and launch strategy.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📊 Financial Projection
              </h3>

              <p className="text-zinc-400">
                Revenue forecast, costs, profitability and growth.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🤝 Investment Ask
              </h3>

              <p className="text-zinc-400">
                Funding requirement and how the investment will be used.
              </p>
            </div>

          </div>

        )}

      </div>

    </div>
  );
}