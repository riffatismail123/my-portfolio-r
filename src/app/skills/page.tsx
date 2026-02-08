"use client";

import dynamic from "next/dynamic";
import Footer from "@/components/Footer";
import GooeyNav from "@/components/GooeyNav";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

const skills = [
  {
    title: "Next.js",
    desc: "Developing high-performance, SEO-friendly web applications by leveraging the App Router, Server Actions, and the full-stack framework.",
  },
  {
    title: "TypeScript",
    desc:  "Engineering robust, scalable systems with strict type safety to ensure code reliability and long-term maintainability.",
  },
  {
    title: "Tailwind CSS v4",
    desc:  "Crafting pixel-perfect, responsive user interfaces through utility-first CSS for rapid, consistent development.",
  },
  {
    title: "AI Automation",
    desc:  "Building intelligent workflows with n8n and API integrations to streamline operations and maximize productivity.",
  },
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function SkillsPage() {
  return (
    <>
      {/* 🧭 Navigation */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={navItems} />
      </div>

      {/* 🌈 Section */}
      <section className="relative overflow-hidden pt-28 pb-24">
        {/* 🎨 Animated Gradient Background */}
        <div className="absolute inset-0 -z-20 bg-size-[400%_400%]
          bg-linear-to-br from-pink-400 via-purple-800 to-blue-800
          animate-gradient"
        />

        {/* 🌊 Silk Motion */}
        <div className="absolute inset-0 -z-10">
          <Silk speed={3.5} noiseIntensity={0.6} />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6">
          {/* Heading */}
          <h2 className=" text-center text-3xl md:text-5xl font-bold text-white drop-shadow-[0_0_4px_#0ff] animate-pulse">
            Skills & Expertise
          </h2>

          {/* Description */}
          <p className="mx-auto mb-14 max-w-3xl mt-5 text-center text-white leading-relaxed">
            I specialize in building modern, scalable web applications that prioritize clean UI, robust engineering,
            and automation to ensure maintainable, high-performance solutions.
          </p>

          {/* Skills */}
          <div className="space-y-6 animate-float">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="
                  group relative overflow-hidden rounded-2xl
                  border-2 border-white/50
                  bg-white/10 backdrop-blur-xl
                  p-6 cursor-pointer
                  transition-all duration-500
                  hover:-translate-y-2
                  hover:border-cyan-400/60
                  hover:shadow-[0_0_50px_rgba(34,211,238,0.4)]
                "
              >
                {/* ✨ Moving Glow */}
                <span
                  className="
                    pointer-events-none absolute inset-0
                    opacity-0 group-hover:opacity-100
                    bg-linear-to-r
                    from-transparent via-pink-500/30 to-transparent
                    animate-shimmer
                  "
                />

                <h3 className="
                  relative z-10 text-xl font-semibold
                  bg-linear-to-r from-cyan-300 to-fuchsia-400
                  bg-clip-text text-transparent">
                  {skill.title}
                </h3>

                <p className="relative z-10 mt-2 text-white">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
