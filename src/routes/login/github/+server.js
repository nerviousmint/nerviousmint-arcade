import { randomBytes } from 'node:crypto';
import { redirect } from '@sveltejs/kit';
import { GITHUB_CLIENT_ID, GITHUB_REDIRECT_URI } from '$app/env/private';

//GET /login/github: save a random state, then send the browser to GitHub
export function GET({ cookies, url }) {
    const state = randomBytes(16).toString('hex');
    //short-lived httpOnly cookie; callback compares it with GitHub's state
    cookies.set('github_oauth_state', state, {
        path: '/login/github',
        httpOnly: true,
        sameSite: 'lax',
        secure: url.protocol === 'https:',
        maxAge: 60 * 10
    });

    const params = new URLSearchParams({
        client_id: GITHUB_CLIENT_ID,
        redirect_uri: GITHUB_REDIRECT_URI,
        scope: 'user:email',
        state
    });
    //SvelteKit 3 blocks external redirects unless explicitly allowed
    redirect(302, `https://github.com/login/oauth/authorize?${params}`, { external: true });
}