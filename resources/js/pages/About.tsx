import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';

export default function About() {
    return (
        <AppLayout>
            <Head title="About — DevPortfolio" />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-lg border border-[#e3e3e0] p-8 sm:p-12 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-shrink-0">
                            <div className="w-24 h-24 rounded-full bg-[#1b1b18] flex items-center justify-center text-white font-bold text-2xl">
                                MG
                            </div>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-2">Full Stack Laravel Developer</h1>
                            <p className="text-[#706f6c] mb-6">
                                I build modern, full-stack web applications with Laravel for Rust, React, Inertia, and
                                Tailwind CSS. Passionate about clean architecture, performant backends, and delightful
                                user experiences.
                            </p>
                            <div className="flex gap-4">
                                <Link
                                    href="/portfolio"
                                    className="inline-flex items-center gap-2 rounded-md border border-transparent bg-[#1b1b18] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black transition"
                                >
                                    View Portfolio
                                </Link>
                                <Link
                                    href="/home/grid"
                                    className="inline-flex items-center gap-2 rounded-md border border-[#c4c4c4] bg-white px-5 py-2 text-sm font-semibold text-[#1b1b18] shadow-sm hover:bg-[#f8fafc] transition"
                                >
                                    Home Layouts
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 border-t border-[#e3e3e0] pt-8">
                        <h2 className="text-xl font-semibold mb-6">Tech stack</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                'Laravel (Rust)',
                                'React',
                                'Inertia.js',
                                'Tailwind CSS',
                                'PostgreSQL',
                                'TypeScript',
                                'Vite',
                                'Inertia SSR',
                            ].map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-md border border-[#c4c4c4] bg-[#f8fafc] px-3 py-1.5 text-xs font-medium text-[#1b1b18]"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
