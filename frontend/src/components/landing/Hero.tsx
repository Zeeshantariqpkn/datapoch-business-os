import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-8">
      <div className="max-w-5xl text-center">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black leading-tight md:text-8xl"
        >
          Build & Grow
          <br />
          Your Business
          <span className="text-blue-500"> with AI</span>
        </motion.h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400">
          Generate business plans, websites, SEO, marketing campaigns,
          and analytics using intelligent AI agents.
        </p>

        <Link
          to="/dashboard"
          className="mt-10 inline-block rounded-xl bg-blue-600 px-8 py-4 text-lg transition hover:bg-blue-700"
        >
          Start Building
        </Link>
      </div>
    </section>
  );
}