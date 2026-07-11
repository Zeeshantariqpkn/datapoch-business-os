import { jsPDF } from "jspdf";

interface Props {
  content: string;
}

export default function BusinessPlan({ content }: Props) {

  const exportPDF = () => {
    const pdf = new jsPDF();

    pdf.setFontSize(22);
    pdf.text("Datapoch AI Business Plan", 20, 20);

    pdf.setFontSize(12);

    const lines = pdf.splitTextToSize(content, 170);

    pdf.text(lines, 20, 35);

    pdf.save("BusinessPlan.pdf");
  };

  const copyContent = () => {
    navigator.clipboard.writeText(content);
    alert("Business Plan Copied!");
  };

  const downloadTXT = () => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "BusinessPlan.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-8">

        <h2 className="text-3xl font-bold">
          📄 AI Business Plan
        </h2>

        <p className="mt-2 text-zinc-200">
          Professional AI generated business strategy.
        </p>

      </div>

      {/* Buttons */}

      <div className="flex flex-wrap gap-3">

        <button
          onClick={copyContent}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          📋 Copy
        </button>

        <button
          onClick={downloadTXT}
          className="rounded-xl bg-green-600 px-5 py-3 hover:bg-green-700"
        >
          ⬇ Download TXT
        </button>

        <button
          onClick={exportPDF}
          className="rounded-xl bg-red-600 px-5 py-3 hover:bg-red-700"
        >
          📄 Export PDF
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
                📌 Executive Summary
              </h3>

              <p className="text-zinc-400">
                AI will generate an executive summary.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🎯 Target Audience
              </h3>

              <p className="text-zinc-400">
                Customer personas and market segmentation.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                💰 Revenue Model
              </h3>

              <p className="text-zinc-400">
                Revenue streams and pricing strategy.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📈 Marketing Strategy
              </h3>

              <p className="text-zinc-400">
                SEO, Ads, Social Media and Email campaigns.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                ⚔ Competitive Analysis
              </h3>

              <p className="text-zinc-400">
                Competitors and unique value proposition.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🚀 Growth Roadmap
              </h3>

              <p className="text-zinc-400">
                30 / 60 / 90 day launch plan.
              </p>
            </div>

          </div>

        )}

      </div>

    </div>
  );
}