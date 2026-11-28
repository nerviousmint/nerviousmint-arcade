import { fail, redirect } from '@sveltejs/kit';
import { apiRequest } from '../../lib/server/api';

export const actions = {
    default: async ({ request, fetch }) => {
        const formData = await request.formData();
        const email = String(formData.get('email') || '').trim();
        const password = String(formData.get('password') || '');
        const response = await apiRequest(fetch, '/api/auth/signup', {
            method: 'POST',
            body: { email, password }
        });

        if (!response.ok) {
            return fail(response.status, { email, error: response.data?.error || 'Registration failed. Please try again.' });
        }

        redirect(303, '/login?registered=1');
    }
};
