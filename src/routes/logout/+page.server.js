import { fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../lib/server/api';

export const actions = {
    default: async ({ cookies, fetch }) => {
        const sessionId = cookies.get('arcade_session');

        if (sessionId) {
            const response = await apiRequest(fetch, '/api/auth/logout', { method: 'POST', sessionId });
            if (!response.ok && response.status !== 401) {
                return fail(response.status, { error: response.data?.error || 'Could not log out. Please try again.' });
            }
        }

        cookies.delete('arcade_session', { path: '/' });
        redirect(303, '/');
    }
};
