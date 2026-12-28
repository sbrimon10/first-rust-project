import { Head } from '@inertiajs/react';
import { Link, router, usePage } from '@inertiajs/react';
import { LucideProps } from 'lucide-react';
import { Menu, Home, LayoutGrid, Layout, Briefcase, User, LogOut, LogIn, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Icons: Record<string, React.ElementType<LucideProps>> = {
    Menu,
    Home,
    LayoutGrid,
    Layout,
    Briefcase,
    User,
    LogOut,
    LogIn,
    ArrowRight,
};

interface NavItem {
    href: string;
    label: string;
    icon: keyof typeof Icons;
    authOnly?: boolean;
    guestOnly?: boolean;
}

const navItems: NavItem[] = [
    { href: '/', label: 'Home', icon: 'Home' },
    { href: '/home/grid', label: 'Grid', icon: 'LayoutGrid' },
    { href: '/home/minimal', label: 'Minimal', icon: 'Layout' },
    { href: '/portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { href: '/about', label: 'About', icon: 'User' },
];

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

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    const page = usePage<PageData>();
    const { user } = page.props;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18]">
            <Head title={user ? `${user.name} — Dashboard` : 'DevPortfolio'} />

            {/* Top navigation */}
            <nav className="border-b border-[#e3e3e0] bg-white sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Brand */}
                        <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl tracking-tight">
                            DevPortfolio
                        </Link>

                        {/* Desktop nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navItems.map((item) => {
                                if (item.authOnly && !user) return null;
                                if (item.guestOnly && user) return null;
                                const Icon = Icons[item.icon];
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#f8fafc] hover:text-[#F53003]"
                                    >
                                        <Icon size={16} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                            {user ? (
                                <>
                                    <Link
                                        href="/dashboard"
                                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#f8fafc] hover:text-[#F53003]"
                                    >
                                        <LayoutGrid size={16} />
                                        Dashboard
                                    </Link>
                                    <div className="relative">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" size="sm" className="flex items-center gap-2">
                                                    <Avatar className="h-8 w-8 rounded-full">
                                                        <AvatarFallback className="flex items-center justify-center">
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <span className="hidden sm:inline">{user.name}</span>
                                                    <Menu size={14} className="ml-2" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-56">
                                                <DropdownMenuLabel className="font-normal text-[#706f6c]">
                                                    {user.name}
                                                </DropdownMenuLabel>
                                                <Separator className="my-2" />
                                                <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                                                    <LogOut size={14} className="mr-2" />
                                                    Sign out
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link
                                        href="/login"
                                        className="text-sm font-medium text-[#1b1b18] hover:text-[#F53003] transition"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="rounded-md border border-transparent bg-[#1b1b18] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black transition"
                                    >
                                        Get started
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center">
                            <Button variant="ghost" size="icon" className="text-[#1b1b18]">
                                <Menu size={20} />
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {page.props.status && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
                    <div
                        className="rounded-md bg-[#f0fdf4] border border-[#bbf7d0] px-4 py-3 text-sm text-[#14532d]"
                        role="alert"
                    >
                        {page.props.status}
                    </div>
                </div>
            )}

            <main>{children}</main>
        </div>
    );
}
