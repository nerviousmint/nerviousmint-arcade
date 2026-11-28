import { fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../../lib/server/api';

export async function load({ cookies, fetch }) {
    const sessionId = cookies.get('arcade_session');

    if (!sessionId) {
        return { waiting: [], mine: [], loggedIn: false };
    }

    const response = await apiRequest(fetch, '/api/games', { sessionId });

    if (!response.ok) {
        return { waiting: [], mine: [], loggedIn: true, error: response.data?.error || 'Could not load games.' };
    }

    return {
        waiting: response.data.waiting || [],
        mine: response.data.mine || [],
        loggedIn: true
    };
}

export const actions = {
    create: async ({ cookies, fetch }) => {
        const sessionId = cookies.get('arcade_session');
        if (!sessionId) redirect(303, '/login');

        const response = await apiRequest(fetch, '/api/games', { method: 'POST', sessionId });
        if (!response.ok) {
            return fail(response.status, { action: 'create', error: response.data?.error || 'Could not create a game.' });
        }

        redirect(303, `/games/battleship/${response.data.id}`);
    },

    join: async ({ cookies, fetch, request }) => {
        const sessionId = cookies.get('arcade_session');
        if (!sessionId) redirect(303, '/login');

        const formData = await request.formData();
        const gameId = String(formData.get('gameId') || '').trim();
        if (!gameId) {
            return fail(400, { action: 'join', error: 'Choose a game to join.' });
        }

        const response = await apiRequest(fetch, `/api/games/${encodeURIComponent(gameId)}/players`, {
            method: 'POST',
            sessionId
        });
        if (!response.ok) {
            return fail(response.status, { action: 'join', gameId, error: response.data?.error || 'Could not join this game.' });
        }

        redirect(303, `/games/battleship/${gameId}`);
    }
};
