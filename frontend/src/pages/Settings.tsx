import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Settings() {
  const [company, setCompany] = useState("");
  const [provider, setProvider] = useState("Fireworks AI");
  const [theme, setTheme] = useState("Dark");
  const [autoSave, setAutoSave] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("datapoch_settings");

    if (saved) {
      const data = JSON.parse(saved);

      setCompany(data.company || "");
      setProvider(data.provider || "Fireworks AI");
      setTheme(data.theme || "Dark");
      setAutoSave(data.autoSave ?? true);
      setNotifications(data.notifications ?? true);
    }
  }, []);

  const saveSettings = () => {
    const data = {
      company,
      provider,
      theme,
      autoSave,
      notifications,
    };

    localStorage.setItem(
      "datapoch_settings",
      JSON.stringify(data)
    );

    alert("✅ Settings Saved Successfully");
  };

  const resetSettings = () => {
    localStorage.removeItem("datapoch_settings");

    setCompany("");
    setProvider("Fireworks AI");
    setTheme("Dark");
    setAutoSave(true);
    setNotifications(true);

    alert("✅ Settings Reset");
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold">
            ⚙ Settings
          </h1>

          <p className="mt-2 text-zinc-400">
            Configure your Datapoch AI Business OS
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 space-y-6">
          <div>
            <label className="mb-2 block">
              Company Name
            </label>

            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 p-4"
              placeholder="Datapoch"
            />
          </div>

          <div>
            <label className="mb-2 block">
              AI Provider
            </label>

            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 p-4"
            >
              <option>Fireworks AI</option>
              <option>OpenAI</option>
              <option>Gemini</option>
              <option>Ollama</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">
              Theme
            </label>

            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 p-4"
            >
              <option>Dark</option>
              <option>Light</option>
            </select>
          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={autoSave}
              onChange={(e) => setAutoSave(e.target.checked)}
            />

            Auto Save
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />

            Notifications
          </label>

          <div className="flex gap-4">
            <button
              onClick={saveSettings}
              className="rounded-xl bg-blue-600 px-6 py-3 hover:bg-blue-700"
            >
              Save Settings
            </button>

            <button
              onClick={resetSettings}
              className="rounded-xl bg-red-600 px-6 py-3 hover:bg-red-700"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}