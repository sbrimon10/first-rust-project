import { Head } from '@inertiajs/react';
import { Link, router, usePage } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Props {
    [key: string]: unknown;
    user: User | null;
    status?: string;
}

interface AppLayoutProps {
    children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const page = usePage<Props>();
    const { user } = page.props;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18]">
            <Head title={user ? `${user.name} — Dashboard` : 'Portfolio'} />

            <nav className="border-b border-[#e3e3e0] bg-white sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link href="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
                            DevPortfolio
                        </Link>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                                <Link href="/" className="transition hover:text-[#1b1b18]/70">
                                    Home
                                </Link>
                                <Link href="/home/grid" className="transition hover:text-[#1b1b18]/70">
                                    Grid
                                </Link>
                                <Link href="/home/minimal" className="transition hover:text-[#1b1b18]/70">
                                    Minimal
                                </Link>
                                <Link href="/portfolio" className="transition hover:text-[#1b1b18]/70">
                                    Portfolio
                                </Link>
                                <Link href="/about" className="transition hover:text-[#1b1b18]/70">
                                    About
                                </Link>

                                {user ? (
                                    <>
                                        <Link href="/dashboard" className="transition hover:text-[#1b1b18]/70">
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="text-sm font-medium transition hover:text-[#1b1b18]/70"
                                        >
                                            Logout ({user.name})
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="transition hover:text-[#1b1b18]/70">
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="inline-flex items-center gap-2 rounded-sm border border-black bg-[#1b1b18] px-5 py-1.5 text-sm font-medium text-white hover:bg-black transition"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {page.props.status && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
                    <div className="rounded-md bg-[#f0fdf4] px-4 py-3 text-sm text-[#14532d]" role="alert">
                        {page.props.status}
                    </div>
                </div>
            )}

            <main>{children}</main>
        </div>
    );
}
