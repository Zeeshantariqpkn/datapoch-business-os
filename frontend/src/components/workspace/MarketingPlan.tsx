interface Props {
  content?: string;
}

export default function MarketingPlan({
  content = "",
}: Props) {
  const copyContent = () => {
    navigator.clipboard.writeText(content);
    alert("Marketing plan copied!");
  };

  const downloadContent = () => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "marketing-plan.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-700 p-8">

        <h2 className="text-3xl font-bold">
          📈 AI Marketing Strategy
        </h2>

        <p className="mt-2 text-zinc-200">
          AI generated marketing strategy for your business.
        </p>

      </div>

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

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">

        {content ? (

          <pre className="whitespace-pre-wrap leading-8 text-zinc-300">
            {content}
          </pre>

        ) : (

          <div className="space-y-6">

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                🎯 Target Audience
              </h3>

              <p className="text-zinc-400">
                AI will identify your ideal customers.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                🔍 SEO Strategy
              </h3>

              <p className="text-zinc-400">
                Keywords, blog ideas and search optimization.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                📱 Social Media
              </h3>

              <p className="text-zinc-400">
                Facebook, Instagram, LinkedIn and X strategy.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                💰 Paid Advertising
              </h3>

              <p className="text-zinc-400">
                Google Ads, Facebook Ads and budget allocation.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                📧 Email Marketing
              </h3>

              <p className="text-zinc-400">
                Automated customer email funnel.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="font-bold text-xl mb-2">
                📊 KPI Tracking
              </h3>

              <p className="text-zinc-400">
                Measure conversions, ROI and customer growth.
              </p>
            </div>

          </div>

        )}

      </div>

    </div>
  );
}