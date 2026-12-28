import { Head } from '@inertiajs/react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface Portfolio {
    id: number;
    title: string;
    slug: string;
    subtitle: string | null;
    description: string;
    body: string | null;
    image_url: string | null;
    published: boolean;
}

interface Props {
    portfolio: Portfolio;
}

export default function PortfolioEdit({ portfolio }: Props) {
    const { data, setData, errors, processing, hasErrors, put } = useForm({
        title: portfolio.title,
        slug: portfolio.slug,
        subtitle: portfolio.subtitle ?? '',
        description: portfolio.description,
        body: portfolio.body ?? '',
        image_url: portfolio.image_url ?? '',
        published: portfolio.published,
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        put(`/portfolio/${portfolio.id}`, {
            onSuccess: () => {
                // Reset form on success
            },
        });
    };

    const fieldError = (field: string) => (errors as Record<string, string>)[field];

    return (
        <AdminLayout>
            <Head title={`Edit ${portfolio.title} — DevPortfolio Admin`} />

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-1 text-sm font-medium text-[#1b1b18] hover:underline"
                        >
                            ← Back to portfolio
                        </Link>
                        <h1 className="text-2xl font-serif font-bold tracking-tight mt-2">Edit {portfolio.title}</h1>
                    </div>

                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to delete this project?')) {
                                router.delete(`/portfolio/${portfolio.id}`, {
                                    onSuccess: () => {
                                        window.location.href = '/portfolio';
                                    },
                                });
                            }
                        }}
                        disabled={processing}
                        className="px-4 py-2 text-sm font-semibold text-red-500 hover:text-red-700 transition"
                    >
                        Delete project
                    </button>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className={cn(
                                fieldError('title') ? 'border-red-500 focus:ring-red-500' : 'border-[#c4c4c4]',
                            )}
                        />
                        {fieldError('title') && <p className="mt-1 text-xs text-red-500">{fieldError('title')}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="slug">Slug</Label>
                        <Input
                            id="slug"
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className={cn(
                                fieldError('slug') ? 'border-red-500 focus:ring-red-500' : 'border-[#c4c4c4]',
                            )}
                        />
                        {fieldError('slug') && <p className="mt-1 text-xs text-red-500">{fieldError('slug')}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subtitle">Subtitle</Label>
                        <Input
                            id="subtitle"
                            type="text"
                            value={data.subtitle}
                            onChange={(e) => setData('subtitle', e.target.value)}
                            className="border-[#c4c4c4]"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Input
                            id="description"
                            type="text"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className={cn(
                                fieldError('description') ? 'border-red-500 focus:ring-red-500' : 'border-[#c4c4c4]',
                            )}
                        />
                        {fieldError('description') && (
                            <p className="mt-1 text-xs text-red-500">{fieldError('description')}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="body">Body (optional)</Label>
                        <textarea
                            id="body"
                            value={data.body}
                            onChange={(e) => setData('body', e.target.value)}
                            className="flex h-32 w-full rounded-md border border-[#c4c4c4] bg-[#FDFDFC] px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1b18] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            rows={6}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="image_url">Image URL (optional)</Label>
                        <Input
                            id="image_url"
                            type="url"
                            value={data.image_url}
                            onChange={(e) => setData('image_url', e.target.value)}
                            className={cn(
                                fieldError('image_url') ? 'border-red-500 focus:ring-red-500' : 'border-[#c4c4c4]',
                            )}
                        />
                        {fieldError('image_url') && (
                            <p className="mt-1 text-xs text-red-500">{fieldError('image_url')}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            id="published"
                            type="checkbox"
                            checked={data.published}
                            onChange={(e) => setData('published', e.target.checked)}
                            className="rounded border-[#c4c4c4] text-[#1b1b18] focus:ring-[#1b1b18] h-4 w-4"
                        />
                        <Label htmlFor="published" className="text-sm font-medium">
                            Published
                        </Label>
                    </div>

                    {hasErrors && (
                        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                            Please fix the errors above and try again.
                        </div>
                    )}

                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 flex justify-center rounded-md border border-transparent bg-[#1b1b18] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black disabled:opacity-70 transition"
                        >
                            {processing ? 'Updating...' : 'Update Project'}
                        </button>
                        <Link
                            href={`/portfolio/${portfolio.slug}`}
                            className="flex justify-center rounded-md border border-[#c4c4c4] bg-[#FDFDFC] px-4 py-2 text-sm font-semibold text-[#1b1b18] hover:bg-[#f8fafc] transition"
                        >
                            View project
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
