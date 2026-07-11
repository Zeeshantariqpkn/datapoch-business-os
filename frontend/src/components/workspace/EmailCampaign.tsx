interface Props {
  content?: string;
}

export default function EmailCampaign({
  content = "",
}: Props) {

  const copyContent = () => {
    navigator.clipboard.writeText(content);
    alert("Email campaign copied!");
  };

  const downloadContent = () => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "email-campaign.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 p-8">

        <h2 className="text-3xl font-bold">
          📧 AI Email Campaign Generator
        </h2>

        <p className="mt-2 text-zinc-200">
          Professional AI-generated email marketing campaigns.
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

          <div className="space-y-5">

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                👋 Welcome Email
              </h3>

              <p className="text-zinc-400">
                Introduce your company and build trust with new customers.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🎁 Promotional Offer
              </h3>

              <p className="text-zinc-400">
                Share discounts, coupons and limited-time offers.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🔔 Follow-up Email
              </h3>

              <p className="text-zinc-400">
                Re-engage leads who haven't responded.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📰 Newsletter
              </h3>

              <p className="text-zinc-400">
                Keep customers updated with company news and insights.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                ⭐ Customer Retention
              </h3>

              <p className="text-zinc-400">
                Build long-term relationships with personalized email sequences.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📊 Performance Metrics
              </h3>

              <p className="text-zinc-400">
                Track open rate, click rate, conversions and customer engagement.
              </p>
            </div>

          </div>

        )}

      </div>

    </div>
  );
}