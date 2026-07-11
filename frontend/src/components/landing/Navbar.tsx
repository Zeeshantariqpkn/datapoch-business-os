import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
        <h1 className="text-xl font-bold tracking-wide">
          Datapoch AI
        </h1>

        <nav className="hidden gap-8 md:flex">
          <a href="#features" className="hover:text-blue-400">
            Features
          </a>

          <a href="#pricing" className="hover:text-blue-400">
            Pricing
          </a>

          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>
        </nav>

        <Link
          to="/dashboard"
          className="rounded-xl bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-700"
        >
          Launch App
        </Link>
      </div>
    </header>
  );
}