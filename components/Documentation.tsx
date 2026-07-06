export default function Documentation() {
  const docs = [
    {
      title: "Create an Invoice",
      description:
        "Generate professional invoices in seconds and send them to clients.",
    },
    {
      title: "Escrow Payments",
      description:
        "Lock USDC payments into programmable escrow until conditions are met.",
    },
    {
      title: "Instant Settlement",
      description:
        "Release funds instantly with secure on-chain settlement powered by Arc.",
    },
  ];

  return (
    <section
      id="docs"
      className="bg-slate-900 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-white">
            Documentation
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Learn how StableFlow simplifies invoicing, escrow, and global
            stablecoin payments.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {docs.map((doc, index) => (
            <div
              key={index}
              className="rounded-3xl border border-slate-800 bg-slate-950 p-8 transition hover:border-blue-500 hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold text-white">
                {doc.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {doc.description}
              </p>

              <button className="mt-6 rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700 transition">
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}