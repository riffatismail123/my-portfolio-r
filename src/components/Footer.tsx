export default function Footer({ className = "" }: { className?: string }) {
return (
<footer className={`py-6 text-center text-white/60 ${className}`}>
© {new Date().getFullYear()} • Built with Next.js, TypeScript & Tailwind
</footer>
);
}