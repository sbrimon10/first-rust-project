import { Head } from '@inertiajs/react';
import { Link, router, usePage } from '@inertiajs/react';
import { LucideProps } from 'lucide-react';
import { LayoutDashboard, Users, Briefcase, Settings, LogOut, Menu, Plus, Edit, Trash2, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const Icons: Record<string, React.ElementType<LucideProps>> = {
    LayoutDashboard,
    Users,
    Briefcase,
    Settings,
    LogOut,
    Menu,
    Plus,
    Edit,
    Trash2,
    Shield,
};

interface UserData {
    id: number;
    name: string;
    email: string;
}

interface PageData {
    [key: string]: unknown;
    user: UserData | null;
    status?: string;
}

interface NavItem {
    href: string;
    label: string;
    icon: keyof typeof Icons;
}

const adminNavItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { href: '/portfolio/create', label: 'Create Project', icon: 'Plus' },
    { href: '/users', label: 'Users', icon: 'Users' },
    { href: '/settings', label: 'Settings', icon: 'Settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const page = usePage<PageData>();
    const { user } = page.props;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-[#1b1b18]">
            <Head title={user ? `${user.name} — Admin` : 'Admin'} />

            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="hidden w-64 flex-shrink-0 border-r border-[#e2e8f0] bg-white flex-col lg:flex">
                    <div className="flex h-16 items-center justify-between px-6 border-b border-[#e2e8f0]">
                        <Link href="/dashboard" className="font-serif font-bold text-xl tracking-tight">
                            DevPortfolio Admin
                        </Link>
                        <button className="lg:hidden p-1 text-[#1b1b18]">
                            <Menu size={20} />
                        </button>
                    </div>

                    <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                        {adminNavItems.map((item) => {
                            const Icon = Icons[item.icon];
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                        'text-[#1b1b18] bg-[#FDFDFC] shadow-sm border border-[#1b1b18]',
                                    )}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-[#e2e8f0]">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback className="flex items-center justify-center">
                                        {user?.name.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-medium">{user?.name}</p>
                                <p className="text-xs text-[#64748b]">{user?.email}</p>
                            </div>
                        </div>
                        <div className="mt-4">
                            <Button
                                onClick={handleLogout}
                                variant="outline"
                                className="w-full flex items-center gap-2 text-sm"
                            >
                                <LogOut size={16} className="mr-2" />
                                Sign out
                            </Button>
                        </div>
                    </div>
                </aside>

                {/* Main content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    <header className="h-16 border-b border-[#e2e8f0] bg-white flex items-center justify-between px-6 lg:px-8">
                        <div className="flex items-center gap-4">
                            <button className="lg:hidden p-1 text-[#1b1b18]">
                                <Menu size={20} />
                            </button>
                            <h1 className="text-lg font-semibold">Dashboard</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <Badge variant="secondary">Full Stack Laravel Developer</Badge>
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</div>
                </div>
            </div>
        </div>
    );
}
