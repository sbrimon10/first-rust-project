import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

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
        <PublicLayout>
            <Head title="Grid Layout — DevPortfolio" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-10">
                    <h1 className="text-3xl font-serif font-bold tracking-tight">My work</h1>
                    <p className="mt-2 text-[#706f6c]">
                        A selection of projects built as a full stack Laravel developer.
                    </p>
                </div>

                {/* Project grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <Card key={project.id} className="overflow-hidden hover:shadow-xl transition">
                                <div className="relative h-48 overflow-hidden">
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
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-lg">{project.title}</CardTitle>
                                    {project.subtitle && (
                                        <CardDescription className="text-sm">{project.subtitle}</CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-[#64748b] mb-4 line-clamp-2">{project.description}</p>
                                    <Link
                                        href={`/portfolio/${project.slug}`}
                                        className="inline-flex items-center gap-1 rounded-md border border-transparent bg-[#1b1b18] px-4 py-2 text-xs font-semibold text-white hover:bg-black transition"
                                    >
                                        View project <ArrowRight size={14} />
                                    </Link>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-3 py-24 text-center">
                            <p className="text-[#64748b] text-lg">No projects yet.</p>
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
        </PublicLayout>
    );
}
