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

export default function Grid({ projects }: Props) {
    return (
        <AppLayout>
            <Head title="Grid Layout — DevPortfolio" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold tracking-tight">My work</h1>
                    <p className="mt-2 text-[#706f6c]">
                        A selection of projects built as a full stack Laravel developer.
                    </p>
                </div>

                {/* Project grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <article
                                key={project.id}
                                className="group rounded-lg border border-[#e3e3e0] bg-white overflow-hidden hover:shadow-xl transition"
                            >
                                <div className="relative h-48 overflow-hidden">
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
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-lg mb-1 group-hover:text-[#F53003] transition">
                                        {project.title}
                                    </h3>
                                    {project.subtitle && (
                                        <p className="text-sm text-[#706f6c] mb-3">{project.subtitle}</p>
                                    )}
                                    <p className="text-sm text-[#706f6c] mb-4 line-clamp-2">{project.description}</p>
                                    <Link
                                        href={`/portfolio/${project.slug}`}
                                        className="inline-flex items-center gap-1 rounded-md border border-transparent bg-[#1b1b18] px-4 py-2 text-xs font-semibold text-white hover:bg-black transition"
                                    >
                                        View project <span aria-hidden="true">→</span>
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-3 py-20 text-center">
                            <p className="text-[#706f6c]">No projects yet.</p>
                            <Link
                                href="/about"
                                className="mt-4 inline-block text-sm font-medium text-[#1b1b18] hover:underline"
                            >
                                Learn more
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
