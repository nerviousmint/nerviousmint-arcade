import { json } from '@sveltejs/kit';
import { apiRequest } from '../../lib/server/api';

// GET /socket-ticket : browser -> SvelteKit -> API, returns a 30-second ticket
export async function GET({ cookies, fetch }) {
    const sessionId = cookies.get('arcade_session');
    if (!sessionId) {
        return json({ error: 'Authentication required' }, { status: 401 });
    }

    const response = await apiRequest(fetch, '/api/tickets', { method: 'POST', sessionId });
    if (!response.ok) {
        return json(
            { error: response.data?.error || 'Could not get a ticket' },
            { status: response.status }
        );
    }

    return json({ ticket: response.data.ticket }, { headers: { 'cache-control': 'no-store' } });
}
