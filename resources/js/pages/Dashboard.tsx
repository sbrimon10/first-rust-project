import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';

interface Props {
    name: string;
    email: string;
}

export default function Dashboard({ name, email }: Props) {
    return (
        <AppLayout>
            <Head title={`Dashboard — ${name}`} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="mt-2 text-[#706f6c]">
                        Welcome back, {name}. Here&apos;s an overview of your portfolio.
                    </p>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                    <StatCard title="Projects" value="3" />
                    <StatCard title="Published" value="3" />
                    <StatCard title="Drafts" value="0" />
                    <StatCard title="Visits" value="0" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Quick actions */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg border border-[#e3e3e0] p-6 shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Quick actions</h3>
                            <div className="space-y-3">
                                <Link
                                    href="/portfolio"
                                    className="block px-4 py-3 rounded-md bg-[#f8fafc] border border-[#e2e8f0] text-sm font-medium text-[#1b1b18] hover:bg-[#1b1b18] hover:text-white transition"
                                >
                                    View your portfolio
                                </Link>
                                <Link
                                    href="/home/grid"
                                    className="block px-4 py-3 rounded-md bg-[#f8fafc] border border-[#e2e8f0] text-sm font-medium text-[#1b1b18] hover:bg-[#1b1b18] hover:text-white transition"
                                >
                                    Browse home layouts
                                </Link>
                                <Link
                                    href="/about"
                                    className="block px-4 py-3 rounded-md bg-[#f8fafc] border border-[#e2e8f0] text-sm font-medium text-[#1b1b18] hover:bg-[#1b1b18] hover:text-white transition"
                                >
                                    Edit your about page
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Recent projects */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg border border-[#e3e3e0] p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-lg">Your projects</h3>
                                <Link href="/portfolio" className="text-sm font-medium text-[#1b1b18] hover:underline">
                                    View all
                                </Link>
                            </div>
                            <p className="text-sm text-[#706f6c]">
                                Your portfolio projects appear here. Add them through your database or the admin area.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 bg-[#f8fafc] rounded-lg border border-[#e2e8f0] p-6">
                    <h3 className="font-semibold text-lg mb-3">Signed in as</h3>
                    <div className="space-y-1 text-sm">
                        <p>
                            <strong>Name:</strong> {name}
                        </p>
                        <p>
                            <strong>Email:</strong> {email}
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function StatCard({ title, value }: { title: string; value: string | number }) {
    return (
        <div className="bg-white rounded-lg border border-[#e3e3e0] p-6 shadow-sm">
            <p className="text-sm font-medium text-[#706f6c]">{title}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
        </div>
    );
}
