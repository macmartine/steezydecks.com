import html from '../index.html';

export default {
  async fetch(request: Request): Promise<Response> {
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  },
};
