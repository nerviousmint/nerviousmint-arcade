import { error, fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../../../lib/server/api';

export async function load({ cookies, depends, fetch, params }) {
    depends(`arcade:game:${params.game_id}`);
    const sessionId = cookies.get('arcade_session');
    const [gameResponse, userResponse] = await Promise.all([
        apiRequest(fetch, `/api/games/${encodeURIComponent(params.game_id)}`, { sessionId }),
        sessionId ? apiRequest(fetch, '/api/auth/me', { sessionId }) : Promise.resolve(null)
    ]);

    if (!gameResponse.ok) {
        if (gameResponse.status === 404) error(404, 'Game not found.');
        if (gameResponse.status === 401) redirect(303, '/login');
        if (gameResponse.status === 403) error(403, 'You are not a player in this game.');
        error(gameResponse.status, gameResponse.data?.error || 'Could not load this game.');
    }

    return {
        game: gameResponse.data,
        user: userResponse?.ok ? userResponse.data.user : null
    };
}

export const actions = {
    shot: async ({ cookies, fetch, params, request }) => {
        const sessionId = cookies.get('arcade_session');
        if (!sessionId) redirect(303, '/login');

        const formData = await request.formData();
        const xValue = String(formData.get('x') || '').trim();
        const yValue = String(formData.get('y') || '').trim();
        const x = Number(xValue);
        const y = Number(yValue);

        if (!xValue || !yValue || !Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x > 9 || y < 0 || y > 9) {
            return fail(400, { error: 'Choose a valid square on the board.' });
        }

        const response = await apiRequest(fetch, `/api/games/${encodeURIComponent(params.game_id)}/shots`, {
            method: 'POST',
            sessionId,
            body: { x, y }
        });

        if (!response.ok) {
            return fail(response.status, { error: response.data?.error || 'Could not fire at that square.' });
        }

        return { shotResult: response.data.result };
    }
};
