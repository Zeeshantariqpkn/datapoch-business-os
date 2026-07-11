import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="px-8 py-28">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-blue-600/30 bg-gradient-to-r from-blue-700 to-cyan-600 p-16 text-center">

        <h2 className="text-5xl font-black">
          Ready to build with AI?
        </h2>

        <p className="mt-6 text-lg text-blue-100">
          Launch your business with intelligent AI agents.
        </p>

        <Link
          to="/dashboard"
          className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
        >
          Launch Dashboard
        </Link>
      </div>
    </section>
  );
}