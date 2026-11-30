'use client';

import * as React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';

import { cn } from '@/lib/utils';

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			className={cn(
				'peer data-[state=checked]:bg-[#30d158] data-[state=unchecked]:bg-black/15 focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-white/20 inline-flex h-[1.9rem] w-[3.1rem] cursor-pointer shrink-0 items-center rounded-full border border-transparent shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] transition-all duration-300 outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
			{...props}
		>
			<SwitchPrimitive.Thumb
				data-slot="switch-thumb"
				className={cn(
					'pointer-events-none block size-[1.6rem] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.35),0_0_1px_rgba(0,0,0,0.3)] ring-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-[state=checked]:translate-x-[calc(100%-1px)] data-[state=unchecked]:translate-x-[2px]'
				)}
			/>
		</SwitchPrimitive.Root>
	);
}

export { Switch };
