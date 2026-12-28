import { DurableObject } from 'cloudflare:workers';
import image from './image.js';
import video from './video.js';
import webapp from './webapp.js';
import { initialize, database, bucket } from './storage.js';

const home = 'https://flymesaturn.github.io/2026didimdol/';
const boards = { image, video, webapp };
const pattern = /^\/(image|video|webapp)(\/.*)?$/;

function dispatch(request, kind, path, env, ctx) {
  const url = new URL(request.url);
  url.pathname = path;
  return boards[kind].fetch(new Request(url.href, request), env, ctx);
}

// Each gallery has a stable, isolated and persistent SQLite database.
export class Gallery extends DurableObject {
  async fetch(request) {
    const [, kind, path] = pattern.exec(new URL(request.url).pathname) ?? [];
    if (!kind || !path) return new Response(null, { status: 404 });
    if (!this.kind) {
      initialize(this.ctx.storage, kind);
      this.kind = kind;
    }
    if (kind !== this.kind) return new Response(null, { status: 409 });
    return dispatch(request, kind, path, {
      DB: database(this.ctx.storage),
      BUCKET: bucket(this.ctx.storage),
      GALLERY_ADMIN_PIN: this.env.GALLERY_ADMIN_PIN
    }, this.ctx);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/') return Response.redirect(home, 302);
    if (url.pathname === '/health' && request.method === 'GET') {
      return Response.json({ service: 'didimdol-boards', version: 1,
        adminConfigured: /^[0-9]{4}$/.test(env.GALLERY_ADMIN_PIN || '') },
        {headers: {'Cache-Control': 'no-store'}});
    }
    const [, kind, path = '/'] = pattern.exec(url.pathname) ?? [];
    if (!kind) return new Response(null, {status: 404});
    if (path === '/' && !/^(?:[1-9]|1[0-5])$/.test(url.searchParams.get('room') || '')) {
      return Response.redirect(home + kind + '-gallery/', 302);
    }
    if (path.startsWith('/api/') || path.startsWith('/images/')) {
      const id = env.BOARDS.idFromName(kind);
      return env.BOARDS.get(id, {locationHint: 'apac'}).fetch(request);
    }
    return dispatch(request, kind, path, {}, ctx);
  }
};
