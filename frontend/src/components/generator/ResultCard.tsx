interface Props {
  title: string;
  children: React.ReactNode;
}

export default function ResultCard({ title, children }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>

      <div className="text-zinc-300 leading-7">
        {children}
      </div>
    </div>
  );
}