import { STATUS_CODES } from 'node:http';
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

    const method = options.method || 'GET';
    let response: Response | undefined;
    try {
        response = await fetch(`${apiBaseUrl}${path}`, { method, headers, body });
        const responseText = await response.text();
        return {
            ok: response.ok,
            status: response.status,
            data: responseText ? JSON.parse(responseText) : null
        };
    } catch (error) {
        const status = response && response.status >= 400 ? response.status : 500;
        let message = error instanceof Error ? error.message : String(error);
        if (response) {
            const reason = response.statusText || STATUS_CODES[response.status];
            const httpError = `${response.status} ${reason ?? ''}`.trimEnd();
            message = response.ok ? `Invalid API response (HTTP ${httpError})` : httpError;
        }
        console.error('Arcade API request failed', method, path, status, {
            renderId: response?.headers.get('rndr-id'),
            gatewayId: response?.headers.get('cf-ray')
        });
        return {
            ok: false,
            status,
            data: { error: message }
        };
    }
}
