import { ShieldCheck, Globe, FileText } from "lucide-react";
export default function Featured() {
  const features = [
  {
    title: "Secure Escrow",
    description:
      "Protect every transaction with smart contract powered escrow.",
    icon: ShieldCheck,
  },
  {
    title: "Global Payments",
    description:
      "Send and receive stablecoin payments instantly across borders.",
    icon: Globe,
  },
  {
    title: "Invoice Management",
    description:
      "Create, track, and manage invoices with ease for your business.",
    icon: FileText,
  },
];

  return (
    <section
    id="features"
    className="py-20 bg-slate-900"
  >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">
            Powerful Features
          </h2>

          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Everything you need to manage secure payments and invoices in one
            place.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl bg-slate-800 p-8 border border-slate-700 hover:border-blue-500 transition"
            >
              <div className="mb-5">
  {(() => {
    const Icon = feature.icon;
    return (
      <Icon
        size={48}
        className="text-blue-500"
        strokeWidth={1.8}
      />
    );
  })()}
</div>

              <h3 className="text-2xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}