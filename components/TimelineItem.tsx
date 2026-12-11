'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Experience } from '@/lib/schemas';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';

interface Props {
	experience: Experience;
	defaultOpen?: boolean;
}

const COLLAPSE_TRANSITION = {
	duration: 0.22,
	ease: [0.22, 1, 0.36, 1] as const,
};

function getOptimizedLogoUrl(src?: string): string | undefined {
	if (!src) return src;
	if (src.startsWith('https://ik.imagekit.io/')) {
		const url = new URL(src);
		return `${url.origin}${url.pathname}?tr=w-96,h-96,cm-pad_resize,q-80,f-auto`;
	}
	return src;
}

export default function TimelineItem({ experience, defaultOpen = false }: Props) {
	const { name, href, title, logo, start, end, description } = experience;
	const [open, setOpen] = useState(defaultOpen);
	const contentId = useId();
	const hasDescription = Boolean(description && description.length > 0);

	return (
		<li className="relative ml-10 py-4 pr-4">
			<div className="absolute -left-16 top-4 flex items-center justify-center rounded-full bg-white">
				<Avatar className="size-12 border">
					<AvatarImage
						src={getOptimizedLogoUrl(logo)}
						alt={name}
						className="bg-background h-full w-full object-contain"
					/>
					<AvatarFallback>{name[0]}</AvatarFallback>
				</Avatar>
			</div>

			<div
				onClick={
					hasDescription
						? (e) => {
								if ((e.target as HTMLElement).closest('a, button')) return;
								setOpen((prev) => !prev);
							}
						: undefined
				}
				className={
					hasDescription
						? 'group/row -mx-2 -my-1.5 flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent/30 cursor-pointer'
						: 'flex items-center justify-between gap-3'
				}>
				<div className="flex flex-1 flex-col justify-start gap-1">
					{start && (
						<time className="text-xs text-muted-foreground">
							<span>{start}</span>
							<span>{' - '}</span>
							<span>{end ? end : 'Present'}</span>
						</time>
					)}
					{href ? (
						<Link
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="w-fit hover:underline">
							<h2 className="font-semibold leading-none">{name}</h2>
						</Link>
					) : (
						<h2 className="font-semibold leading-none">{name}</h2>
					)}
					{title && <p className="text-sm text-muted-foreground">{title}</p>}
				</div>

				{hasDescription && (
					<button
						type="button"
						aria-expanded={open}
						aria-controls={contentId}
						aria-label={`Toggle details for ${name}`}
						onClick={() => setOpen((prev) => !prev)}
						className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground cursor-pointer">
						<ChevronDown
							className={`size-4 transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] ${
								open ? 'rotate-180' : ''
							}`}
						/>
					</button>
				)}
			</div>

			{hasDescription && (
				<AnimatePresence initial={false}>
					{open && (
						<motion.div
							id={contentId}
							initial={{ height: 0 }}
							animate={{ height: 'auto' }}
							exit={{ height: 0 }}
							transition={COLLAPSE_TRANSITION}
							style={{ overflow: 'hidden' }}>
							<div className="pt-2">
								<ul className="ml-4 list-outside list-disc border-t border-muted-foreground/10 pt-2">
									{description!.map((desc, i) => (
										<li
											key={i}
											className="prose pr-8 text-sm dark:prose-invert">
											{desc}
										</li>
									))}
								</ul>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			)}

		</li>
	);
}
