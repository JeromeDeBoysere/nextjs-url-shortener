'use client';

import { useState, useEffect } from 'react';
import { shortenUrl, checkSlugAvailability } from '@/app/actions';
import { sanitizeSlug, sanitizeSlugLive } from '@/lib/slug';
import { Spinner } from '@/components/ui/spinner';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Copy, Check, X } from 'lucide-react';
import { FaWandMagicSparkles } from 'react-icons/fa6';

export function ShortenForm() {
	const [url, setUrl] = useState('');
	const [useCustomSlug, setUseCustomSlug] = useState(true);
	const [customSlug, setCustomSlug] = useState('');
	const [result, setResult] = useState<{ shortUrl: string } | null>(null);
	const [loading, setLoading] = useState(false);

	// Slug availability check states
	const [slugStatus, setSlugStatus] = useState<'idle' | 'checking' | 'available' | 'unavailable' | 'invalid'>('idle');
	const [slugMessage, setSlugMessage] = useState('');

	// Dialog and copy states
	const [dialogOpen, setDialogOpen] = useState(false);
	const [copied, setCopied] = useState(false);

	/**
	 * Copy short URL to clipboard
	 */
	const copyToClipboard = async () => {
		if (!result?.shortUrl) return;

		try {
			await navigator.clipboard.writeText(result.shortUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	};

	/**
	 * Check slug availability with debounce
	 */
	useEffect(() => {
		// Reset status if custom slug is disabled or empty
		if (!useCustomSlug || !customSlug) {
			setSlugStatus('idle');
			setSlugMessage('');
			return;
		}

		// Set checking status immediately
		setSlugStatus('checking');
		setSlugMessage('');

		// Debounce: wait 500ms after user stops typing
		const timeoutId = setTimeout(async () => {
			try {
				const result = await checkSlugAvailability(customSlug);

				if (result.error) {
					// Slug is invalid
					setSlugStatus('invalid');
					setSlugMessage(result.error);
				} else if (result.available) {
					// Slug is available
					setSlugStatus('available');
					setSlugMessage(`Génial, c'est disponible !`);
				} else {
					// Slug is already taken
					setSlugStatus('unavailable');
					setSlugMessage(`Mince, ce n'est pas disponible...`);
				}
			} catch {
				// Handle unexpected errors
				setSlugStatus('invalid');
				setSlugMessage(`Erreur lors de la vérification`);
			}
		}, 500);

		// Cancel timeout if user types again
		return () => clearTimeout(timeoutId);
	}, [customSlug, useCustomSlug]);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		setResult(null);
		setLoading(true);

		try {
			// Apply final sanitization to remove trailing hyphens before submission
			const finalSlug = useCustomSlug ? sanitizeSlug(customSlug) : '';
			const data = await shortenUrl(url, finalSlug);
			setResult(data);
			setDialogOpen(true);
			setUrl('');
			setCustomSlug('');
		} catch (err) {
			setSlugStatus('invalid');
			setSlugMessage(err instanceof Error ? err.message : 'Une erreur est survenue');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div>
			<form onSubmit={handleSubmit} className="flex flex-col gap-6">
				<div className="space-y-2">
					<Label htmlFor="url" className="text-sm font-medium text-foreground/80">
						Entrez l'URL à raccourcir
					</Label>
					<Input
						id="url"
						type="url"
						value={url}
						onChange={e => setUrl(e.target.value)}
						placeholder="https://mon-site.fr/articles/mon-article-de-blog"
						required
						className="placeholder:text-soft"
					/>
				</div>

				<div className="space-y-2">
					<div className="flex items-center justify-between gap-3 rounded-2xl px-1">
						<Label htmlFor="useCustomSlug" className="text-sm font-medium text-foreground/80">
							<FaWandMagicSparkles className="w-4 h-4 text-[#ff9f0a]" /> Personnaliser ?{' '}
						</Label>
						<Switch
							id="useCustomSlug"
							defaultChecked={false}
							checked={useCustomSlug}
							onCheckedChange={checked => setUseCustomSlug(checked)}
						/>
					</div>
				</div>

				{useCustomSlug && (
					<div className="space-y-2">
						<Label htmlFor="slug" className="text-sm font-medium text-foreground/80">
							Comment personnaliser l'URL ?
						</Label>
						<InputGroup>
							<InputGroupAddon>
								<InputGroupText className="relative top-[1px] text-soft">
									{process.env.NEXT_PUBLIC_BASE_URL}
								</InputGroupText>
							</InputGroupAddon>
							<InputGroupInput
								placeholder="mon-article"
								className="!pl-0.5 bg-transparent border-0 text-foreground placeholder:text-soft focus:ring-0"
								value={customSlug}
								onChange={e => setCustomSlug(sanitizeSlugLive(e.target.value))}
								onBlur={e => setCustomSlug(sanitizeSlug(e.target.value))}
							/>
						</InputGroup>

						{/* Slug availability feedback */}
						{slugStatus === 'checking' && (
							<Alert className="mt-2 rounded-xl border-0 bg-[#ff9f0a]/15">
								<AlertDescription className="flex items-center gap-2 text-[#b26a00] dark:text-[#ffd60a]">
									<Spinner />
									<span>Un instant, nous vérifions la disponibilité...</span>
								</AlertDescription>
							</Alert>
						)}

						{slugStatus === 'available' && (
							<Alert className="mt-2 rounded-xl border-0 bg-[#30d158]/15">
								<AlertDescription className="flex items-center gap-2 text-[#1a7f37] dark:text-[#30d158]">
									<Check className="size-4" />
									<span>{slugMessage}</span>
								</AlertDescription>
							</Alert>
						)}

						{(slugStatus === 'unavailable' || slugStatus === 'invalid') && (
							<Alert variant="destructive" className="mt-2 rounded-xl border-0 bg-[#ff3b30]/12">
								<AlertDescription className="flex items-center gap-2 text-[#d70015] dark:text-[#ff6961] font-medium">
									<X className="size-4" />
									<span>{slugMessage}</span>
								</AlertDescription>
							</Alert>
						)}
					</div>
				)}

				<Button
					type="submit"
					disabled={!url || (useCustomSlug && (loading || slugStatus !== 'available'))}
					className="w-full"
					size="lg"
				>
					{loading ? <Spinner className="text-white mr-2" /> : 'Générer le lien court'}
				</Button>
			</form>

			{/* Dialog to display the short URL */}
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle className="text-xl font-semibold tracking-tight">
							Lien créé avec succès
						</DialogTitle>
						<DialogDescription className="text-soft">
							Votre URL a été raccourcie. Copiez-la et partagez-la.
						</DialogDescription>
					</DialogHeader>

					<div className="space-y-4 mt-2">
						{/* Short URL display */}
						<div className="field rounded-2xl p-4">
							<a
								href={result?.shortUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="text-lg font-semibold text-primary hover:underline underline-offset-4 break-all"
							>
								{result?.shortUrl}
							</a>
						</div>

						{/* Copy button */}
						<Button
							onClick={copyToClipboard}
							className={copied ? 'w-full btn-glass text-[#1a7f37] dark:text-[#30d158]' : 'w-full'}
							size="lg"
						>
							{copied ? (
								<>
									<Check className="w-4 h-4 mr-2" />
									Copié !
								</>
							) : (
								<>
									<Copy className="w-4 h-4 mr-2" />
									Copier le lien
								</>
							)}
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
