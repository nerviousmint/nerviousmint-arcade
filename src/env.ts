import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    API_BASE_URL: {
        schema: (value) => value
    },
    PUBLIC_WS_URL: {
        schema: (value) => value,
        public: true,

    }
});
