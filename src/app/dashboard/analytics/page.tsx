
export default function AnalyticsDashboard() {
  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-yellow-500 text-sm tracking-widest">
              ADMINISTRATION
            </p>
            <h1 className="text-3xl font-bold mt-2">
              Analytics Dashboard
            </h1>
          </div>

          <span className="text-green-400 text-sm">
            Dashboard
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            "Today's Visitors",
            "Total Page Views",
            "Active Users",
            "Monthly Visitors",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-[#111] p-6"
            >
              <p className="text-gray-400 text-sm">{item}</p>
              <p className="text-3xl font-bold mt-4">—</p>
              <p className="text-xs text-gray-500 mt-2">
                Waiting for Analytics API
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#111] p-8">
          <h2 className="text-xl font-semibold mb-4">
            Website Traffic
          </h2>
          <p className="text-gray-500">
            Google Analytics data will appear here.
          </p>
        </div>
      </div>
    </main>
  );
}
