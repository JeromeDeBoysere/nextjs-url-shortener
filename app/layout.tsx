import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/footer/Footer';
import { ThemeToggle } from '@/components/theme-toggle';

const inter = Inter({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-inter',
});

export const metadata: Metadata = {
	title: 'URL Shortener',
	description: "Application de raccourcissement d'URLs construite avec Next.js 16, Prisma et PostgreSQL (Neon).",
};

// Runs before first paint: applies the saved theme, or the system preference
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})();`;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="fr" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body className={`${inter.variable} antialiased min-h-screen flex flex-col py-20 px-4`}>
				<div className="ambient" aria-hidden="true" />
				<ThemeToggle />
				<div className="flex-1">{children}</div>
				<Footer />
			</body>
		</html>
	);
}
