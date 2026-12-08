import { z } from 'zod';

const clientSchema = z.object({
	NEXT_PUBLIC_BASE_URL: z
		.string()
		.url()
		.default('https://roni-sarkar.vercel.app'),
	NEXT_PUBLIC_SITE_NAME: z.string().min(1).default('RoniSarkar'),
	NEXT_PUBLIC_CONTACT_TO_NAME: z.string().min(1).default('Roni Sarkar'),
	NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1),
	NEXT_PUBLIC_SANITY_DATASET: z.string().min(1),
	NEXT_PUBLIC_SANITY_API_VERSION: z.string().min(1).default('2025-11-20'),
});

const serverSchema = z.object({
	SANITY_API_TOKEN: z.string().min(1).optional(),
	EMAIL_USER: z.string().min(1).optional(),
	EMAIL_PASS: z.string().min(1).optional(),
	CONTACT_RECIPIENT_EMAIL: z
		.string()
		.email()
		.default('ronisarkar10938@gmail.com'),
	SPOTIFY_CLIENT_ID: z.string().min(1).optional(),
	SPOTIFY_CLIENT_SECRET: z.string().min(1).optional(),
	SPOTIFY_REFRESH_TOKEN: z.string().min(1).optional(),
	LASTFM_API_KEY: z.string().min(1).optional(),
	LASTFM_USERNAME: z.string().min(1).optional(),
	LISTENBRAINZ_USERNAME: z.string().min(1).optional(),
});

// Static property accesses are required for Next.js to inline NEXT_PUBLIC_* into client bundles.
const clientRuntimeEnv = {
	NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
	NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
	NEXT_PUBLIC_CONTACT_TO_NAME: process.env.NEXT_PUBLIC_CONTACT_TO_NAME,
	NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
	NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
	NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
};

export type Env = z.infer<typeof clientSchema> & z.infer<typeof serverSchema>;

function createEnv(): Env {
	const isServer = typeof window === 'undefined';
	const parsedClient = clientSchema.safeParse(clientRuntimeEnv);

	if (!parsedClient.success) {
		console.error(
			'Invalid client environment variables:',
			parsedClient.error.flatten().fieldErrors,
		);
		throw new Error('Invalid client environment variables.');
	}

	if (!isServer) {
		return new Proxy(parsedClient.data as Env, {
			get(target, prop) {
				if (typeof prop === 'string' && !prop.startsWith('NEXT_PUBLIC_')) {
					throw new Error(
						`Attempted to access server-side environment variable "${prop}" on the client.`,
					);
				}
				return target[prop as keyof typeof target];
			},
		});
	}

	const parsedServer = serverSchema.safeParse(process.env);

	if (!parsedServer.success) {
		console.error(
			'Invalid server environment variables:',
			parsedServer.error.flatten().fieldErrors,
		);
		throw new Error('Invalid server environment variables.');
	}

	return {
		...parsedClient.data,
		...parsedServer.data,
	};
}

export const env = createEnv();
