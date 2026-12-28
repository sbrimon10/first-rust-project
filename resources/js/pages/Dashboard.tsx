import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Briefcase, TrendingUp, LayoutGrid } from 'lucide-react';

interface Props {
    name: string;
    email: string;
}

export default function Dashboard({ name, email }: Props) {
    const stats = [
        { title: 'Projects', value: '3', icon: Briefcase, trend: '+2 this month' },
        { title: 'Published', value: '3', icon: LayoutGrid, trend: 'All live' },
        { title: 'Drafts', value: '0', icon: Users, trend: 'No drafts' },
        { title: 'Visits', value: '0', icon: TrendingUp, trend: 'Tracking soon' },
    ];

    return (
        <AdminLayout>
            <Head title={`Dashboard — ${name}`} />

            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-serif font-bold tracking-tight">Dashboard</h1>
                    <p className="mt-2 text-[#64748b]">
                        Welcome back, {name}. Here&apos;s an overview of your portfolio.
                    </p>
                </div>

                {/* Stats cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => {
                        return (
                            <Card key={stat.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                    <Badge variant="outline">{stat.trend}</Badge>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-end gap-2">
                                        <span className="text-2xl font-bold">{stat.value}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Quick actions */}
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm font-medium">Quick actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Link
                                    href="/portfolio"
                                    className="flex items-center gap-2 rounded-md border border-[#e2e8f0] bg-[#FDFDFC] px-4 py-3 text-sm font-medium text-[#1b1b18] hover:bg-[#f1f5f9] transition"
                                >
                                    <Briefcase size={16} className="mr-2" />
                                    View your portfolio
                                </Link>
                                <Link
                                    href="/home/grid"
                                    className="flex items-center gap-2 rounded-md border border-[#e2e8f0] bg-[#FDFDFC] px-4 py-3 text-sm font-medium text-[#1b1b18] hover:bg-[#f1f5f9] transition"
                                >
                                    <LayoutGrid size={16} className="mr-2" />
                                    Browse home layouts
                                </Link>
                                <Link
                                    href="/about"
                                    className="flex items-center gap-2 rounded-md border border-[#e2e8f0] bg-[#FDFDFC] px-4 py-3 text-sm font-medium text-[#1b1b18] hover:bg-[#f1f5f9] transition"
                                >
                                    <Users size={16} className="mr-2" />
                                    Edit your about page
                                </Link>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm font-medium">Signed in as</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-[#e2e8f0] bg-[#FDFDFC]">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b1b18] text-[#FDFDFC] text-sm font-medium">
                                        {name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-medium">{name}</p>
                                        <p className="text-xs text-[#64748b]">{email}</p>
                                    </div>
                                </div>
                                <p className="text-[#64748b] text-sm">
                                    Manage your portfolio projects and account settings from the admin area.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
