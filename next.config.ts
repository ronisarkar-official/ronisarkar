import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	typescript: {
		ignoreBuildErrors: false,
	},
	images: {
		// NOTE: `images.loader: 'custom'` + `loaderFile` is deliberately NOT used:
		// Next 16's Turbopack dev server does not wire loaderFile into next/image,
		// so every remote image throws "missing loader prop" in `next dev`.
		// The CDN loader is passed per-component instead (lib/image-loader.ts).
		dangerouslyAllowSVG: true,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'ik.imagekit.io',
			},
			{
				protocol: 'https',
				hostname: 'drive.google.com',
			},
			{
				protocol: 'https',
				hostname: 'skillicons.dev',
			},
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
			},
			{
				protocol: 'https',
				hostname: '**.googleusercontent.com',
			},
			{
				protocol: 'https',
				hostname: '**.spotifycdn.com',
			},
			{
				protocol: 'https',
				hostname: 'i.scdn.co',
			},
		],
		formats: ['image/avif', 'image/webp'],
	},
	// Enable React compiler for better performance
	// The experimental 'reactCompiler' option is not recognized by this Next.js version,
	// so it was removed to satisfy the config's type definitions.
	// Optimize production builds
	compress: true,
	poweredByHeader: false,
	experimental: {
		// A/B tested: inlining the 98 KB stylesheet removes one blocking
		// request but doubles the CSS in the document (style tag + RSC
		// payload), which pushed FCP and the LCP image download later on a
		// throttled mobile link. Left off; flip to true to re-test.
		inlineCss: false,
		optimizePackageImports: [
			'lucide-react',
			'motion/react',
			'@radix-ui/react-tooltip',
			'@radix-ui/react-dialog',
			'@radix-ui/react-hover-card',
			'@radix-ui/react-separator',
		],
	},
	async redirects() {
		return [
			{
				source: '/studio',
				destination: '/admin',
				permanent: true,
			},
			{
				source: '/studio/:path*',
				destination: '/admin/:path*',
				permanent: true,
			},
		];
	},
};

export default nextConfig;
