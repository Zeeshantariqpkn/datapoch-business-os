import { useEffect, useState } from "react";
import { Eye, Trash2, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import { useBusiness } from "../context/BusinessContext";

interface Business {
  id: number;
  business_name: string;
  industry: string;
  country: string;
  audience: string;
  description: string;
  business_plan: string;
  landing_page: string;
  marketing_plan: string;
  social_posts: string;
  email_campaign: string;
  pitch_deck: string;
}

export default function History() {

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const { setBusiness } = useBusiness();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {

      const { data } = await api.get("/history");

      setBusinesses(data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }
  };

  const viewBusiness = async (id: number) => {

    try {

      const { data } = await api.get(`/history/${id}`);

      setBusiness(data);

      navigate("/workspace");

    } catch (err) {

      console.error(err);

    }

  };

  const deleteBusiness = async (id: number) => {

    if (!window.confirm("Delete this business?")) return;

    try {

      await api.delete(`/history/${id}`);

      setBusinesses((prev) =>
        prev.filter((b) => b.id !== id)
      );

    } catch (err) {

      console.error(err);

      alert("Delete failed");

    }

  };

  const filtered = businesses.filter((b) => {
    const q = search.toLowerCase();

    return (
      b.business_name.toLowerCase().includes(q) ||
      b.industry.toLowerCase().includes(q) ||
      b.country.toLowerCase().includes(q)
    );
  });

  return (

    <DashboardLayout>

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Business History
          </h1>

          <p className="text-zinc-400 mt-2">
            {businesses.length} Generated Businesses
          </p>

        </div>

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3 text-zinc-500"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800"
          />

        </div>

      </div>

      <div className="rounded-2xl overflow-hidden border border-zinc-800">

        <table className="w-full">

          <thead className="bg-zinc-900">

            <tr>

              <th className="p-4 text-left">ID</th>

              <th className="p-4 text-left">Business</th>

              <th className="p-4 text-left">Industry</th>

              <th className="p-4 text-left">Country</th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center"
                >
                  Loading...
                </td>

              </tr>

            ) : filtered.length === 0 ? (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center text-zinc-400"
                >
                  No Businesses Found
                </td>

              </tr>

            ) : (

              filtered.map((b) => (

                <tr
                  key={b.id}
                  className="border-t border-zinc-800 hover:bg-zinc-900 transition"
                >

                  <td className="p-4">
                    #{b.id}
                  </td>

                  <td className="p-4 font-semibold">
                    {b.business_name}
                  </td>

                  <td className="p-4">
                    {b.industry}
                  </td>

                  <td className="p-4">
                    {b.country}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => viewBusiness(b.id)}
                        className="rounded-lg bg-blue-600 p-2 hover:bg-blue-700"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => deleteBusiness(b.id)}
                        className="rounded-lg bg-red-600 p-2 hover:bg-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </DashboardLayout>

  );

}