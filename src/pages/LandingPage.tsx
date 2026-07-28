export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
          Personal Finance • AI Powered
        </p>

        <h1 className="mb-6 text-6xl font-extrabold tracking-tight">
          Expense Tracker Pro
        </h1>

        <p className="mb-10 max-w-2xl text-xl text-slate-300">
          Track expenses, budgets, investments and cash flow in one beautiful
          dashboard.
        </p>

        <div className="flex gap-4">
          <button className="rounded-xl bg-cyan-500 px-8 py-3 font-semibold text-black hover:bg-cyan-400">
            Get Started
          </button>

          <button className="rounded-xl border border-slate-600 px-8 py-3 hover:bg-slate-800">
            Live Demo
          </button>
        </div>
      </section>
    </main>
  );
}