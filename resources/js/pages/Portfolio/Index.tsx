import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';

interface Project {
    id: number;
    title: string;
    subtitle: string | null;
    description: string;
    image_url: string | null;
    slug: string;
}

interface Props {
    projects: Project[];
}

export default function PortfolioIndex({ projects }: Props) {
    return (
        <AppLayout>
            <Head title="Portfolio — DevPortfolio" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold tracking-tight">Portfolio</h1>
                    <p className="mt-2 text-[#706f6c]">
                        Selected projects from my work as a full stack Laravel developer.
                    </p>
                </div>

                {projects.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <article
                                key={project.id}
                                className="rounded-lg border border-[#e3e3e0] bg-white overflow-hidden hover:shadow-xl transition"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    {project.image_url ? (
                                        <img
                                            src={project.image_url}
                                            alt={project.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-[#f8fafc]">
                                            <span className="text-[#c4c4c4] text-sm font-medium">No image</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-lg mb-2 group-hover:text-[#F53003] transition">
                                        {project.title}
                                    </h3>
                                    {project.subtitle && (
                                        <p className="text-sm text-[#706f6c] mb-3">{project.subtitle}</p>
                                    )}
                                    <p className="text-sm text-[#706f6c] mb-4 line-clamp-3">{project.description}</p>
                                    <Link
                                        href={`/portfolio/${project.slug}`}
                                        className="rounded-md border border-transparent bg-[#1b1b18] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-black transition"
                                    >
                                        View project
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center">
                        <p className="text-[#706f6c]">No projects to display.</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
