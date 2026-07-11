const prompts = [
  "AI Skin Care Clinic in USA",
  "Restaurant in Dubai",
  "Online Learning Platform",
  "Moving Company in New Zealand",
];

export default function PromptExamples() {
  return (
    <div className="mt-12">

      <h2 className="text-2xl font-bold">
        Example Prompts
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        {prompts.map((item) => (
          <button
            key={item}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-left transition hover:border-blue-500"
          >
            {item}
          </button>
        ))}

      </div>

    </div>
  );
}