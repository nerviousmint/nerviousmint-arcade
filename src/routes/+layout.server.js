import { apiRequest } from '../lib/server/api';

export async function load({ cookies, fetch }) {
    const sessionId = cookies.get('arcade_session');

    if (!sessionId) {
        return { user: null };
    }

    const response = await apiRequest(fetch, '/api/auth/me', { sessionId });

    if (!response.ok) {
        cookies.delete('arcade_session', { path: '/' });
        return { user: null };
    }

    return { user: response.data?.user ?? null };
}
