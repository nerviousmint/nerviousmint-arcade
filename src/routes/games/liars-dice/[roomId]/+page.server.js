import { error, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../../../lib/server/api';
//room page for liars dice
// runs when the room page opens; loads the room over HTTP (not WebSocket)
//for example, /games/liars-dice/abc123, abc123 is the roomId
export async function load({ cookies, fetch, params }) {
	const sessionId = cookies.get('arcade_session');
	if (!sessionId) redirect(303, '/login');

	const [roomResponse, userResponse] = await Promise.all([
		apiRequest(fetch, `/api/rooms/${encodeURIComponent(params.roomId)}`, { sessionId }),
		apiRequest(fetch, '/api/auth/me', { sessionId })
	]);

	if (!roomResponse.ok) {
		if (roomResponse.status === 401) redirect(303, '/login');
		if (roomResponse.status === 404) error(404, roomResponse.data?.error || 'Room not found.');
		if (roomResponse.status === 409) {
			error(409, roomResponse.data?.error || 'This room is no longer available to join.');
		}
		error(roomResponse.status, roomResponse.data?.error || 'Could not load this room.');
	}

	return {
		room: roomResponse.data,
		user: userResponse.ok ? userResponse.data.user : null
	};
}
