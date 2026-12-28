import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        const variants = {
            variant: {
                default: 'bg-[#1b1b18] text-[#FDFDFC] hover:bg-black shadow-sm',
                destructive: 'bg-red-500 text-white hover:bg-red-600 shadow-sm',
                outline: 'border border-[#c4c4c4] bg-[#FDFDFC] hover:bg-[#f8fafc] shadow-sm',
                secondary: 'bg-[#f8fafc] text-[#1b1b18] hover:bg-[#e3e3e0] shadow-sm',
                ghost: 'hover:bg-[#f8fafc] hover:text-[#1b1b18]',
                link: 'text-[#1b1b18] underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-9 px-3',
                lg: 'h-11 px-8',
                icon: 'h-10 w-10',
            },
        };

        return (
            <Comp
                className={cn(
                    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1b18] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                    variants.variant[variant],
                    variants.size[size],
                    className,
                )}
                ref={ref}
                {...props}
            />
        );
    },
);

Button.displayName = 'Button';

export { Button };
