"use client";

import Image from "next/image";
import Silk from "@/components/Silk";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  const items = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const projects = [
    {
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution built with Next.js, Stripe, and PostgreSQL.",
      image: "/modern-ecommerce-interface.png",
      tech: ["Next.js", "Stripe", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates.",
      image: "/task-management-dashboard.png",
      tech: ["React", "Socket.io", "MongoDB"],
      github: "#",
      demo: "#",
    },
       {
                title: "Weather Dashboard",
                description: "A responsive weather dashboard with location-based forecasts.",
                image: "/weath-2.jpg",
                tech: ["Vue.js", "Chart.js", "API"],
                github: "#",
                demo: "#",
              },
     {
      title: "Chat app",
      description: "A real-time chat application with instant messaging & updates",
      image: "/chat-app.jpg",
      tech: ["Next.js", "WebSockets","Tailwind"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <div className="relative w-full min-h-screen flex flex-col bg-[#050B1A] overflow-hidden">

      {/* Navbar */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={items} />
      </div>

      {/* Animated Gradient Background */}
      
        <div className="absolute inset-0 -z-10">
           <div className=" bg-linear-to-r from-pink-400 via-purple-500 to-blue-400 animate-gradient-x"></div>

     
       <Silk speed={5} scale={1} color="#1E90FF" noiseIntensity={1.5} rotation={0} />
      </div>

      {/* Main Content */}
      <main className="flex flex-col grow w-full items-center justify-start px-6 md:px-20 pt-40 gap-12">

        {/* Heading */}
        <h1 className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-lg text-center animate-pulse">
          Projects
        </h1>

        <p className="max-w-3xl text-center text-white/80 text-lg md:text-xl leading-relaxed">
          Browse responsively designed, expertly executed projects.
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 w-full justify-center">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative group rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105"
            >
              {/* Neon Border + Glow */}
              <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400/50 shadow-[0_0_20px_#0ff] pointer-events-none blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-700"></div>

              {/* Card Glass */}
              <div className="relative bg-[#0f1625]/70 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg">
                <div className="h-48 w-full relative overflow-hidden rounded-t-xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                </div>

                <div className="p-5 relative z-10">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/70 text-sm mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-full border border-cyan-400/40 text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Shine Animation */}
                <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-30 animate-shine"></div>
              </div>
            </div>
          ))}
        </div>

      </main>

      <Footer className="w-full" />

      {/* Tailwind Custom Animations */}
      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 15s ease infinite;
        }

        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shine {
          animation: shine 2s linear infinite;
        }
      `}</style>

    </div>
  );
}
