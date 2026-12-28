import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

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
        <PublicLayout>
            <Head title="Portfolio — DevPortfolio" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-10">
                    <h1 className="text-3xl font-serif font-bold tracking-tight">Portfolio</h1>
                    <p className="mt-2 text-[#706f6c]">
                        Selected projects from my work as a full stack Laravel developer.
                    </p>
                </div>

                {projects.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <Card key={project.id} className="overflow-hidden hover:shadow-xl transition">
                                <div className="relative h-56 overflow-hidden">
                                    {project.image_url ? (
                                        <img
                                            src={project.image_url}
                                            alt={project.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-[#f8fafc]">
                                            <span className="text-[#94a3b8] text-sm font-medium">No image</span>
                                        </div>
                                    )}
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-lg">{project.title}</CardTitle>
                                    {project.subtitle && <p className="text-sm text-[#64748b]">{project.subtitle}</p>}
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-[#64748b] mb-4 line-clamp-3">{project.description}</p>
                                </CardContent>
                                <CardFooter>
                                    <Link
                                        href={`/portfolio/${project.slug}`}
                                        className="rounded-md border border-transparent bg-[#1b1b18] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-black transition"
                                    >
                                        View project
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        <p className="text-[#64748b] text-lg">No projects to display.</p>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
