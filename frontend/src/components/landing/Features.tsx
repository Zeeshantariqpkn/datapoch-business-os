import { motion } from "framer-motion";
import {
  Brain,
  BarChart3,
  Globe,
  Search,
  Sparkles,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Business Planner",
    description: "Generate complete business plans in seconds.",
  },
  {
    icon: Globe,
    title: "Website Generator",
    description: "Create landing page content with AI.",
  },
  {
    icon: Search,
    title: "SEO Optimizer",
    description: "Keywords, blogs and ranking strategy.",
  },
  {
    icon: Sparkles,
    title: "Marketing Agent",
    description: "Emails, social media and campaigns.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Business KPIs and growth insights.",
  },
  {
    icon: Rocket,
    title: "Launch Assistant",
    description: "Everything ready for your startup.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-8 py-24"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-16 text-center text-5xl font-bold"
      >
        Everything in one platform
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur-xl transition"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                <Icon size={28} />
              </div>

              <h3 className="mb-3 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="text-zinc-400">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}