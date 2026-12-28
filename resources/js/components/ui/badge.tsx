import * as React from 'react';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant = 'default', ...props }, ref) => {
    const variants = {
        default: 'bg-[#1b1b18] text-[#FDFDFC]',
        secondary: 'bg-[#f8fafc] text-[#1b1b18]',
        destructive: 'bg-red-500 text-white',
        outline: 'border border-[#c4c4c4] text-[#1b1b18]',
    };

    return (
        <span
            ref={ref}
            className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold tracking-tight transition-colors',
                variants[variant],
                className,
            )}
            {...props}
        />
    );
});
Badge.displayName = 'Badge';

export { Badge };
