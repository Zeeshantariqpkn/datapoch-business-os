import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import api from "../../services/api";

interface Industry {
  industry: string;
  count: number;
}

interface DashboardStats {
  total_businesses: number;
  industries: Industry[];
  countries: {
    country: string;
    count: number;
  }[];
}

export default function StatsChart() {

  const [data, setData] = useState<Industry[]>([]);

  useEffect(() => {
    loadChart();
  }, []);

  const loadChart = async () => {
    try {

      const { data } = await api.get<DashboardStats>(
        "/dashboard/stats"
      );

      setData(data.industries);

    } catch (err) {

      console.error(err);

    }
  };

  return (

    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          📊 Businesses by Industry
        </h2>

        <p className="text-zinc-400">
          Real analytics from your generated businesses
        </p>

      </div>

      <div style={{ height: 350 }}>

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="industry" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#2563eb"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}