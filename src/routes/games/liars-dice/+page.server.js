import { fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../../lib/server/api';
//lobby page for liars dice
// runs when the lobby page opens; only checks login, does not create a room
export async function load({ cookies }) {
	const sessionId = cookies.get('arcade_session');

	if (!sessionId) {
		return { loggedIn: false };
	}

	return { loggedIn: true };
}

export const actions = {
	// runs when the Create room form posts to ?/create
	create: async ({ cookies, fetch }) => {
		const sessionId = cookies.get('arcade_session');
		// creating a room needs a session; send them to login instead of showing the lobby
		if (!sessionId) redirect(303, '/login');

		const response = await apiRequest(fetch, '/api/rooms', {
			method: 'POST',
			sessionId,
			body: { game: 'liars-dice' }
		});

		// stay on the lobby and show the error (form.error in +page.svelte)
		if (!response.ok) {
			return fail(response.status, {
				error: response.data?.error || 'Could not create a room.'
			});
		}

		const roomId = response.data.roomId;
		redirect(303, `/games/liars-dice/${roomId}`);
	}
};
