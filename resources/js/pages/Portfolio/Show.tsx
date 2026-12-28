import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';

interface Portfolio {
    id: number;
    title: string;
    subtitle: string | null;
    description: string;
    body: string | null;
    image_url: string | null;
    slug: string;
}

interface Props {
    portfolio: Portfolio;
}

export default function PortfolioShow({ portfolio }: Props) {
    return (
        <PublicLayout>
            <Head title={`${portfolio.title} — DevPortfolio`} />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1b1b18] hover:underline mb-6"
                >
                    ← Back to portfolio
                </Link>

                <article className="bg-white rounded-lg border border-[#e3e3e0] p-8 sm:p-12 shadow-sm">
                    <div className="mb-6">
                        {portfolio.subtitle && (
                            <p className="text-sm font-semibold text-[#F53003] uppercase tracking-wider mb-2">
                                {portfolio.subtitle}
                            </p>
                        )}
                        <h1 className="text-3xl font-serif font-bold tracking-tight mb-4">{portfolio.title}</h1>
                        <p className="text-lg text-[#64748b] leading-relaxed">{portfolio.description}</p>
                    </div>

                    {portfolio.body && (
                        <div className="text-[#64748b] leading-relaxed mb-8 max-w-none whitespace-pre-wrap">
                            {portfolio.body}
                        </div>
                    )}

                    {portfolio.image_url && (
                        <div className="mb-8">
                            <img
                                src={portfolio.image_url}
                                alt={portfolio.title}
                                className="w-full h-auto rounded-lg border border-[#e3e3e0] shadow-sm"
                            />
                        </div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-[#e3e3e0]">
                        <Link href="/portfolio" className="text-sm font-medium text-[#1b1b18] hover:underline">
                            View all projects
                        </Link>
                    </div>
                </article>
            </div>
        </PublicLayout>
    );
}
