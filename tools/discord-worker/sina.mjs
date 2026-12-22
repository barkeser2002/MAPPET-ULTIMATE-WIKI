/* Worker'ı sahte bir Discord'a karşı dener. Çalıştır: node --test tools/discord-worker/sina.mjs */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';

const SITE = 'https://mappet.bariskeser.com';
const WORKER = 'https://mappet-discord.bariskeser.com';
const AYAR = {
  SITE, DISCORD_CLIENT_ID: '111', DISCORD_SUNUCU: '222',
  DISCORD_ROLLER: { ogrenci: '330', kolay: '333', orta: '334', zor: '335' }, DISCORD_KANALLAR: { hosgeldin: '51', yardim: '52', kutlama: '53' },
  DISCORD_CLIENT_SECRET: 'gizli-istemci', DISCORD_BOT_TOKEN: 'gizli-bot',
};

let env, istekler, yanitlar, bekleyen;
const json = (veri, kod = 200) => () => Response.json(veri, { status: kod });

// Discord'da yeni açılan rol @everyone'ın yetkileriyle başlar. 222 = @everyone.
const roller = (yetki) => json([{ id: '222', permissions: '104324673' }, { id: '333', permissions: String(yetki) }]);

/** D1'in kullandığımız kadarı, gerçek SQLite üstünde. */
function sahteD1() {
  const db = new DatabaseSync(':memory:');
  const hazirla = (sorgu, degerler = []) => ({
    bind: (...d) => hazirla(sorgu, d),
    all: async () => ({ results: db.prepare(sorgu).all(...degerler) }),
    run: async () => { db.exec(sorgu); },
  });
  return { prepare: (sorgu) => hazirla(sorgu) };
}

beforeEach(() => {
  env = { ...AYAR, VT: sahteD1() };
  istekler = [];
  bekleyen = [];
  yanitlar = {
    'POST /oauth2/token': json({ access_token: 'jeton', token_type: 'Bearer', scope: 'identify guilds.join' }),
    'GET /users/@me': json({ id: '444', username: 'ezo', global_name: 'Ezo Çağrı' }),
    'POST /oauth2/token/revoke': json({}),
    'GET /guilds/222/roles': roller('104324673'),
    'PUT /guilds/222/members/444': json({ user: { id: '444' } }, 201),
    'GET /guilds/222/members/444': json({ user: { id: '444' }, roles: ['330'] }),
    'PUT /guilds/222/members/444/roles/330': () => new Response(null, { status: 204 }),
    'PUT /guilds/222/members/444/roles/333': () => new Response(null, { status: 204 }),
    'POST /channels/51/messages': json({ id: '9' }),
    'POST /channels/53/messages': json({ id: '9' }),
    'GET /channels/51/messages': json([]),
  };
  console.error = () => {};
  globalThis.fetch = async (adres, secenek = {}) => {
    const url = new URL(adres);
    assert.equal(url.origin, 'https://discord.com');
    const anahtar = (secenek.method || 'GET') + ' ' + url.pathname.replace('/api/v10', '');
    istekler.push({ anahtar, basliklar: secenek.headers, govde: secenek.body && String(secenek.body) });
    assert.ok(yanitlar[anahtar], 'beklenmeyen Discord isteği: ' + anahtar);
    return yanitlar[anahtar]();
  };
});

async function iste(yol, { method = 'GET', cerezler = {}, origin = SITE, govde } = {}) {
  const headers = { 'CF-Connecting-IP': '192.0.2.1' };
  if (origin) headers.Origin = origin;
  const cookie = Object.entries(cerezler).map(([k, v]) => k + '=' + v).join('; ');
  if (cookie) headers.Cookie = cookie;
  const yanit = await worker.fetch(new Request(WORKER + yol, { method, headers, body: govde }), env, { waitUntil: (p) => bekleyen.push(p) });
  await Promise.all(bekleyen.splice(0));
  return yanit;
}

function yazilan(yanit) {
  return Object.fromEntries(yanit.headers.getSetCookie().map((c) => {
    assert.match(c, /; Path=\/; Max-Age=\d+; Secure; HttpOnly; SameSite=Lax$/);
    const [ad, deger] = c.split(';')[0].split(/=(.*)/s);
    return [ad, deger];
  }));
}

async function basla(donus = '/bootcamp/01-panel.html') {
  const y = await iste('/giris?donus=' + encodeURIComponent(donus), { origin: null });
  return { onay: new URL(y.headers.get('Location')), cerezler: yazilan(y) };
}

async function girisYap(donus) {
  const { onay, cerezler } = await basla(donus);
  const y = await iste('/geri?code=KOD&state=' + onay.searchParams.get('state'), { cerezler, origin: null });
  return { donus: y.headers.get('Location'), cerezler: yazilan(y) };
}

const oturum = async () => ({ '__Host-discord': (await girisYap()).cerezler['__Host-discord'] });

test('giriş yalnız kimlik ve sunucuya katma iznini ister', async () => {
  const { onay } = await basla();
  assert.equal(onay.origin + onay.pathname, 'https://discord.com/oauth2/authorize');
  assert.equal(onay.searchParams.get('scope'), 'identify guilds.join');
  assert.equal(onay.searchParams.get('redirect_uri'), WORKER + '/geri');
  assert.ok(onay.searchParams.get('state').length >= 32);
  assert.ok(!onay.href.includes('gizli'));
});

test('giriş tamamlanınca aynı sayfaya dönülür, ad okunur, izin kapatılır', async () => {
  const { donus, cerezler } = await girisYap('/bootcamp/01-panel.html?a=1#adim-2');
  assert.equal(donus, SITE + '/bootcamp/01-panel.html?a=1&discord=tamam#adim-2');
  assert.equal(cerezler['__Host-discord-giris'], '');
  assert.deepEqual(istekler.map((i) => i.anahtar), ['POST /oauth2/token', 'GET /users/@me', 'PUT /guilds/222/members/444', 'POST /channels/51/messages', 'POST /oauth2/token/revoke']);
  assert.deepEqual(JSON.parse(istekler[2].govde), { access_token: 'jeton', roles: ['330'] });
  assert.match(JSON.parse(istekler[3].govde).content, /^<@444> /);
  assert.deepEqual(JSON.parse(istekler[3].govde).allowed_mentions, { users: ['444'] });
  assert.equal(new URLSearchParams(istekler[0].govde).get('redirect_uri'), WORKER + '/geri');
  const y = await iste('/ben', { cerezler: { '__Host-discord': cerezler['__Host-discord'] } });
  assert.deepEqual(await y.json(), { ad: 'Ezo Çağrı' });
  assert.equal(y.headers.get('Access-Control-Allow-Origin'), SITE);
  assert.equal(y.headers.get('Access-Control-Allow-Credentials'), 'true');
});

test('zaten üye olan yeniden karşılanmaz, yalnız Öğrenci rolünü alır', async () => {
  yanitlar['PUT /guilds/222/members/444'] = () => new Response(null, { status: 204 });
  assert.match((await girisYap()).donus, /discord=tamam$/);
  const giden = istekler.map((i) => i.anahtar);
  assert.ok(giden.includes('PUT /guilds/222/members/444/roles/330'));
  assert.ok(!giden.includes('POST /channels/51/messages'));
});

test('sunucuya katılamayan yine de giriş yapar ve izni kapatılır', async () => {
  yanitlar['PUT /guilds/222/members/444'] = json({ message: 'The user is banned from this guild.', code: 40007 }, 403);
  const { donus, cerezler } = await girisYap();
  assert.match(donus, /discord=tamam$/);
  assert.ok(cerezler['__Host-discord']);
  assert.ok(istekler.some((i) => i.anahtar === 'POST /oauth2/token/revoke'));
});

test('davetle gelen bir kez karşılanır', async () => {
  const an = new Date().toISOString(), eski = new Date(Date.now() - 2 * 864e5).toISOString();
  const katildi = (id, ek = {}) => ({ type: 7, author: { id, ...ek }, mentions: [], timestamp: an });
  yanitlar['GET /channels/51/messages'] = json([
    katildi('901'), katildi('902'), katildi('903', { bot: true }), { ...katildi('904'), timestamp: eski }, katildi('901'),
    { type: 0, author: { id: '111' }, mentions: [{ id: '902' }], timestamp: an },
    { type: 0, author: { id: '777' }, mentions: [{ id: '901' }], timestamp: an },
  ]);
  await worker.scheduled({}, env, { waitUntil: (p) => bekleyen.push(p) });
  await Promise.all(bekleyen.splice(0));
  const giden = istekler.filter((i) => i.anahtar === 'POST /channels/51/messages').map((i) => JSON.parse(i.govde).allowed_mentions.users[0]);
  assert.deepEqual(giden, ['901']);
});

const kaydet = (c, adim) => iste('/ilerleme', { method: 'POST', cerezler: c, govde: JSON.stringify({ adim }) });

test('ilerleme birleşir, eksilmez, silinebilir', async () => {
  const c = await oturum();
  let y = await kaydet(c, { 'ilk-ders': [0, 2] });
  assert.deepEqual(await y.json(), { ad: 'Ezo Çağrı', adim: { 'ilk-ders': [0, 2] } });
  y = await kaydet(c, { 'ilk-ders': [1], degiskenler: [0] });
  assert.deepEqual((await y.json()).adim, { 'ilk-ders': [0, 1, 2], degiskenler: [0] });
  assert.deepEqual((await (await kaydet(c, {})).json()).adim, { 'ilk-ders': [0, 1, 2], degiskenler: [0] });
  assert.equal((await iste('/ilerleme/sil', { method: 'POST', cerezler: c })).status, 200);
  assert.deepEqual((await (await kaydet(c, {})).json()).adim, {});
});

test('herkes yalnız kendi ilerlemesini görür', async () => {
  await kaydet(await oturum(), { 'ilk-ders': [0] });
  yanitlar['GET /users/@me'] = json({ id: '445', username: 'baska' });
  yanitlar['PUT /guilds/222/members/445'] = json({}, 201);
  assert.deepEqual((await (await kaydet(await oturum(), {})).json()).adim, {});
});

test('bozuk ya da çok büyük ilerleme kabul edilmez', async () => {
  const c = await oturum();
  const y = await kaydet(c, { 'ilk-ders': [0, -1, 1.5, '2', 100, 0], '<b>': [1], __proto__x: [1], bos: [], dizi: 'x' });
  assert.deepEqual((await y.json()).adim, { 'ilk-ders': [0] });
  assert.equal((await iste('/ilerleme', { method: 'POST', cerezler: c, govde: 'x' })).status, 400);
  assert.equal((await iste('/ilerleme', { method: 'POST', cerezler: c, govde: 'x'.repeat(70000) })).status, 413);
  assert.equal((await iste('/ilerleme', { method: 'POST', govde: '{}' })).status, 401);
  assert.equal((await iste('/ilerleme', { method: 'POST', cerezler: c, govde: '{}', origin: 'https://kotu.example' })).status, 403);
  assert.equal((await iste('/ilerleme/sil', { method: 'POST', cerezler: c, origin: 'https://kotu.example' })).status, 403);
});

test('görünen adı olmayan hesapta kullanıcı adı kullanılır', async () => {
  yanitlar['GET /users/@me'] = json({ id: '444', username: 'ezo', global_name: null });
  assert.deepEqual(await (await iste('/ben', { cerezler: await oturum() })).json(), { ad: 'ezo' });
});

test('başka siteye yönlendirme yapılamaz', async () => {
  for (const kotu of ['https://kotu.example/', '//kotu.example/', '/\\kotu.example', 'javascript:alert(1)', 'http://[']) {
    const { donus } = await girisYap(kotu);
    assert.equal(new URL(donus).origin, SITE, kotu);
  }
});

test('state uymazsa ya da çerez yoksa kod kullanılmaz', async () => {
  const { cerezler } = await basla();
  for (const [yol, c] of [['/geri?code=KOD&state=baska', cerezler], ['/geri?code=KOD', cerezler], ['/geri?code=KOD&state=x', {}], ['/geri?code=KOD&state=', { '__Host-discord-giris': '.%2F' }]]) {
    const y = await iste(yol, { cerezler: c, origin: null });
    assert.match(y.headers.get('Location'), /discord=hata$/);
    assert.ok(!yazilan(y)['__Host-discord']);
  }
  assert.equal(istekler.length, 0);
});

test('vazgeçen ziyaretçi sayfasına döner', async () => {
  const { onay, cerezler } = await basla();
  const y = await iste('/geri?error=access_denied&state=' + onay.searchParams.get('state'), { cerezler, origin: null });
  assert.equal(y.headers.get('Location'), SITE + '/bootcamp/01-panel.html?discord=iptal');
});

test('oynanmış, süresi geçmiş ya da başka anahtarla imzalanmış oturum geçmez', async () => {
  const c = await oturum();
  const [govde, imza] = c['__Host-discord'].split('.');
  const sahte = Buffer.from(JSON.stringify({ no: '1', ad: 'x', son: 9e9 })).toString('base64url');
  for (const deger of [sahte + '.' + imza, govde + '.', govde, '.', 'çöp.çöp', govde + '.' + imza.slice(0, -4)]) {
    assert.deepEqual(await (await iste('/ben', { cerezler: { '__Host-discord': encodeURI(deger) } })).json(), { ad: null });
  }
  env.DISCORD_CLIENT_SECRET = 'yenilendi';
  assert.deepEqual(await (await iste('/ben', { cerezler: c })).json(), { ad: null });
  env.DISCORD_CLIENT_SECRET = AYAR.DISCORD_CLIENT_SECRET;
  const saat = Date.now;
  Date.now = () => saat() + 31 * 864e5;
  try { assert.deepEqual(await (await iste('/ben', { cerezler: c })).json(), { ad: null }); } finally { Date.now = saat; }
});

test('giriş yapan kişiye rol verilir', async () => {
  const c = await oturum();
  istekler.length = 0;
  const y = await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c });
  assert.equal(y.status, 200);
  assert.deepEqual(await y.json(), { durum: 'verildi', rol: 'Çırak' });
  assert.deepEqual(istekler.map((i) => i.anahtar), ['GET /guilds/222/members/444', 'GET /guilds/222/roles', 'PUT /guilds/222/members/444/roles/333', 'POST /channels/53/messages']);
  assert.ok(istekler.every((i) => i.basliklar.Authorization === 'Bot gizli-bot' && /^DiscordBot \(/.test(i.basliklar['User-Agent'])));
});

test('rol zaten varsa yeniden kutlanmaz, bilinmeyen seviye verilmez', async () => {
  const c = await oturum();
  istekler.length = 0;
  yanitlar['GET /guilds/222/members/444'] = json({ roles: ['333'] });
  assert.deepEqual(await (await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c })).json(), { durum: 'verildi', rol: 'Çırak' });
  assert.equal(istekler.length, 1);
  for (const s of ['?seviye=ogrenci', '?seviye=constructor', '']) assert.equal((await iste('/rol' + s, { method: 'POST', cerezler: c })).status, 400);
  assert.equal(istekler.length, 1);
});

test('girişsiz ya da başka siteden gelen rol isteği Discord\'a ulaşmaz', async () => {
  const c = await oturum();
  istekler.length = 0;
  assert.equal((await iste('/rol?seviye=kolay', { method: 'POST' })).status, 401);
  for (const origin of ['https://git.bariskeser.com', 'https://kotu.example', null]) {
    assert.equal((await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c, origin })).status, 403);
  }
  assert.equal((await iste('/rol?seviye=kolay', { cerezler: c })).status, 404);
  assert.equal(istekler.length, 0);
});

test('yönetim yetkisi taşıyan ya da sunucuda olmayan rol verilmez', async () => {
  const c = await oturum();
  for (const cevap of [...[3, 4, 13, 28, 40].map((bit) => roller(104324673n | (1n << BigInt(bit)))), json([{ id: '222', permissions: '0' }])]) {
    yanitlar['GET /guilds/222/roles'] = cevap;
    istekler.length = 0;
    const y = await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c });
    assert.deepEqual(await y.json(), { durum: 'kurulum' });
    assert.ok(!istekler.some((i) => i.anahtar.startsWith('PUT')));
  }
});

test('Discord hataları anlaşılır bir duruma çevrilir', async () => {
  const c = await oturum();
  const PUT = 'PUT /guilds/222/members/444/roles/333', GET = 'GET /guilds/222/members/444';
  yanitlar[GET] = json({ message: 'Unknown Member', code: 10007 }, 404);
  assert.deepEqual(await (await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c })).json(), { durum: 'uye-degil' });
  yanitlar[GET] = json({ roles: [] });
  for (const [yanit, beklenen] of [
    [json({ message: 'Unknown Member', code: 10007 }, 404), 'uye-degil'],
    [json({ message: 'Missing Permissions', code: 50013 }, 403), 'kurulum'],
    [json({ message: 'rate limited', retry_after: 3 }, 429), 'yogun'],
    [() => new Response('<html>error code: 1015</html>', { status: 429 }), 'yogun'],
    [json({ message: 'blocked', code: 40333 }, 403), 'yogun'],
    [() => new Response('', { status: 502 }), 'yogun'],
  ]) {
    yanitlar[PUT] = yanit;
    const y = await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c });
    assert.ok(y.status >= 400);
    assert.deepEqual(await y.json(), { durum: beklenen });
  }
});

test('Discord girişte hata verirse ziyaretçi siteye döner', async () => {
  yanitlar['POST /oauth2/token'] = json({ error: 'invalid_client' }, 401);
  assert.match((await girisYap()).donus, /discord=hata$/);
  yanitlar['POST /oauth2/token'] = () => new Response('error code: 1015', { status: 429 });
  assert.match((await girisYap()).donus, /discord=yogun$/);
});

test('istek sınırı aşılınca Discord\'a gidilmez', async () => {
  const c = await oturum();
  istekler.length = 0;
  const anahtarlar = [];
  env.SINIR = { limit: async ({ key }) => { anahtarlar.push(key); return { success: false }; } };
  assert.equal((await iste('/rol?seviye=kolay', { method: 'POST', cerezler: c })).status, 429);
  assert.match((await girisYap()).donus, /discord=yogun$/);
  assert.deepEqual(anahtarlar, ['rol:444', 'geri:192.0.2.1']);
  assert.equal(istekler.length, 0);
});

test('çıkış oturumu siler', async () => {
  const y = await iste('/cikis', { method: 'POST', cerezler: await oturum() });
  assert.equal(yazilan(y)['__Host-discord'], '');
  assert.equal((await iste('/cikis', { method: 'POST', origin: 'https://kotu.example' })).status, 403);
});

test('eksik ayarda gizli değer yazılmaz, site çalışmaya devam eder', async () => {
  assert.equal((await iste('/')).status, 200);
  delete env.DISCORD_BOT_TOKEN;
  delete env.DISCORD_ROLLER;
  const y = await iste('/');
  assert.equal(y.status, 503);
  const metin = await y.text();
  assert.equal(metin, 'Eksik ayarlar: DISCORD_ROLLER, DISCORD_BOT_TOKEN');
  assert.equal((await iste('/giris?donus=/wiki.html', { origin: null })).headers.get('Location'), SITE + '/wiki.html?discord=hata');
  assert.deepEqual(await (await iste('/ben')).json(), { ad: null });
});
