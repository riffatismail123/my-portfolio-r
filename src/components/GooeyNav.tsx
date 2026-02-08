"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";


interface NavItem {
label: string;
href: string;
}


export default function GooeyNav({ items }: { items: NavItem[] }) {
const pathname = usePathname();


return (
<nav className="relative flex gap-2 rounded-full bg-black/40 p-2 backdrop-blur-md border border-white/10">
{items.map((item) => {
const active = pathname === item.href;
return (
<Link
key={item.href}
href={item.href}
className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
${active ? "text-black" : "text-white/80 hover:text-white"}`}
>
{active && (
<span className="absolute inset-0 rounded-full bg-cyan-400 blur-md" />
)}
<span className={`relative z-10 ${active && "text-black"}`}>{item.label}</span>
</Link>
);
})}
</nav>
);
}