"use client";

import dynamic from "next/dynamic";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import { navItems } from "@/lib/nav";

// Dynamically import Silk to avoid SSR issues
const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export default function ContactPage() {
  return (
    <>
      {/* Navigation */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={navItems} />
      </div>

      {/* Main Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-28 pb-24 overflow-hidden">
        {/* 🎨 Animated Gradient Background */}
        <div
          className="absolute inset-0 -z-20 bg-linear-to-br from-fuchsia-600 via-cyan-500 to-indigo-600 bg-size-[400%_400%] animate-gradient"
        />

        {/* 🌊 Silk Motion */}
        <div className="absolute inset-0 -z-10">
          <Silk speed={3.5} noiseIntensity={0.6} />
        </div>

        {/* Contact Form */}
        <form className="w-full max-w-md space-y-4 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
          <h2 className="text-3xl font-semibold text-center text-white mb-4">Contact</h2>

          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-white/70"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-white/70"
          />
          <textarea
            placeholder="Message"
            rows={4}
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-white/70"
          />

          <button className="w-full py-3 rounded-xl bg-cyan-500 text-black font-medium hover:scale-105 transition">
            Send Message
          </button>
        </form>
      </section>

      <Footer />

      {/* Tailwind Gradient Animation */}
      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
      `}</style>
    </>
  );
}
