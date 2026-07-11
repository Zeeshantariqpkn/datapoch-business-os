import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import KPICard from "../components/dashboard/KPICard";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";
import StatsChart from "../components/dashboard/StatsChart";

import api from "../services/api";

import {
  Building2,
  Layers3,
  Globe,
  Sparkles,
  TrendingUp,
  Activity,
} from "lucide-react";

interface DashboardStats {
  total_businesses: number;

  industries: {
    industry: string;
    count: number;
  }[];

  countries: {
    country: string;
    count: number;
  }[];
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const { data } = await api.get("/dashboard/stats");
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const topIndustry =
    stats?.industries.length
      ? [...stats.industries].sort((a, b) => b.count - a.count)[0]
      : null;

  const topCountry =
    stats?.countries.length
      ? [...stats.countries].sort((a, b) => b.count - a.count)[0]
      : null;

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-8">

          <h1 className="text-4xl font-bold">
            🚀 Datapoch Business OS
          </h1>

          <p className="mt-3 text-zinc-200">
            AI Powered Business Intelligence Platform
          </p>

        </div>

        {loading ? (

          <div className="text-center py-20 text-zinc-400">
            Loading Dashboard...
          </div>

        ) : (

          <>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

              <KPICard
                title="Businesses"
                value={`${stats?.total_businesses ?? 0}`}
                icon={<Building2 size={32} />}
              />

              <KPICard
                title="Industries"
                value={`${stats?.industries.length ?? 0}`}
                icon={<Layers3 size={32} />}
              />

              <KPICard
                title="Countries"
                value={`${stats?.countries.length ?? 0}`}
                icon={<Globe size={32} />}
              />

              <KPICard
                title="AI Plans"
                value={`${stats?.total_businesses ?? 0}`}
                icon={<Sparkles size={32} />}
              />

            </div>

            <div className="grid gap-6 lg:grid-cols-2">

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

                <div className="flex items-center gap-3 mb-4">

                  <TrendingUp className="text-green-400" />

                  <h2 className="text-xl font-semibold">
                    Top Industry
                  </h2>

                </div>

                {topIndustry ? (
                  <>
                    <h3 className="text-3xl font-bold">
                      {topIndustry.industry}
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      {topIndustry.count} Businesses
                    </p>
                  </>
                ) : (
                  <p className="text-zinc-400">
                    No data available
                  </p>
                )}

              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

                <div className="flex items-center gap-3 mb-4">

                  <Activity className="text-blue-400" />

                  <h2 className="text-xl font-semibold">
                    Top Country
                  </h2>

                </div>

                {topCountry ? (
                  <>
                    <h3 className="text-3xl font-bold">
                      {topCountry.country}
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      {topCountry.count} Businesses
                    </p>
                  </>
                ) : (
                  <p className="text-zinc-400">
                    No data available
                  </p>
                )}

              </div>

            </div>

            <StatsChart />

            <QuickActions />

            <RecentActivity />

          </>

        )}

      </div>
    </DashboardLayout>
  );
}