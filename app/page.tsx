import { ShortenForm } from '@/components/shorten-form';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
	return (
		<main>
			<div className="max-w-2xl mx-auto">
				{/* Hero section */}
				<div className="text-center mb-14">
					<h1 className="title-gradient text-6xl sm:text-7xl font-semibold tracking-tighter leading-[1.05] pb-2">
						Raccourcir.
						<br />
						Simplifier.
					</h1>
					<p className="mt-4 text-xl text-soft">Transformez n&apos;importe quelle URL en un lien court.</p>
				</div>

				{/* Form card */}
				<Card className="glass rounded-[2rem] py-8">
					<CardHeader className="text-center pb-2">
						<CardTitle className="text-xl font-semibold tracking-tight">Nouveau lien</CardTitle>
						<CardDescription className="text-soft">
							Collez votre URL et obtenez un lien optimisé
						</CardDescription>
					</CardHeader>
					<CardContent>
						<ShortenForm />
					</CardContent>
				</Card>

				{/* Stats link */}
				<div className="pt-8 text-center">
					<Link
						href="/stats"
						className="btn-glass inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium text-foreground"
					>
						Voir les statistiques →
					</Link>
				</div>
			</div>
		</main>
	);
}
