'use client';

/**
 * Next.js Error Boundary - catches runtime errors across the entire app
 * Distinguishes between connection errors (database unreachable) and other errors
 */
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const PRISMA_ERRORS = [
	'PrismaClientInitializationError',
	'PrismaClientKnownRequestError',
	'PrismaClientUnknownRequestError',
	'PrismaClientRustPanicError',
];

/**
 * Get error type from error object
 * @param error - The error object
 * @returns Error type: connection, database, or generic
 */
function getErrorType(error: Error): 'connection' | 'database' | 'generic' {
	if (error.name === 'PrismaClientInitializationError') {
		return 'connection';
	}
	if (PRISMA_ERRORS.includes(error.name)) {
		return 'database';
	}
	return 'generic';
}

export default function Error({ error }: { error: Error; reset: () => void }) {
	const errorType = getErrorType(error);

	return (
		<main>
			<div className="max-w-xl mx-auto text-center">
				<h1 className="title-gradient text-7xl font-semibold tracking-tighter pb-1 mb-6">Oops!</h1>
				<h2 className="text-2xl font-semibold tracking-tight mb-4">Quelque chose s'est mal passé</h2>
				<p className="text-soft mb-8">
					{errorType === 'connection' &&
						'La base de données est momentanément injoignable. Réessayez dans quelques secondes.'}
					{errorType === 'database' &&
						"Une erreur technique s'est produite. Réessayez dans quelques instants."}
					{errorType === 'generic' && "Une erreur s'est produite. Réessayez dans quelques instants."}{' '}
					<Link
						href="https://www.linkedin.com/in/jeromedeboysere"
						target="_blank"
						className="text-primary hover:underline underline-offset-4 transition-colors"
					>
						Contactez-moi
					</Link>{' '}
					ou consultez mon{' '}
					<Link
						href="https://github.com/JeromeDeBoysere/nextjs-url-shortener"
						target="_blank"
						className="text-primary hover:underline underline-offset-4 transition-colors"
					>
						Github
					</Link>
					.
				</p>

				<div className="flex flex-wrap justify-center gap-4">
					<Button onClick={() => window.location.reload()}>Réessayer</Button>
					<Button asChild variant="secondary">
						<Link href="/">Retour à l'accueil</Link>
					</Button>
				</div>
			</div>
		</main>
	);
}
