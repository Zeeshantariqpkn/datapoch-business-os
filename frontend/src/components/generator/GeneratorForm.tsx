import { useState } from "react";
import { Sparkles } from "lucide-react";
import api from "../../services/api";
import { useBusiness } from "../../context/BusinessContext";


import type {
  BusinessRequest,
  BusinessResponse,
} from "../../types/business";

interface Props {
  onResult: (data: BusinessResponse) => void;
}

export default function GeneratorForm({ onResult }: Props) {
  const [loading, setLoading] = useState(false);

  const { setBusiness } = useBusiness();

  const [form, setForm] = useState<BusinessRequest>({
    business_name: "",
    industry: "",
    country: "",
    audience: "",
    description: "",
  });

  const generate = async () => {
    try {
      setLoading(true);

      const { data } = await api.post<BusinessResponse>(
        "/generate",
        form
      );

      setBusiness({
        business_name: form.business_name,
        industry: form.industry,
        country: form.country,
        audience: form.audience,
        description: form.description,

        business_plan: data.business_plan,
        landing_page: data.landing_page,
        marketing_plan: data.marketing_plan,
        social_posts: data.social_posts,
        email_campaign: data.email_campaign,
        pitch_deck: data.pitch_deck,
      });

      onResult(data);

      alert("✅ Business generated successfully!");

    } catch (error) {
      console.error(error);
      alert("Unable to generate business.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="grid gap-4">

        <input
          className="rounded-xl bg-zinc-950 p-4"
          placeholder="Business Name"
          value={form.business_name}
          onChange={(e) =>
            setForm({
              ...form,
              business_name: e.target.value,
            })
          }
        />

        <input
          className="rounded-xl bg-zinc-950 p-4"
          placeholder="Industry"
          value={form.industry}
          onChange={(e) =>
            setForm({
              ...form,
              industry: e.target.value,
            })
          }
        />

        <input
          className="rounded-xl bg-zinc-950 p-4"
          placeholder="Country"
          value={form.country}
          onChange={(e) =>
            setForm({
              ...form,
              country: e.target.value,
            })
          }
        />

        <input
          className="rounded-xl bg-zinc-950 p-4"
          placeholder="Target Audience"
          value={form.audience}
          onChange={(e) =>
            setForm({
              ...form,
              audience: e.target.value,
            })
          }
        />

        <textarea
          rows={6}
          className="rounded-xl bg-zinc-950 p-4"
          placeholder="Describe your business..."
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />

      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Generating AI Business...
          </>
        ) : (
          <>
            <Sparkles size={18} />
            Generate Business
          </>
        )}
      </button>

    </div>
  );
}