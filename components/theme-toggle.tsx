'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

/** Re-render whenever the `dark` class on <html> changes */
function subscribe(callback: () => void) {
	const observer = new MutationObserver(callback);
	observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
	return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains('dark');
const getServerSnapshot = () => false;

/**
 * Light/dark switch, fixed at the top right.
 * The initial theme is applied by an inline script in layout.tsx (no flash);
 * this component only reads and toggles the `dark` class on <html>.
 */
export function ThemeToggle() {
	const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	const toggle = () => {
		const next = !isDark;
		document.documentElement.classList.toggle('dark', next);
		try {
			localStorage.setItem('theme', next ? 'dark' : 'light');
		} catch {
			// Storage can be unavailable (private mode): the choice just won't persist
		}
	};

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
			title={isDark ? 'Mode clair' : 'Mode sombre'}
			className="btn-glass fixed top-4 right-4 z-50 flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground"
		>
			{isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
		</button>
	);
}
