import { fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../lib/server/api';

export const actions = {
    default: async ({ request, fetch, cookies, url }) => {
        const formData = await request.formData();
        const email = String(formData.get('email') || '').trim();
        const password = String(formData.get('password') || '');
        const response = await apiRequest(fetch, '/api/auth/login', {
            method: 'POST',
            body: { email, password }
        });

        if (!response.ok) {
            return fail(response.status, { email, error: response.data?.error || 'Log in failed. Please try again.' });
        }

        cookies.set('arcade_session', response.data.sessionId, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: url.protocol === 'https:',
            maxAge: 60 * 60 * 24 * 7
        });

        redirect(303, '/games/battleship');
    }
};
