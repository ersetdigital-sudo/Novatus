export default function BeliLoading() {
  return (
    <main className="max-w-6xl mx-auto px-5 py-8">
      <div className="h-8 w-52 rounded-full bg-[#E4E1D8] animate-pulse" />
      <div className="flex gap-2 mt-6">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-10 w-28 rounded-full bg-[#E4E1D8] animate-pulse" />
        ))}
      </div>
      <div className="grid lg:grid-cols-[1fr_360px] gap-6 mt-4">
        <div className="card h-[420px] bg-[#F0EEE7] animate-pulse" />
        <div className="card h-72 bg-[#F0EEE7] animate-pulse" />
      </div>
    </main>
  );
}
