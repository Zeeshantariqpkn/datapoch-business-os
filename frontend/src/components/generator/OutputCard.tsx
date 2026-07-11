import { Link } from "react-router-dom";
import type { BusinessResponse } from "../../types/business";

import ResultCard from "./ResultCard";
import { exportBusinessPDF } from "../../utils/exportPdf";

interface Props {
  result: BusinessResponse;
}

export default function OutputCard({ result }: Props) {

  const copyAll = () => {
    navigator.clipboard.writeText(
      JSON.stringify(result, null, 2)
    );

    alert("Copied!");
  };

  return (

    <div className="mt-10 space-y-6">

      <div className="flex flex-wrap gap-3">

        <button
          onClick={() => exportBusinessPDF(result)}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          📄 Export PDF
        </button>

        <button
          onClick={copyAll}
          className="rounded-xl bg-zinc-800 px-5 py-3 hover:bg-zinc-700"
        >
          📋 Copy JSON
        </button>

        <Link
          to="/workspace"
          className="rounded-xl bg-green-600 px-5 py-3 hover:bg-green-700"
        >
          🚀 Open Workspace
        </Link>

      </div>

      <ResultCard title="📄 Business Plan">
        {result.business_plan}
      </ResultCard>

      <ResultCard title="🌐 Landing Page">
        {result.landing_page}
      </ResultCard>

      <ResultCard title="📈 Marketing Strategy">
        {result.marketing_plan}
      </ResultCard>

      <ResultCard title="📱 Social Media Posts">
        {result.social_posts}
      </ResultCard>

      <ResultCard title="📧 Email Campaign">
        {result.email_campaign}
      </ResultCard>

      <ResultCard title="💼 Investor Pitch Deck">
        {result.pitch_deck}
      </ResultCard>

    </div>

  );

}