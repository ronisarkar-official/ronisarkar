import Projects from '@/components/Projects';
import { Metadata } from 'next';
import projectsData from '@/data/projects.json';
import { projectSchema } from '@/lib/schemas';
import {
	BASE_URL,
	buildBreadcrumbJsonLd,
	buildProjectsCollectionJsonLd,
} from '@/lib/seo-schema';

export const metadata: Metadata = {
	title: 'Projects',
	description:
		'Explore my portfolio of web development projects, showcasing expertise in Next.js, React, and modern web technologies.',
	alternates: {
		canonical: '/projects',
	},
	openGraph: {
		title: 'Projects | Roni Sarkar',
		description:
			'Explore my portfolio of web development projects, showcasing expertise in Next.js, React, and modern web technologies.',
		url: '/projects',
	},
};

// Revalidate every 6 hours
export const revalidate = 21600;

export default async function ProjectPage() {
	const parsed = projectSchema.safeParse(projectsData);
	const projects = parsed.success ? parsed.data.projects : [];
	const jsonLd = [
		buildProjectsCollectionJsonLd(projects),
		buildBreadcrumbJsonLd([
			{ name: 'Home', url: BASE_URL },
			{ name: 'Projects', url: `${BASE_URL}/projects` },
		]),
	];

	return (
		<article className="mt-8 flex flex-col gap-8 pb-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<h1 className="title">My Works</h1>

			<Projects headingLevel="h2" />
		</article>
	);
}
