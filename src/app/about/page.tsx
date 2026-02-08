"use client";

import React from "react";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import { navItems } from "@/lib/nav";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={navItems} />
      </div>

      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x"></div>

        <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-10">
          
          <div className="flex flex-col max-w-xl relative gap-10">
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_0_4px_#0ff] animate-pulse">
              About Me
            </h1>
            
            <p className="text-white text-1xl text-justify leading-relaxed max-w-prose mx-auto ">
              A results-driven Creative Developer specializing in architecting modern, scalable web applications. Expertly leverages Next.js, TypeScript, and Tailwind CSS to build performant, maintainable front-end systems. Focused on integrating AI-powered automation to enhance user experiences, streamline workflows, and deliver intelligent digital solutions.
            </p>
          </div>

          <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-full overflow-hidden shadow-2xl border-4 border-white/30">
            <Image
              src="/riffat-prf.jpeg"
              alt="Profile"
              fill
              className="object-contain"
              priority
            />
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
