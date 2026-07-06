export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Startup Founder",
      quote:
        "StableFlow made our international payments effortless. Transactions settle quickly and the interface is incredibly simple.",
    },
    {
      name: "Michael Rodriguez",
      role: "Freelancer",
      quote:
        "I finally found a payment platform that's fast, secure, and easy to use. Highly recommended.",
    },
    {
      name: "Emma Wilson",
      role: "Business Owner",
      quote:
        "Managing global transactions has never been easier. StableFlow has saved us both time and money.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Testimonials
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Loved by businesses worldwide
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Thousands of users trust StableFlow for secure, fast, and reliable
            financial transactions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition"
            >
              <div className="text-yellow-400 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 italic mb-6">
                "{item.quote}"
              </p>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}