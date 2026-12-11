import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Contact',
	description:
		'Get in touch with Roni Sarkar. Send a message for collaboration, project inquiries, or general questions.',
	alternates: {
		canonical: '/contact',
	},
	openGraph: {
		title: 'Contact | Roni Sarkar',
		description:
			'Get in touch with Roni Sarkar. Send a message for collaboration, project inquiries, or general questions.',
		url: '/contact',
	},
};

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
