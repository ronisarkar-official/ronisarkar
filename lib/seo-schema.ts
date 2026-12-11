import { env } from '@/env';
import type { Project } from '@/lib/schemas';

export const BASE_URL = env.NEXT_PUBLIC_BASE_URL;
export const PERSON_ID = `${BASE_URL}/#person`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const PROFILE_IMAGE_URL = 'https://ik.imagekit.io/2zeqzsn1n/portfolio-image1.webp';

export interface BreadcrumbItem {
	name: string;
	url: string;
}

/**
 * Global JSON-LD graph (Person + WebSite) emitted once in the root layout.
 */
export function buildGlobalJsonLd() {
	return [
		{
			'@context': 'https://schema.org',
			'@type': 'Person',
			'@id': PERSON_ID,
			name: 'Roni Sarkar',
			alternateName: ['ronisarkar-official', 'Roni Sarkar Dev'],
			url: BASE_URL,
			mainEntityOfPage: BASE_URL,
			email: 'mailto:ronisarkar10938@gmail.com',
			image: PROFILE_IMAGE_URL,
			sameAs: [
				'https://github.com/ronisarkar-official',
				'https://www.linkedin.com/in/ronisarkar',
				'https://x.com/ronisarkarDev',
				'https://www.youtube.com/@skillglitch',
			],
			jobTitle: 'Software Engineer & Web Developer',
			homeLocation: {
				'@type': 'Place',
				name: 'West Bengal, India',
			},
			alumniOf: [
				{
					'@type': 'CollegeOrUniversity',
					name: 'Techno India University',
					url: 'https://www.technoindiauniversity.ac.in',
				},
				{
					'@type': 'CollegeOrUniversity',
					name: 'Murshidabad College of Engineering & Technology',
					url: 'https://mcet.org.in',
				},
			],
			worksFor: {
				'@type': 'Organization',
				name: 'Technothon TIU',
				url: 'https://www.technothontiu.com/',
			},
			knowsAbout: [
				'Next.js',
				'React',
				'Node.js',
				'TypeScript',
				'JavaScript',
				'Tailwind CSS',
				'Supabase',
				'Google Gemini AI',
				'Web Development',
				'Software Engineering',
				'Full-Stack Development',
			],
			description:
				'Roni Sarkar is a full-stack software engineer in West Bengal, India, pursuing an MCA at Techno India University and building production web applications with Next.js, React, TypeScript, and Node.js.',
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			'@id': WEBSITE_ID,
			url: BASE_URL,
			name: 'Roni Sarkar Portfolio',
			description:
				'Portfolio and projects by Roni Sarkar — software engineer and web developer.',
			author: { '@id': PERSON_ID },
			publisher: { '@id': PERSON_ID },
			inLanguage: 'en-US',
		},
	];
}

/**
 * Route-specific BreadcrumbList JSON-LD.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

/**
 * Build a SoftwareSourceCode / CreativeWork JSON-LD node for a project.
 */
function buildProjectJsonLd(project: Project) {
	const sourceLink = project.links.find((l) =>
		l.href.includes('github.com')
	)?.href;
	const websiteLink = project.links.find(
		(l) => !l.href.includes('github.com')
	)?.href;

	return {
		'@type': sourceLink ? 'SoftwareSourceCode' : 'CreativeWork',
		name: project.name,
		description: project.description,
		url: websiteLink || sourceLink || `${BASE_URL}/projects`,
		...(sourceLink ? { codeRepository: sourceLink } : {}),
		...(project.image ? { image: project.image } : {}),
		author: { '@id': PERSON_ID },
		keywords: project.tags.join(', '),
	};
}

/**
 * ProfilePage JSON-LD scoped strictly to the homepage (/).
 */
export function buildProfilePageJsonLd(featuredProjects: Project[] = []) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${BASE_URL}/#profilepage`,
		url: BASE_URL,
		mainEntity: { '@id': PERSON_ID },
		...(featuredProjects.length > 0
			? { hasPart: featuredProjects.map(buildProjectJsonLd) }
			: {}),
	};
}

/**
 * CollectionPage + ItemList JSON-LD for /projects.
 */
export function buildProjectsCollectionJsonLd(projects: Project[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		'@id': `${BASE_URL}/projects#collection`,
		url: `${BASE_URL}/projects`,
		name: 'Projects | Roni Sarkar',
		description:
			'Explore my portfolio of web development projects, showcasing expertise in Next.js, React, and modern web technologies.',
		isPartOf: { '@id': WEBSITE_ID },
		author: { '@id': PERSON_ID },
		mainEntity: {
			'@type': 'ItemList',
			numberOfItems: projects.length,
			itemListElement: projects.map((project, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				item: buildProjectJsonLd(project),
			})),
		},
	};
}

/**
 * CollectionPage + ItemList JSON-LD for /blog.
 */
export function buildBlogCollectionJsonLd(
	posts: Array<{
		title: string;
		slug: string;
		excerpt?: string;
		publishedAt?: string;
	}>
) {
	return {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		'@id': `${BASE_URL}/blog#collection`,
		url: `${BASE_URL}/blog`,
		name: 'Blog | Roni Sarkar',
		description:
			'Articles, tutorials, and insights by Roni Sarkar on web development, React, Next.js, and modern software engineering.',
		isPartOf: { '@id': WEBSITE_ID },
		author: { '@id': PERSON_ID },
		mainEntity: {
			'@type': 'ItemList',
			numberOfItems: posts.length,
			itemListElement: posts.map((post, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				item: {
					'@type': 'BlogPosting',
					headline: post.title,
					url: `${BASE_URL}/blog/${post.slug}`,
					...(post.excerpt ? { description: post.excerpt } : {}),
					...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
					author: { '@id': PERSON_ID },
				},
			})),
		},
	};
}
