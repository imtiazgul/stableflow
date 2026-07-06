export default function CTA() {
  return (
    <section
  id="launch"
  className="py-20 bg-blue-600"
>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Ready to simplify your payments?
        </h2>

        <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
          Join thousands of businesses and individuals using StableFlow for
          fast, secure, and reliable global transactions.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>

          <button className="px-8 py-4 border border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}