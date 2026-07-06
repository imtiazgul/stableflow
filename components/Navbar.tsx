"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 py-5 backdrop-blur">
      <a
        href="#"
        className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition"
      >
        StableFlow
      </a>

      <div className="hidden md:flex items-center gap-8 text-slate-300">
        <a href="#features" className="hover:text-white transition">
          Features
        </a>

        <a href="#docs" className="hover:text-white transition">
  Docs
</a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          GitHub
        </a>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <a
  href="/dashboard"
  className="hidden md:block rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700 transition"
>
  Launch App
</a>
      </div>
      {isOpen && (
  <div className="absolute left-0 top-full w-full border-b border-slate-800 bg-slate-950 md:hidden">
    <div className="flex flex-col px-6 py-4 text-slate-300">

      <a
        href="#features"
        className="py-3 hover:text-white"
        onClick={() => setIsOpen(false)}
      >
        Features
      </a>

      <a
        href="#"
        className="py-3 hover:text-white"
        onClick={() => setIsOpen(false)}
      >
        Docs
      </a>

      <a
        href="https://github.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="py-3 hover:text-white"
        onClick={() => setIsOpen(false)}
      >
        GitHub
      </a>

      <a
        href="#launch"
        className="mt-4 rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold hover:bg-blue-700 transition"
        onClick={() => setIsOpen(false)}
      >
        Launch App
      </a>

    </div>
  </div>
)}
    </nav>
  );
}