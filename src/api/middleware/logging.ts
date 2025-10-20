import { Middleware } from 'openapi-fetch';

import { isProduction } from '@/lib';

const loggingMiddleware: Middleware = {
  async onRequest({ request }) {
    if (!isProduction) {
      console.info('API Request:', {
        method: request.method,
        url: request.url,
        headers: Object.fromEntries(request.headers),
      });
    }

    // No modifications to the request
    return undefined;
  },
  async onError({ error }) {
    console.error('Error on API request:', error ?? 'Unknown error');
    // No modifications to the error
    return undefined;
  },
};

export default loggingMiddleware;
