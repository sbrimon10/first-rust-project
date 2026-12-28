import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';
import { ArrowRight, Code2, Globe, Mail } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Landing() {
    return (
        <PublicLayout>
            <Head title="Home — DevPortfolio" />

            {/* Hero */}
            <div className="relative overflow-hidden bg-[#1b1b18] text-[#FDFDFC] py-20 lg:py-32">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight mb-6">
                        Full stack Laravel developer <span className="text-[#F53003]">building for the web.</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-[#FDFDFC]/90 max-w-2xl mx-auto mb-10">
                        I craft modern full-stack applications with Laravel for Rust, React, Inertia, and Tailwind CSS —
                        from database schema to pixel-perfect frontend.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-2 rounded-md border border-transparent bg-[#FDFDFC] px-8 py-3 text-sm font-semibold text-[#1b1b18] shadow-sm hover:bg-[#e3e3e0] transition"
                        >
                            View portfolio <ArrowRight size={18} />
                        </Link>
                        <Link
                            href="/home/grid"
                            className="inline-flex items-center gap-2 rounded-md border border-[#FDFDFC]/30 bg-transparent px-8 py-3 text-sm font-semibold text-[#FDFDFC] hover:bg-[#FDFDFC]/10 transition"
                        >
                            Explore layouts
                        </Link>
                    </div>
                </div>
            </div>

            {/* Highlights */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-2xl font-serif font-bold tracking-tight mb-10 text-center">Built with</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                        {
                            title: 'Laravel (Rust)',
                            body: 'Robust, elegant backend with authentication, ORM, and queues.',
                            icon: Code2,
                        },
                        {
                            title: 'React + Inertia',
                            body: 'Modern single-page experience without building an API.',
                            icon: Globe,
                        },
                        {
                            title: 'Tailwind CSS',
                            body: 'Utility-first styling for responsive, polished UIs.',
                            icon: Mail,
                        },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <Card key={item.title} className="p-6 hover:border-[#1b1b18]/50 transition">
                                <div className="w-10 h-10 rounded-lg bg-[#1b1b18]/10 flex items-center justify-center mb-4">
                                    <Icon size={20} />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                                <p className="text-[#706f6c] text-sm">{item.body}</p>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* CTA */}
            <div className="bg-[#FDFDFC] border-t border-[#e3e3e0] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-serif font-bold tracking-tight mb-4">Ready to work together?</h2>
                    <p className="text-[#706f6c] mb-8">Let&apos;s build your next full-stack application.</p>
                    <Link
                        href="/about"
                        className="rounded-md border border-transparent bg-[#1b1b18] px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black transition"
                    >
                        Get in touch
                    </Link>
                </div>
            </div>
        </PublicLayout>
    );
}
