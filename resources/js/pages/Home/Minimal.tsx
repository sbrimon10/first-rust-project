import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';

export default function Minimal() {
    return (
        <PublicLayout>
            <Head title="Minimal Layout — DevPortfolio" />

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-[#1b1b18]">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-serif font-bold tracking-tight mb-6 leading-tight">
                        Simplicity in every line of code.
                    </h1>
                    <p className="text-xl text-[#64748b] leading-relaxed max-w-lg mx-auto">
                        Clean architecture. Expressive code. A personal portfolio designed for clarity and focus — built
                        with Laravel for Rust and React.
                    </p>
                </div>

                <div className="space-y-16">
                    <section>
                        <h2 className="text-3xl font-serif font-bold mb-4">Approach</h2>
                        <p className="text-lg text-[#64748b] leading-relaxed">
                            I believe great software starts with understanding the problem, not the tools. Whether
                            it&apos;s a Laravel backend, a React interface, or a database schema, I prioritize
                            maintainability, performance, and a great developer experience.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-serif font-bold mb-4">Focus</h2>
                        <ul className="space-y-4 text-lg text-[#64748b] leading-relaxed list-disc pl-6">
                            <li>Full stack Laravel applications</li>
                            <li>API-first architecture</li>
                            <li>Responsive React frontends</li>
                            <li>Database design and optimization</li>
                        </ul>
                    </section>

                    <section className="pt-8 border-t border-[#c4c4c4]/30">
                        <p className="text-lg text-[#64748b] leading-relaxed mb-6">
                            Interested in working together? Let&apos;s talk about your next project.
                        </p>
                        <Link
                            href="/about"
                            className="inline-block rounded-md border border-transparent bg-[#1b1b18] px-6 py-2.5 text-sm font-semibold text-white hover:bg-black transition"
                        >
                            Get in touch
                        </Link>
                    </section>
                </div>
            </div>
        </PublicLayout>
    );
}
