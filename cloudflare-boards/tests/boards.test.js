// Use a fresh local database, populated only with the 15 public webapp examples.
// TEST_PIN must match the local Worker's GALLERY_ADMIN_PIN. Never send it to a live deployment.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';

const target = new URL(process.env.TEST_ORIGIN || 'http://127.0.0.1:8791');
if (target.protocol !== 'http:' || !['127.0.0.1', '[::1]'].includes(target.hostname) ||
    target.username || target.password || target.pathname !== '/' || target.search || target.hash) {
  throw new Error('TEST_ORIGIN must be a loopback HTTP origin with a literal loopback address');
}
const pin = process.env.TEST_PIN;
if (!/^\d{4}$/.test(pin || '')) throw new Error('Supply the four-digit TEST_PIN for this local worker');
const wrong = String((Number(pin[0]) + 1) % 10) + pin.slice(1);
const actor = () => ({ owner: randomUUID(), visitor: randomUUID() });
const author = actor();
const other = actor();
const collection = '/api/rooms/1/posts';
const post = id => '/api/posts/' + id;
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

async function request(site, path, opts = {}) {
  const { method = 'GET', user = author, data, headers = {}, expect = 200 } = opts;
  const json = data != null && typeof data === 'object' && !Buffer.isBuffer(data);
  const ownerHeader = site === 'webapp' ? 'X-Owner' : 'X-Gallery-Owner';
  const response = await fetch(target.origin + '/' + site + path, {
    redirect: 'error',
    method,
    signal: AbortSignal.timeout(15000),
    headers: {
      Origin: target.origin,
      [ownerHeader]: user.owner,
      'X-Reaction-Visitor': user.visitor,
      ...(json ? { 'Content-Type': 'application/json' } : {}),
      ...headers
    },
    body: json ? JSON.stringify(data) : data
  });
  assert.equal(response.status, expect, method + ' ' + site + path + ' returned ' + response.status);
  return response;
}

async function api(...args) {
  const r = await request(...args);
  assert.match(r.headers.get('content-type') || '', /^application\/json/);
  return r.json();
}

async function list(site, room = 1, user = author) {
  const result = await api(site, '/api/rooms/' + room + '/posts?page=1', { user });
  assert.ok(Array.isArray(result.posts));
  assert.equal(result.more, false, 'The isolated test DB should fit one page per room');
  for (const p of result.posts) {
    assert.equal('owner_hash' in p, false);
    assert.equal('visitor_id' in p, false);
    assert.ok(Array.isArray(p.reactions));
  }
  return result.posts;
}

function deletion(site, id, user, code = '', expect = 200) {
  return api(site, post(id), { method: 'DELETE', user, expect,
    data: site === 'webapp' ? { pin: code } : code || undefined });
}

// Only generated IDs are eligible for cleanup. Every cleanup request uses the original owner.
async function create(t, site, makeOptions) {
  const id = randomUUID();
  const result = await api(site, collection, { method: 'POST', expect: 201, ...makeOptions(id) });
  t.after(async () => {
    if ((await list(site)).some(p => p.id === id)) await deletion(site, id, author);
  });
  assert.equal(result.id, id);
  return id;
}

async function reaction(site, id) {
  const set = active => api(site, post(id) + '/reactions', {
    method: 'PUT', data: { active, emoji: '👍' }
  });
  for (let i = 0; i < 2; i++) {
    const { reactions } = await set(true);
    assert.equal(reactions.length, 1);
    assert.equal(reactions[0].emoji, '👍');
    assert.equal(reactions[0].count, 1);
    assert.equal(Number(reactions[0].mine), 1);
  }
  const theirs = (await list(site, 1, other)).find(p => p.id === id);
  assert.equal(Number(theirs.reactions[0].mine), 0);
  assert.equal(theirs.reactions[0].count, 1);
  assert.deepEqual((await set(false)).reactions, []);
}

async function edit(site, id) {
  const fields = { title: '수정한 테스트', author: '연습', model: '모델' };
  const updated = await api(site, post(id), { method: 'PATCH', data: fields });
  assert.deepEqual(updated.post, { id, ...fields });
  const saved = (await list(site)).find(p => p.id === id);
  assert.equal(saved.title, fields.title);
  assert.equal(Number(saved.can_delete), 1);
}

async function adminDelete(site, id) {
  await deletion(site, id, other, wrong, 403);
  assert.ok((await list(site)).some(p => p.id === id), 'Invalid PIN must not delete the item');
  assert.equal((await deletion(site, id, other, pin)).deleted, true);
  assert.equal((await list(site)).some(p => p.id === id), false);
}

test('all 45 boards load and each webapp room contains one restored example', async () => {
  const ids = new Set();
  for (let room = 1; room <= 15; room++) {
    const [images, videos, apps] = await Promise.all(['image', 'video', 'webapp'].map(k => list(k, room)));
    assert.equal(images.length, 0);
    assert.equal(videos.length, 0);
    assert.equal(apps.length, 1);
    const [app] = apps;
    assert.ok(app.id && app.title && app.nickname);
    assert.equal(Number(app.private_preview), 0);
    assert.equal(new URL(app.url).protocol, 'https:');
    ids.add(app.id);
  }
  assert.equal(ids.size, 15);
});

test('image upload, bytes, edit, reactions, safe ordering, owner and administrator deletion', async t => {
  // Sorting renumbers the whole room, so it MUST contain exclusively our own temporary posts.
  assert.equal((await list('image')).length, 0);
  const add = () => create(t, 'image', id => ({
    data: png, headers: {
      'Content-Type': 'image/png', 'X-Post-Id': id,
      'X-Post-Title': encodeURIComponent('그림 테스트'),
      'X-Post-Author': encodeURIComponent('연습'),
      'X-Post-Model': encodeURIComponent('모델')
    }
  }));
  const a = await add();
  const b = await add();
  const path = '/images/1/' + a + '.png';
  const image = await request('image', path);
  assert.match(image.headers.get('content-type') || '', /^image\/png/);
  assert.deepEqual(Buffer.from(await image.arrayBuffer()), png);
  await edit('image', a);
  await reaction('image', a);
  const initial = (await list('image')).map(p => p.id);
  assert.deepEqual([...initial].sort(), [a, b].sort());
  const [first, second] = initial;
  const result = await api('image', '/api/rooms/1/order', {
    method: 'POST', data: { source: second, target: first, side: 'before' }
  });
  assert.equal(result.moved, true);
  assert.deepEqual((await list('image')).map(p => p.id), [second, first]);
  assert.equal((await deletion('image', a, author)).deleted, true);
  await request('image', path, { expect: 404 });
  await adminDelete('image', b);
});

test('video link, edit, reactions and PIN-protected deletion', async t => {
  const videoUrl = 'https://example.invalid/test.mp4';
  const id = await create(t, 'video', id => ({
    data: { id, title: '영상 테스트', author: '연습', model: '모델', videoUrl }
  }));
  const record = (await list('video')).find(item => item.id === id);
  assert.equal(record.video_url, videoUrl);
  await edit('video', id);
  await reaction('video', id);
  await adminDelete('video', id);
});

test('webapp public link and private cover only, privacy checks and both deletion methods', async t => {
  const before = await list('webapp');
  const url = 'https://example.invalid/sample/';
  const visible = await create(t, 'webapp', id => ({
    data: { id, title: '앱 테스트', description: '설명', privatePreview: false, nickname: '연습', url }
  }));
  const hidden = await create(t, 'webapp', id => ({
    data: { id, title: '비공개 테스트', description: '설명', privatePreview: true, cover: 2 }
  }));
  const cards = await list('webapp');
  const link = cards.find(p => p.id === visible);
  const cover = cards.find(p => p.id === hidden);
  assert.equal(link.url, url);
  assert.equal(link.nickname, '연습');
  assert.equal(Number(link.mine), 1);
  assert.equal(Number(link.private_preview), 0);
  assert.equal(Number(cover.private_preview), 1);
  assert.equal(cover.url, null);
  assert.equal(cover.nickname, null);
  assert.equal(cover.description, '설명');
  const path = post(hidden) + '/preview.png';
  const preview = await request('webapp', path);
  assert.match(preview.headers.get('content-type') || '', /^image\/png/);
  const preset = await request('webapp', '/covers/2.png');
  assert.deepEqual(Buffer.from(await preview.arrayBuffer()), Buffer.from(await preset.arrayBuffer()));
  await request('webapp', post(visible) + '/preview.png', { expect: 404 });
  await reaction('webapp', visible);
  await adminDelete('webapp', hidden);
  await request('webapp', path, { expect: 404 });
  assert.equal((await deletion('webapp', visible, author)).deleted, true);
  assert.deepEqual(await list('webapp'), before);
});
