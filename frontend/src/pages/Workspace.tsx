import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import BusinessPlan from "../components/workspace/BusinessPlan";
import LandingPage from "../components/workspace/LandingPage";
import MarketingPlan from "../components/workspace/MarketingPlan";
import SocialPosts from "../components/workspace/SocialPosts";
import EmailCampaign from "../components/workspace/EmailCampaign";
import PitchDeck from "../components/workspace/PitchDeck";

import { useBusiness } from "../context/BusinessContext";
import api from "../services/api";

export default function Workspace() {

  const { business, setBusiness } = useBusiness();

  const [tab, setTab] = useState("plan");

  useEffect(() => {
    loadLatestBusiness();
  }, []);

  const loadLatestBusiness = async () => {

    if (business) return;

    try {

      const { data } = await api.get("/history");

      if (data.length > 0) {

        const latest = data[0];

        setBusiness(latest);

      }

    } catch (err) {

      console.error(err);

    }

  };

  const tabs = [
    {
      id: "plan",
      label: "📄 Business Plan",
    },
    {
      id: "landing",
      label: "🌐 Landing Page",
    },
    {
      id: "marketing",
      label: "📈 Marketing",
    },
    {
      id: "social",
      label: "📱 Social Posts",
    },
    {
      id: "email",
      label: "📧 Email",
    },
    {
      id: "pitch",
      label: "💼 Pitch Deck",
    },
  ];

  return (

    <DashboardLayout>

      <div className="space-y-8">

        <div>

          <h1 className="text-4xl font-bold">

            🚀 AI Workspace
            

          </h1>
          

          <p className="mt-2 text-zinc-400">

            Generate every business asset from one AI workflow.

          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          {tabs.map((t) => (

            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-5 py-3 transition ${
                tab === t.id
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-900 hover:bg-zinc-800"
              }`}
            >
              {t.label}
            </button>

          ))}

        </div>

        {!business ? (

          <div className="rounded-2xl border border-yellow-700 bg-yellow-900/20 p-8">

            <h2 className="text-2xl font-bold">

              No Business Found

            </h2>

            <p className="mt-3 text-zinc-300">

              Generate a business first from the Generator page.

            </p>

          </div>

        ) : (

          <>

            {tab === "plan" && (
              <BusinessPlan
                content={business.business_plan}
              />
            )}

            {tab === "landing" && (
              <LandingPage
                content={business.landing_page}
              />
            )}

            {tab === "marketing" && (
              <MarketingPlan
                content={business.marketing_plan}
              />
            )}

            {tab === "social" && (
              <SocialPosts
                content={business.social_posts}
              />
            )}

            {tab === "email" && (
              <EmailCampaign
                content={business.email_campaign}
              />
            )}

            {tab === "pitch" && (
              <PitchDeck
                content={business.pitch_deck}
              />
            )}

          </>

        )}

      </div>

    </DashboardLayout>

  );

}