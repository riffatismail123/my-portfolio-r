interface SectionProps {
title: string;
children: React.ReactNode;
}


export default function Section({ title, children }: SectionProps) {
return (
<section className="py-24 px-6">
<div className="mx-auto max-w-5xl">
<h2 className="mb-8 text-4xl font-semibold text-center">{title}</h2>
{children}
</div>
</section>
);
}