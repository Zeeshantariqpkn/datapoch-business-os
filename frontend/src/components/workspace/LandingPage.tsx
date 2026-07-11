import { useEffect, useState } from "react";
import api from "../../services/api";
import { useBusiness } from "../../context/BusinessContext";

interface LandingData {
  title: string;
  subtitle: string;
  hero: string;
  features: string[];
  cta: string;
}

export default function LandingPage() {
  const { business } = useBusiness();

  const [page, setPage] = useState<LandingData | null>(null);

  useEffect(() => {

    if (!business) return;

    api.post("/workspace/landing", {
      business_name: business.business_name,
      industry: business.industry,
      description: business.description,
    })
    .then(res => setPage(res.data))
    .catch(console.error);

  }, [business]);

  if (!business)
    return (
      <div className="rounded-xl bg-zinc-900 p-6">
        Generate a business first.
      </div>
    );

  if (!page)
    return (
      <div className="rounded-xl bg-zinc-900 p-6">
        Loading...
      </div>
    );

  return (
    <div className="rounded-2xl bg-zinc-900 p-8">

      <h1 className="text-5xl font-bold mb-3">
        {page.title}
      </h1>

      <h2 className="text-xl text-zinc-400 mb-8">
        {page.subtitle}
      </h2>

      <p className="mb-8 leading-8">
        {page.hero}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-8">

        {page.features.map((feature) => (

          <div
            key={feature}
            className="rounded-xl bg-zinc-800 p-5"
          >
            ✅ {feature}
          </div>

        ))}

      </div>

      <button className="rounded-xl bg-blue-600 px-8 py-4 hover:bg-blue-700">
        {page.cta}
      </button>

    </div>
  );
}