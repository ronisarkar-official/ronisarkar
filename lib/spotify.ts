import { unstable_cache } from 'next/cache';
import { env } from '@/env';

export interface SpotifyData {
	isPlaying: boolean;
	title?: string;
	artist?: string;
	album?: string;
	albumImageUrl?: string;
	songUrl?: string;
}

const client_id = env.SPOTIFY_CLIENT_ID;
const client_secret = env.SPOTIFY_CLIENT_SECRET;
const refresh_token = env.SPOTIFY_REFRESH_TOKEN;

// Last.fm configuration
const lastfm_api_key = env.LASTFM_API_KEY;
const lastfm_username = env.LASTFM_USERNAME;

// ListenBrainz configuration (free, no API key required)
const listenbrainz_username = env.LISTENBRAINZ_USERNAME;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString('base64');
const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_ENDPOINT =
	'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT =
	'https://api.spotify.com/v1/me/player/recently-played?limit=1';

async function getAccessToken() {
	try {
		const response = await fetch(TOKEN_ENDPOINT, {
			method: 'POST',
			headers: {
				Authorization: `Basic ${basic}`,
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'refresh_token',
				refresh_token: refresh_token!,
			}),
			cache: 'no-store',
		});

		if (!response.ok) {
			console.error(`[Spotify] Failed to get access token: ${response.status}`);
			return {};
		}

		return await response.json();
	} catch (error) {
		console.error('[Spotify] Error fetching access token:', error);
		return {};
	}
}

async function getRecentlyPlayed(
	access_token: string,
): Promise<SpotifyData | null> {
	try {
		const response = await fetch(RECENTLY_PLAYED_ENDPOINT, {
			headers: {
				Authorization: `Bearer ${access_token}`,
			},
			cache: 'no-store',
		});

		if (response.ok) {
			const data = await response.json();
			if (data.items && data.items.length > 0) {
				const item = data.items[0];
				const track = item.track;
				const playedAt = new Date(item.played_at);
				const now = new Date();
				const hoursSincePlay =
					(now.getTime() - playedAt.getTime()) / (1000 * 60 * 60);

				// Only show recently played if it was within the last 24 hours
				if (hoursSincePlay > 24) {
					console.log(
						`[Spotify] Song "${track.name}" was played ${hoursSincePlay.toFixed(1)} hours ago (too old, skipping)`,
					);
					return null;
				}

				console.log(
					`[Spotify] Recently played "${track.name}" from ${hoursSincePlay.toFixed(1)} hours ago`,
				);

				return {
					isPlaying: false,
					title: track.name,
					artist: track.artists.map((artist: any) => artist.name).join(', '),
					album: track.album.name,
					albumImageUrl: track.album.images[0]?.url,
					songUrl: track.external_urls.spotify,
				};
			}
		}
	} catch (error) {
		console.error('[Spotify] Error fetching recently played:', error);
	}

	return null;
}

async function getLastFmData(): Promise<SpotifyData | null> {
	if (!lastfm_api_key || !lastfm_username) {
		console.log('[Last.fm] API key or username not configured');
		return null;
	}

	try {
		const response = await fetch(
			`https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${lastfm_username}&api_key=${lastfm_api_key}&format=json&limit=1`,
			{ cache: 'no-store' },
		);

		if (response.ok) {
			const data = await response.json();
			const tracks = data.recenttracks?.track;
			if (tracks && tracks.length > 0) {
				const track = tracks[0];
				const isPlaying = track['@attr']?.nowplaying === 'true';

				// Get album image from Last.fm if available
				let albumImageUrl: string | undefined;
				if (track.image && track.image.length > 0) {
					const images = track.image.filter((img: any) => img['#text']);
					if (images.length > 0) {
						// Use large (index 2, ~174x174) instead of extralarge (300x300)
						const idx = Math.min(2, images.length - 1);
						albumImageUrl = images[idx]['#text'];
					}
				}

				console.log(
					`[Last.fm] ${isPlaying ? 'Now playing' : 'Last played'}: "${track.name}" by ${track.artist['#text']}`,
				);

				return {
					isPlaying,
					title: track.name,
					artist: track.artist['#text'],
					album: track.album['#text'] || undefined,
					albumImageUrl,
					songUrl: `https://www.last.fm/music/${encodeURIComponent(track.artist['#text'])}/_/${encodeURIComponent(track.name)}`,
				};
			}
		}
	} catch (error) {
		console.error('[Last.fm] Error fetching data:', error);
	}

	return null;
}

interface ListenBrainzUrlRel {
	type?: string;
	url?: string;
}

interface ListenBrainzListen {
	listened_at?: number;
	track_metadata?: {
		artist_name?: string;
		track_name?: string;
		release_name?: string;
		additional_info?: {
			origin_url?: string;
			spotify_id?: string;
			recording_mbid?: string;
		};
		mbid_mapping?: {
			caa_id?: number;
			caa_release_mbid?: string;
			recording_mbid?: string;
			url_rels?: ListenBrainzUrlRel[];
		};
	};
}

async function getSpotifyOEmbedThumbnail(
	spotifyUrl: string,
): Promise<string | undefined> {
	try {
		const res = await fetch(
			`https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyUrl)}`,
			{ next: { revalidate: 86400 } },
		);
		if (res.ok) {
			const data = await res.json();
			return typeof data.thumbnail_url === 'string' ?
					data.thumbnail_url
				:	undefined;
		}
	} catch (error) {
		console.error('[Spotify oEmbed] Error fetching thumbnail:', error);
	}
	return undefined;
}

async function verifyImageUrl(url: string): Promise<string | undefined> {
	try {
		const res = await fetch(url, {
			method: 'HEAD',
			signal: AbortSignal.timeout(3000),
		});
		if (res.ok) {
			return url;
		}
	} catch {
		// Ignore network/timeout errors and fall through to undefined
	}
	return undefined;
}

async function mapListenBrainzTrack(
	listen: ListenBrainzListen,
	isPlaying: boolean,
	username: string,
): Promise<SpotifyData | null> {
	const meta = listen.track_metadata;
	if (!meta?.track_name) {
		return null;
	}

	const mapping = meta.mbid_mapping;
	const spotifyRel = mapping?.url_rels?.find((rel) =>
		rel.url?.includes('open.spotify.com/'),
	)?.url;
	const originUrl = meta.additional_info?.origin_url;
	const songUrl =
		(originUrl?.includes('open.spotify.com/') ? originUrl : undefined) ||
		spotifyRel ||
		originUrl ||
		meta.additional_info?.spotify_id ||
		`https://listenbrainz.org/user/${encodeURIComponent(username)}/`;

	// Prefer Spotify's oEmbed CDN artwork when a Spotify URL is available;
	// Cover Art Archive thumbnails can 404 or be slow to redirect.
	let albumImageUrl =
		songUrl.includes('open.spotify.com/') ?
			await getSpotifyOEmbedThumbnail(songUrl)
		:	undefined;

	if (!albumImageUrl && mapping?.caa_id && mapping?.caa_release_mbid) {
		const caaUrl = `https://coverartarchive.org/release/${mapping.caa_release_mbid}/${mapping.caa_id}-250.jpg`;
		albumImageUrl = await verifyImageUrl(caaUrl);
	}

	return {
		isPlaying,
		title: meta.track_name,
		artist: meta.artist_name || 'Unknown Artist',
		album: meta.release_name || undefined,
		albumImageUrl,
		songUrl,
	};
}

async function getListenBrainzData(): Promise<SpotifyData | null> {
	if (!listenbrainz_username) {
		return null;
	}

	const encodedUser = encodeURIComponent(listenbrainz_username);

	try {
		const nowPlayingRes = await fetch(
			`https://api.listenbrainz.org/1/user/${encodedUser}/playing-now`,
			{ cache: 'no-store' },
		);

		if (nowPlayingRes.ok) {
			const data = await nowPlayingRes.json();
			const payload = data.payload;
			if (payload?.playing_now && payload?.listens?.length > 0) {
				const mapped = await mapListenBrainzTrack(
					payload.listens[0],
					true,
					listenbrainz_username,
				);
				if (mapped) {
					console.log(
						`[ListenBrainz] Now playing: "${mapped.title}" by ${mapped.artist}`,
					);
					return mapped;
				}
			}
		}

		const listensRes = await fetch(
			`https://api.listenbrainz.org/1/user/${encodedUser}/listens?count=1`,
			{ cache: 'no-store' },
		);

		if (listensRes.ok) {
			const data = await listensRes.json();
			const listens = data.payload?.listens as ListenBrainzListen[] | undefined;
			if (listens && listens.length > 0) {
				const mapped = await mapListenBrainzTrack(
					listens[0],
					false,
					listenbrainz_username,
				);
				if (mapped) {
					console.log(
						`[ListenBrainz] Last played: "${mapped.title}" by ${mapped.artist}`,
					);
					return mapped;
				}
			}
		}
	} catch (error) {
		console.error('[ListenBrainz] Error fetching data:', error);
	}

	return null;
}

/**
 * Default state to show when no music is available
 */
const DEFAULT_STATE: SpotifyData = {
	isPlaying: false,
	title: 'No song playing',
	artist: 'Connect your Spotify',
	album: undefined,
	albumImageUrl: undefined,
	songUrl: undefined,
};

/**
 * Fetches current music playing data without caching.
 * Tries ListenBrainz first (free, no subscription required),
 * then Spotify API, then Last.fm as fallback.
 * Use this for real-time updates (API routes, client polling).
 */
export async function getSpotifyData(): Promise<SpotifyData> {
	const listenBrainzData = await getListenBrainzData();
	if (listenBrainzData) {
		return listenBrainzData;
	}

	if (client_id && client_secret && refresh_token) {
		try {
			const { access_token } = await getAccessToken();

			if (access_token) {
				// Try to get currently playing
				const response = await fetch(NOW_PLAYING_ENDPOINT, {
					headers: {
						Authorization: `Bearer ${access_token}`,
					},
					cache: 'no-store',
				});

				// If nothing playing or error, fall back to recently played
				if (response.status === 204 || response.status > 400) {
					const recentlyPlayed = await getRecentlyPlayed(access_token);
					if (recentlyPlayed) {
						console.log('[Spotify] Recently played:', recentlyPlayed.title);
						return recentlyPlayed;
					}
					console.log('[Spotify] No recently played tracks found');
				} else {
					const song = await response.json();

					// If no current item, fall back to recently played
					if (!song.item) {
						const recentlyPlayed = await getRecentlyPlayed(access_token);
						if (recentlyPlayed) {
							console.log(
								'[Spotify] Recently played (no item):',
								recentlyPlayed.title,
							);
							return recentlyPlayed;
						}
						console.log('[Spotify] No item in current playing');
					} else {
						const result = {
							isPlaying: song.is_playing,
							title: song.item.name,
							artist: song.item.artists
								.map((artist: any) => artist.name)
								.join(', '),
							album: song.item.album.name,
							albumImageUrl: song.item.album.images[0]?.url,
							songUrl: song.item.external_urls.spotify,
						};

						console.log(
							'[Spotify] Current track:',
							result.title,
							'| Playing:',
							result.isPlaying,
						);
						return result;
					}
				}
			}
		} catch (error) {
			console.error('[Spotify] Error fetching data:', error);
		}
	}

	// Fall back to Last.fm if Spotify is unavailable or not configured
	const lastFmData = await getLastFmData();
	if (lastFmData) {
		console.log('[Last.fm] Using Last.fm data');
		return lastFmData;
	}

	return DEFAULT_STATE;
}

/**
 * Get Spotify data with caching for server components.
 * Cached for 10 seconds to balance freshness with API rate limits.
 * Use this ONLY for initial server-side rendering.
 */
export const getSpotifyDataCached = unstable_cache(
	async () => getSpotifyData(),
	['spotify-now-playing'],
	{
		revalidate: 10, // Cache for 10 seconds
		tags: ['spotify'],
	},
);
