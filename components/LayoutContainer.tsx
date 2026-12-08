'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import BackToTop from '@/components/BackToTop';
import { PageTransition } from '@/components/animate-ui/components/page-transition';

const navOrder = ['/', '/projects', '/blog', '/contact'] as const;

function getRouteIndex(path: string | null) {
	if (!path || path === '/') return 0;
	for (let i = 1; i < navOrder.length; i++) {
		if (path.startsWith(navOrder[i])) {
			return i;
		}
	}
	return 0;
}

function getIsBackNavigation(
	prevPath: string | null,
	nextPath: string | null,
) {
	if (!prevPath || !nextPath || prevPath === nextPath) return false;
	const prevIndex = getRouteIndex(prevPath);
	const nextIndex = getRouteIndex(nextPath);
	if (nextIndex !== prevIndex) {
		return nextIndex < prevIndex;
	}
	const prevDepth = prevPath.split('/').filter(Boolean).length;
	const nextDepth = nextPath.split('/').filter(Boolean).length;
	return nextDepth < prevDepth;
}

interface LayoutContainerProps {
	children: React.ReactNode;
	header: React.ReactNode;
	footer: React.ReactNode;
}

export default function LayoutContainer({
	children,
	header,
	footer,
}: LayoutContainerProps) {
	const pathname = usePathname();
	const prevPathnameRef = React.useRef(pathname);
	const isBack = getIsBackNavigation(prevPathnameRef.current, pathname);

	React.useEffect(() => {
		prevPathnameRef.current = pathname;
	}, [pathname]);

	const isAdmin = pathname?.startsWith('/admin');
	const isBlogPost = Boolean(
		pathname?.startsWith('/blog/') && pathname !== '/blog',
	);

	if (isAdmin) {
		return (
			<div className="flex h-screen max-h-screen w-full flex-col overflow-hidden">
				<div className="shrink-0 z-50">
					{header}
				</div>
				<main className="flex-1 min-h-0 w-full overflow-hidden flex flex-col px-1 sm:px-3">
					{children}
				</main>
				<div className="shrink-0 z-10 border-t border-border/40 bg-background">
					{footer}
				</div>
			</div>
		);
	}

	return (
		<>
			{header}
			<BackToTop />
			<div className="mx-auto flex max-w-4xl flex-col px-8">
				<main className="grow">
					{isBlogPost ? (
						children
					) : (
						<PageTransition effect="slide" back={isBack} className="w-full">
							{children}
						</PageTransition>
					)}
				</main>
			</div>
			{footer}
		</>
	);
}
