export default function Stats() {
  const stats = [
    {
      value: "10,000+",
      label: "Businesses",
    },
    {
      value: "$25M+",
      label: "Payments Processed",
    },
    {
      value: "120+",
      label: "Countries",
    },
    {
      value: "99.9%",
      label: "Uptime",
    },
  ];

  return (
    <section className="bg-slate-950 py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
  key={index}
  className="group rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-blue-500/20"
>
            <h3 className="text-5xl font-extrabold text-blue-500 transition-transform duration-300 group-hover:scale-110">
              {stat.value}
            </h3>

            <p className="mt-4 text-lg text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}