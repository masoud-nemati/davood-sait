
import {
  Users,
  Eye,
  Activity,
  CalendarDays,
  MapPin,
  FileText,
  TrendingUp,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    title: "Today's Visitors",
    value: "—",
    description: "Visitors today",
    icon: Users,
  },
  {
    title: "Total Page Views",
    value: "—",
    description: "All-time page views",
    icon: Eye,
  },
  {
    title: "Active Users",
    value: "—",
    description: "Currently active",
    icon: Activity,
  },
  {
    title: "Monthly Visitors",
    value: "—",
    description: "Visitors this month",
    icon: CalendarDays,
  },
];

const reports = [
  {
    title: "Top Locations",
    description: "See where your visitors come from.",
    icon: MapPin,
  },
  {
    title: "Popular Pages",
    description: "Discover your most visited pages.",
    icon: FileText,
  },
  {
    title: "User Activity",
    description: "Review visitor activity on your website.",
    icon: TrendingUp,
  },
];

export default function AnalyticsDashboard() {
  return (
    <main className="min-h-screen bg-[#080808] p-5 text-white md:p-10">
      <div className="mx-auto max-w-7xl space-y-10">

        {/* Header */}
        <header className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.25em] text-yellow-500">
              Admin Panel
            </p>

            <h1 className="text-3xl font-bold md:text-4xl">
              Analytics Dashboard
            </h1>

            <p className="mt-3 text-sm text-gray-400">
              Monitor your website performance and visitor statistics.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#151515] px-4 py-3">
            <Activity className="h-5 w-5 text-yellow-500" />
            <span className="text-sm text-gray-300">
              Analytics integration pending
            </span>
          </div>
        </header>

        {/* Statistics */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-yellow-500" />
            <h2 className="text-xl font-semibold">Website Overview</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-6 transition hover:border-yellow-500/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-gray-400">{item.title}</p>

                    <div className="rounded-xl bg-yellow-500/10 p-3">
                      <Icon className="h-5 w-5 text-yellow-500" />
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold">{item.value}</h3>

                  <p className="mt-2 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Traffic */}
        <section className="rounded-2xl border border-white/10 bg-[#141414] p-6 md:p-8">
          <div className="mb-8 flex items-center gap-3">
            <BarChart3 className="h-6 w-6 text-yellow-500" />

            <div>
              <h2 className="text-xl font-semibold">Website Traffic</h2>
              <p className="mt-1 text-sm text-gray-500">
                Visitor traffic overview
              </p>
            </div>
          </div>

          <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 p-6 text-center">
            <BarChart3 className="mb-4 h-12 w-12 text-gray-600" />

            <p className="font-medium text-gray-300">
              Waiting for Analytics API
            </p>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              Traffic charts will appear here after connecting the analytics
              data source.
            </p>
          </div>
        </section>

        {/* Reports */}
        <section>
          <h2 className="mb-5 text-xl font-semibold">Quick Reports</h2>

          <div className="grid gap-5 md:grid-cols-3">
            {reports.map((report) => {
              const Icon = report.icon;

              return (
                <div
                  key={report.title}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-6"
                >
                  <Icon className="mb-5 h-7 w-7 text-yellow-500" />

                  <h3 className="font-semibold">{report.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {report.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Masoud Nemati — Admin Dashboard
        </footer>

      </div>
    </main>
  );
}
