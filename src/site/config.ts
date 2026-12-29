/** The Music Journey API. Set NEXT_PUBLIC_API_URL to try the site against a local server. */
export const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? 'https://api.musicjourney.app').replace(/\/+$/, '');
