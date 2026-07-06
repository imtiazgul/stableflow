export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-blue-500">
              StableFlow
            </h2>

            <p className="mt-4 text-slate-400">
              Smart Stablecoin Escrow & Invoice Platform built on Arc and
              Circle for modern businesses.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2 text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  Features
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Documentation
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Launch App
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Connect
            </h3>

            <ul className="mt-4 space-y-2 text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition">
                  GitHub
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  X (Twitter)
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} StableFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}