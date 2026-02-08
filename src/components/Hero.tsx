"use client";


export default function Hero() {
return (
<section className="flex min-h-screen flex-col items-center justify-center text-center px-6">
<h1 className="text-6xl md:text-8xl font-bold bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
AI Automation Developer
</h1>
<p className="mt-6 max-w-2xl text-white/80 text-lg">
Building intelligent systems, modern UIs, and scalable web platforms.
</p>


<div className="mt-10 flex gap-6">
<a href="/projects" className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-medium hover:scale-105 transition">
View Projects
</a>
<a href="/contact" className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition">
Contact Me
</a>
</div>
</section>
);
}