import { redirect } from '@sveltejs/kit';
import { apiRequest } from '../../../../lib/server/api';

//GET /login/github/callback?code=...&state=...
export async function GET({ url, cookies, fetch }) {
    // svelte kit get state from cookie
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');
    const savedState = cookies.get('github_oauth_state');
    //state is one-time: delete it whatever happens
    cookies.delete('github_oauth_state', { path: '/login/github' });
    // check code & state from user
    //user clicked Cancel on GitHub, or state does not match (possible CSRF)
    if (!code || !state || !savedState || state !== savedState) {
        redirect(303, '/login?github=failed');
    }

    //only the server sends the code to the API; the browser never sees a token
    const response = await apiRequest(fetch, '/api/auth/github', {
        method: 'POST',
        body: { code }
    });

    if (response.status === 404) {
        redirect(303, '/register?github=no-account');
    }
    if (!response.ok) {
        redirect(303, '/login?github=failed');
    }

    //same cookie as password login
    cookies.set('arcade_session', response.data.sessionId, {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: url.protocol === 'https:',
        maxAge: 60 * 60 * 24 * 7
    });
    redirect(303, '/games/liars-dice');
}