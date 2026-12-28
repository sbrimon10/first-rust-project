import { Head } from '@inertiajs/react';
import { Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/layouts/PublicLayout';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export default function Login() {
    const { data, setData, errors, processing, hasErrors, post } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post('/login');
    };

    const fieldError = (field: string) => (errors as Record<string, string>)[field];

    return (
        <PublicLayout>
            <Head title="Log in — DevPortfolio" />

            <div className="min-h-screen flex items-center justify-center bg-[#FDFDFC] px-6">
                <div className="max-w-md w-full">
                    <div className="bg-white rounded-lg border border-[#e3e3e0] p-8 sm:p-12 shadow-sm">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-serif font-bold tracking-tight">Log in</h2>
                            <p className="text-[#64748b]">Welcome back to your portfolio dashboard.</p>
                        </div>

                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={cn(
                                        fieldError('email') ? 'border-red-500 focus:ring-red-500' : 'border-[#c4c4c4]',
                                    )}
                                />
                                {fieldError('email') && (
                                    <p className="mt-1 text-xs text-red-500">{fieldError('email')}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={cn(
                                        fieldError('password')
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-[#c4c4c4]',
                                    )}
                                />
                                {fieldError('password') && (
                                    <p className="mt-1 text-xs text-red-500">{fieldError('password')}</p>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded border-[#c4c4c4] text-[#1b1b18] focus:ring-[#1b1b18] h-4 w-4"
                                    />
                                    <Label htmlFor="remember" className="ml-2 text-sm font-medium">
                                        Remember me
                                    </Label>
                                </div>
                            </div>

                            {hasErrors && !fieldError('email') && !fieldError('password') && (
                                <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                                    These credentials do not match our records.
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex justify-center rounded-md border border-transparent bg-[#1b1b18] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black disabled:opacity-70 transition"
                            >
                                {processing ? 'Signing in...' : 'Log in'}
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm">
                            Don't have an account?{' '}
                            <Link href="/register" className="font-semibold text-[#1b1b18] hover:underline">
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
