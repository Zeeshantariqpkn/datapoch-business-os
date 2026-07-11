import { useEffect, useState } from "react";
import api from "../../services/api";

interface Business {
  id: number;
  business_name: string;
  industry: string;
  country: string;
}

export default function RecentActivity() {

  const [activities, setActivities] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {

      const { data } = await api.get("/history");

      // Show latest 5 businesses
      setActivities(data.slice(0, 5));

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          🕒 Recent Activity
        </h2>

        <p className="text-zinc-400">
          Latest AI-generated businesses
        </p>

      </div>

      {loading ? (

        <div className="text-zinc-400">
          Loading...
        </div>

      ) : activities.length === 0 ? (

        <div className="text-zinc-500">
          No businesses generated yet.
        </div>

      ) : (

        <div className="space-y-4">

          {activities.map((item) => (

            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4"
            >

              <div>

                <h3 className="font-semibold">
                  {item.business_name}
                </h3>

                <p className="text-sm text-zinc-400">
                  {item.industry} • {item.country}
                </p>

              </div>

              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs">
                AI Generated
              </span>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}