export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900/20 via-slate-950 to-slate-950" />

      <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}
          <div>
            <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400">
              🚀 Built on Arc + Circle
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl">
              Stablecoin Payments
              <br />
              <span className="text-blue-500">& Smart Escrow</span>
              <br />
              for SMEs
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              StableFlow helps businesses create invoices, lock payments in
              programmable escrow, release funds automatically, and settle
              instantly using USDC on Arc.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
  href="/dashboard"
  className="inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700 transition"
>
  Launch Demo
</a>

              <a
  href="https://github.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex rounded-xl border border-slate-700 px-8 py-4 hover:bg-slate-800 transition"
>
  View GitHub
</a>
            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">
                Payment Dashboard
              </h3>

              <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                Live
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-slate-400 text-sm">Invoice #2048</p>
                <h4 className="mt-2 text-2xl font-bold">$12,500 USDC</h4>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <div className="flex justify-between">
                  <span>Escrow Status</span>
                  <span className="text-green-400">Secured</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <div className="flex justify-between">
                  <span>Settlement</span>
                  <span className="text-blue-400">Instant</span>
                </div>
              </div>

              <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition">
                Release Funds
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}