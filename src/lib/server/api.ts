import { API_BASE_URL } from '$app/env/private';

type ApiOptions = {
    method?: string;
    headers?: HeadersInit;
    sessionId?: string;
    body?: unknown;
};

type ApiResponse = {
    ok: boolean;
    status: number;
    data: any;
};

export async function apiRequest(
    fetch: typeof globalThis.fetch,
    path: string,
    options: ApiOptions = {}
): Promise<ApiResponse> {
    const apiBaseUrl = API_BASE_URL?.replace(/\/$/, '');
    if (!apiBaseUrl) {
        throw new Error('API_BASE_URL is not configured');
    }

    const headers = new Headers(options.headers);
    headers.set('accept', 'application/json');

    if (options.sessionId) {
        headers.set('authorization', `Bearer ${options.sessionId}`);
    }

    let body;
    if (options.body !== undefined) {
        headers.set('content-type', 'application/json');
        body = JSON.stringify(options.body);
    }

    let response;
    try {
        response = await fetch(`${apiBaseUrl}${path}`, {
            method: options.method || 'GET',
            headers,
            body
        });
    } catch {
        return {
            ok: false,
            status: 503,
            data: { error: 'The game service is unavailable. Please try again.' }
        };
    }
    const responseText = await response.text();
    let data;

    try {
        data = responseText ? JSON.parse(responseText) : null;
    } catch {
        data = { error: responseText || 'API returned an invalid response' };
    }

    return {
        ok: response.ok,
        status: response.status,
        data
    };
}
