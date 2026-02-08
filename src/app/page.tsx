"use client";

import dynamic from "next/dynamic";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import { navItems } from "@/lib/nav";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Animated Gradient Layer */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 animate-gradient-move bg-linear-to-r from-pink-500 via-purple-500 to-blue-500"></div>
        <div className="absolute inset-0 animate-gradient-move bg-linear-to-tr from-green-400 via-yellow-400 to-pink-400 mix-blend-overlay opacity-60"></div>
      </div>

      {/* Gooey Navigation */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={navItems} />
      </div>

      {/* Silk Animated Layer */}
      <div className="absolute inset-0 -z-10">
        <Silk speed={4} noiseIntensity={0.7} />
      </div>

      {/* Main Content */}

        

      <main className="flex min-h-screen flex-col items-center justify-center text-center  pt-10 px-6">
       
         <h1 className="text-3xl md:text-5xl font-bold px-6 bg-cyan-400 text-shadow-blue-900 bg-clip-text text-transparent animate-text-gradient">
          Welcome to my Portfolio
        </h1>
        <h2 className="text-6xl md:text-8xl gap-15 mt-10 font-bold drop-shadow-[0_0_4px_#0ff] animate-pulse bg-linear-to-r from-cyan-400 via-purple-500 to-pink-400 bg-clip-text text-transparent animate-text-gradient">
           
          Riffat Ismail
        </h2>
        <p className="mt-6 max-w-2xl text-white/80 text-lg">
         Generative and agentic AI Automation Developer building modern web experiences, scalable apps, and intelligent automation systems.
        </p>

        <div className="mt-10 flex gap-6">
          <a
            href="/projects"
            className="px-6 py-3 rounded-xl bg-cyan-300 text-black font-medium hover:scale-105 transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="px-6 py-3 rounded-xl bg-purple-300 text-black font-medium hover:scale-105 transition"
          >
            Contact Me
          </a>
        </div>
      </main>

      <Footer />

      {/* Tailwind Animations */}
      <style jsx global>{`
        /* Gradient Background Animation */
        @keyframes gradient-move {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-move {
          background-size: 200% 200%;
          animation: gradient-move 15s ease infinite;
        }

        /* Gradient Text Animation */
        @keyframes text-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-text-gradient {
          background-size: 200% 200%;
          animation: text-gradient 10s ease infinite;
        }
      `}</style>
    </div>
  );
}
