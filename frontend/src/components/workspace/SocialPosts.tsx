interface Props {
  content?: string;
}

export default function SocialPosts({
  content = "",
}: Props) {

  const copyContent = () => {
    navigator.clipboard.writeText(content);
    alert("Social posts copied!");
  };

  const downloadContent = () => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "social-posts.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-8">

        <h2 className="text-3xl font-bold">
          📱 AI Social Media Generator
        </h2>

        <p className="mt-2 text-zinc-200">
          AI generated content for all major social platforms.
        </p>

      </div>

      <div className="flex gap-3">

        <button
          onClick={copyContent}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          📋 Copy
        </button>

        <button
          onClick={downloadContent}
          className="rounded-xl bg-green-600 px-5 py-3 hover:bg-green-700"
        >
          ⬇ Download
        </button>

        <button
          onClick={() => window.print()}
          className="rounded-xl bg-orange-600 px-5 py-3 hover:bg-orange-700"
        >
          🖨 Print
        </button>

      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">

        {content ? (

          <pre className="whitespace-pre-wrap leading-8 text-zinc-300">
            {content}
          </pre>

        ) : (

          <div className="grid gap-5">

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                💼 LinkedIn Post
              </h3>

              <p className="text-zinc-400">
                Professional content to attract business clients and build authority.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📘 Facebook Post
              </h3>

              <p className="text-zinc-400">
                Customer engagement and promotional campaigns.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                📸 Instagram Caption
              </h3>

              <p className="text-zinc-400">
                Attractive captions with emojis and hashtags.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🐦 X (Twitter) Post
              </h3>

              <p className="text-zinc-400">
                Short, engaging content for maximum reach.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                🎥 TikTok / Reels Idea
              </h3>

              <p className="text-zinc-400">
                Viral short-form video concepts and hooks.
              </p>
            </div>

            <div className="rounded-xl bg-zinc-950 p-5">
              <h3 className="text-xl font-bold mb-2">
                #️⃣ Trending Hashtags
              </h3>

              <p className="text-zinc-400">
                AI will generate relevant hashtags for your niche.
              </p>
            </div>

          </div>

        )}

      </div>

    </div>
  );
}