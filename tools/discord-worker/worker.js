/* Mappet Ultimate Wiki'yi Discord'a bağlayan Cloudflare Worker. Kurulum: OKU.md

   GET  /giris?donus=/bootcamp/   Discord'un onay ekranına gönderir
   GET  /geri                     dönüş: kişiyi sunucuya katar, oturum çerezini yazar, siteye yollar
   POST /ilerleme                 { adim } alır, hesaptakiyle birleştirir, { ad, adim } döner
   POST /ilerleme/sil             hesaptaki ilerlemeyi siler
   POST /rol?seviye=kolay         { durum }: verildi, giris-yok, uye-degil, yogun, kurulum
   POST /cikis                    oturum çerezini siler
   GET  /ben                      { ad } ya da { ad: null }
   GET  /                         eksik ayar var mı
   Zamanlı iş                     davet bağlantısıyla gelenleri de karşılar

   Saklanan tek veri, giriş yapan kişinin Discord numarası ve bitirdiği ders adımlarıdır (D1). Ad, imzalı
   bir çerezle kişinin kendi tarayıcısında durur. Bot token'ı yalnız Cloudflare'deki gizli ayardadır,
   siteye hiç gitmez. */

const DISCORD = 'https://discord.com';
const API = DISCORD + '/api/v10';
// Discord, botlardan bu biçimde bir ad ister; adsız istekleri engelleyebilir.
const KIMLIK = 'DiscordBot (https://mappet.bariskeser.com, 1.0)';

// __Host-: çerez yalnız bu adrese gider, bariskeser.com altındaki öteki siteler onu göremez ve değiştiremez.
const OTURUM = '__Host-discord';
const GIRIS = '__Host-discord-giris';
const OTURUM_SANIYE = 30 * 24 * 60 * 60;
const GIRIS_SANIYE = 10 * 60;

const AYARLAR = ['SITE', 'DISCORD_CLIENT_ID', 'DISCORD_SUNUCU', 'DISCORD_ROLLER', 'DISCORD_KANALLAR', 'DISCORD_CLIENT_SECRET', 'DISCORD_BOT_TOKEN'];

// Bitirilen seviye -> verilen rol. Rollerin numaraları wrangler.jsonc içinde.
const SEVIYELER = { kolay: 'Çırak', orta: 'Kalfa', zor: 'Usta' };

/* "Bu seviyeyi bitirdim" bilgisi ziyaretçinin tarayıcısından gelir ve taklit edilebilir. Bu yüzden bot, yönetim
   yetkisi taşıyan bir rolü asla vermez. Sayılar Discord'un yetki tablosundaki bit sıralarıdır. */
const TEHLIKELI = [
  1, 2, 3, 4, 5, // üye atma, yasaklama, yönetici, kanal ve sunucu yönetimi
  7, 13, 17, // denetim kaydı, mesaj yönetimi, @everyone
  22, 23, 24, // seste susturma, sağırlaştırma, taşıma
  27, 28, 29, 30, // takma ad, rol, webhook ve emoji yönetimi
  33, 34, 40, 51, // etkinlik ve alt başlık yönetimi, zaman aşımı, mesaj sabitleme
].reduce((toplam, bit) => toplam | (1n << BigInt(bit)), 0n);

export default {
  async fetch(istek, env, ctx) {
    try {
      return await yonlendir(istek, env, ctx);
    } catch (hata) {
      console.error('beklenmeyen hata', hata);
      return new Response('Beklenmeyen bir hata oldu.', { status: 500 });
    }
  },
  async scheduled(olay, env, ctx) {
    if (!eksikler(env).length) ctx.waitUntil(karsila(env));
  },
};

function yonlendir(istek, env, ctx) {
  const url = new URL(istek.url);
  switch (istek.method + ' ' + url.pathname) {
    case 'GET /': return durum(env);
    case 'GET /giris': return giris(url, env);
    case 'GET /geri': return geri(istek, url, env, ctx);
    case 'GET /ben': return ben(istek, env);
    case 'POST /ilerleme': return ilerleme(istek, env);
    case 'POST /ilerleme/sil': return ilerlemeSil(istek, env);
    case 'POST /rol': return rol(istek, url, env, ctx);
    case 'POST /cikis': return cikis(istek, env);
    default: return new Response('Böyle bir adres yok.', { status: 404 });
  }
}

function eksikler(env) {
  return AYARLAR.filter((ad) => !env[ad]);
}

/** Kurulumu yapan kişi için: yalnız eksik ayarların adını söyler, değerini asla. */
function durum(env) {
  const eksik = eksikler(env);
  return new Response(eksik.length ? 'Eksik ayarlar: ' + eksik.join(', ') : 'Ayarların hepsi girilmiş.', { status: eksik.length ? 503 : 200 });
}

// ---- Giriş ----

/** Yalnız sitenin kendi sayfalarına dönülür; başka adres verilirse ana sayfaya. */
function donusAdresi(env, yol, sonuc) {
  let adres = new URL('/', env.SITE);
  try {
    const istenen = new URL(yol || '/', env.SITE);
    if (istenen.origin === adres.origin) adres = istenen;
  } catch { /* bozuk yol: ana sayfa */ }
  if (sonuc) adres.searchParams.set('discord', sonuc);
  return adres;
}

function siteyeDon(env, yol, sonuc, cerezler = []) {
  const yanit = new Response(null, { status: 302, headers: { Location: donusAdresi(env, yol, sonuc).href, 'Cache-Control': 'no-store' } });
  for (const c of cerezler) yanit.headers.append('Set-Cookie', c);
  return yanit;
}

function giris(url, env) {
  if (!env.SITE) return durum(env);
  const adres = donusAdresi(env, url.searchParams.get('donus'));
  const yol = adres.pathname + adres.search + adres.hash;
  if (eksikler(env).length) return siteyeDon(env, yol, 'hata');

  const anahtar = base64url(crypto.getRandomValues(new Uint8Array(24)));
  const onay = new URL(DISCORD + '/oauth2/authorize');
  onay.search = new URLSearchParams({
    response_type: 'code',
    client_id: env.DISCORD_CLIENT_ID,
    scope: 'identify guilds.join',
    state: anahtar,
    redirect_uri: url.origin + '/geri',
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: onay.href,
      'Set-Cookie': cerez(GIRIS, anahtar + '.' + encodeURIComponent(yol), GIRIS_SANIYE),
      'Cache-Control': 'no-store',
    },
  });
}

async function geri(istek, url, env, ctx) {
  if (eksikler(env).length) return durum(env);
  const [, anahtar, yolKodlu] = /^([\w-]+)\.(.*)$/.exec(cerezOku(istek, GIRIS) || '') || [];
  const yol = coz(yolKodlu);
  const sil = cerez(GIRIS, '', 0);
  const kod = url.searchParams.get('code');

  // Girişi bu tarayıcı başlatmadıysa ya da süre dolduysa kodu kullanma.
  if (!anahtar || anahtar !== url.searchParams.get('state')) return siteyeDon(env, yol, 'hata', [sil]);
  if (!kod) return siteyeDon(env, yol, url.searchParams.get('error') === 'access_denied' ? 'iptal' : 'hata', [sil]);
  if (!(await izinVar(env, 'geri:' + istek.headers.get('CF-Connecting-IP')))) return siteyeDon(env, yol, 'yogun', [sil]);

  const uygulama = {
    Authorization: 'Basic ' + btoa(env.DISCORD_CLIENT_ID + ':' + env.DISCORD_CLIENT_SECRET),
    'User-Agent': KIMLIK,
  };
  const belge = await fetch(API + '/oauth2/token', {
    method: 'POST',
    headers: uygulama,
    body: new URLSearchParams({ grant_type: 'authorization_code', code: kod, redirect_uri: url.origin + '/geri' }),
  });
  if (!belge.ok) return siteyeDon(env, yol, await discordHatasi('oturum açma', belge), [sil]);
  const { access_token: jeton } = await belge.json();

  const kim = await fetch(API + '/users/@me', { headers: { Authorization: 'Bearer ' + jeton, 'User-Agent': KIMLIK } });
  const uye = kim.ok ? await kim.json() : null;
  if (uye) await sunucuyaKat(env, ctx, uye.id, jeton);
  // Ad okundu, kişi katıldı, izin artık gerekmiyor: Discord tarafında da kapat.
  ctx.waitUntil(fetch(API + '/oauth2/token/revoke', {
    method: 'POST', headers: uygulama, body: new URLSearchParams({ token: jeton, token_type_hint: 'access_token' }),
  }).catch((hata) => console.error('izin kapatılamadı', hata)));
  if (!uye) return siteyeDon(env, yol, await discordHatasi('ad okuma', kim), [sil]);

  const oturum = await imzala(env, { no: uye.id, ad: uye.global_name || uye.username, son: simdi() + OTURUM_SANIYE });
  return siteyeDon(env, yol, 'tamam', [sil, cerez(OTURUM, oturum, OTURUM_SANIYE)]);
}

/** Olmazsa (yasaklı, sunucu sınırı dolu) giriş yine de tamamlanır; kişi davet bağlantısını kullanabilir. */
async function sunucuyaKat(env, ctx, no, jeton) {
  const ogrenci = env.DISCORD_ROLLER.ogrenci;
  const yanit = await bot(env, 'PUT', '/guilds/' + env.DISCORD_SUNUCU + '/members/' + no, { access_token: jeton, roles: [ogrenci] });
  if (yanit.status === 201) ctx.waitUntil(hosGeldin(env, no));
  else if (yanit.status === 204) ctx.waitUntil(bot(env, 'PUT', '/guilds/' + env.DISCORD_SUNUCU + '/members/' + no + '/roles/' + ogrenci)); // zaten üye
  else await discordHatasi('sunucuya katma', yanit);
}

// ---- Karşılama ----

const SELAMLAR = [
  'aramıza katıldı! Çalışma masan hazır, ilk scriptin seni bekliyor.',
  'dünyaya girdi! İlk ders birkaç dakika, kurulum bile yok.',
  'geldi! Kazmanı bırak, bugün klavye ile inşa ediyoruz.',
  'sunucuya ışınlandı! Hiç kod bilmesen de doğru yerdesin.',
];

async function hosGeldin(env, no) {
  const { hosgeldin, yardim } = env.DISCORD_KANALLAR;
  const selam = SELAMLAR[Number(BigInt(no) % BigInt(SELAMLAR.length))];
  const dugme = (label, url, name) => ({ type: 2, style: 5, label, url, emoji: { name } });
  const yanit = await bot(env, 'POST', '/channels/' + hosgeldin + '/messages', {
    content: '<@' + no + '> ' + selam,
    allowed_mentions: { users: [no] },
    components: [{ type: 1, components: [
      dugme('Kursa başla', new URL('/bootcamp/', env.SITE).href, '🎮'),
      dugme('Yardım iste', 'https://discord.com/channels/' + env.DISCORD_SUNUCU + '/' + yardim, '🙋'),
    ] }],
  });
  if (!yanit.ok) await discordHatasi('hoş geldin mesajı', yanit);
}

/** Siteden girenler anında karşılanır. Davetle gelenleri bot göremez; Discord'un kanala yazdığı "katıldı"
    mesajlarından bulur. Botun daha önce etiketlediği kişi karşılanmış sayılır, ayrı kayıt gerekmez. */
async function karsila(env) {
  const yanit = await bot(env, 'GET', '/channels/' + env.DISCORD_KANALLAR.hosgeldin + '/messages?limit=50');
  if (!yanit.ok) return discordHatasi('yeni gelenleri okuma', yanit);
  const mesajlar = await yanit.json();
  const karsilanan = new Set(mesajlar.filter((m) => m.author.id === env.DISCORD_CLIENT_ID).flatMap((m) => m.mentions.map((k) => k.id)));
  const KATILDI = 7;
  const yeni = mesajlar.filter((m) => m.type === KATILDI && !m.author.bot && !karsilanan.has(m.author.id) && Date.now() - Date.parse(m.timestamp) < 864e5);
  for (const no of new Set(yeni.reverse().map((m) => m.author.id).slice(0, 10))) await hosGeldin(env, no);
}

// ---- Sitenin çağırdıkları ----

function yanitla(env, veri, kod = 200, cerezi) {
  const basliklar = {
    'Access-Control-Allow-Origin': env.SITE ? new URL(env.SITE).origin : 'null',
    'Access-Control-Allow-Credentials': 'true',
    Vary: 'Origin',
    'Cache-Control': 'no-store',
  };
  if (cerezi) basliklar['Set-Cookie'] = cerezi;
  return Response.json(veri, { status: kod, headers: basliklar });
}

/** Başka bir site, ziyaretçinin çereziyle bizim adımıza istek atamasın. */
function sitedenMi(istek, env) {
  return !!env.SITE && istek.headers.get('Origin') === new URL(env.SITE).origin;
}

async function ben(istek, env) {
  const kisi = await oturumOku(istek, env);
  return yanitla(env, { ad: kisi ? kisi.ad : null });
}

function cikis(istek, env) {
  if (!sitedenMi(istek, env)) return yanitla(env, { durum: 'yasak' }, 403);
  return yanitla(env, { ad: null }, 200, cerez(OTURUM, '', 0));
}

/** Sitenin POST'larının ortak kapısı: { kisi } ya da { ret: yanıt }. */
async function kapi(istek, env, ne) {
  if (!sitedenMi(istek, env)) return { ret: yanitla(env, { durum: 'yasak' }, 403) };
  if (eksikler(env).length) return { ret: yanitla(env, { durum: 'kurulum' }, 503) };
  const kisi = await oturumOku(istek, env);
  if (!kisi) return { ret: yanitla(env, { durum: 'giris-yok' }, 401) };
  if (!(await izinVar(env, ne + ':' + kisi.no))) return { ret: yanitla(env, { durum: 'yogun' }, 429) };
  return { kisi };
}

async function rol(istek, url, env, ctx) {
  const { kisi, ret } = await kapi(istek, env, 'rol');
  if (ret) return ret;
  const seviye = url.searchParams.get('seviye');
  if (!Object.hasOwn(SEVIYELER, seviye)) return yanitla(env, { durum: 'gecersiz' }, 400);
  const no = env.DISCORD_ROLLER[seviye];
  const sunucu = '/guilds/' + env.DISCORD_SUNUCU;

  const uye = await bot(env, 'GET', sunucu + '/members/' + kisi.no);
  if (!uye.ok) return rolHatasi(env, await discordHatasi('üyeyi okuma', uye));
  if ((await uye.json()).roles.includes(no)) return yanitla(env, { durum: 'verildi', rol: SEVIYELER[seviye] });

  const liste = await bot(env, 'GET', sunucu + '/roles');
  if (!liste.ok) return rolHatasi(env, await discordHatasi('rolleri okuma', liste));
  const yetki = Object.fromEntries((await liste.json()).map((r) => [r.id, BigInt(r.permissions)]));
  // @everyone rolünün numarası sunucununkiyle aynıdır; herkeste zaten olan yetki sayılmaz.
  if (yetki[no] === undefined || yetki[no] & TEHLIKELI & ~yetki[env.DISCORD_SUNUCU]) {
    console.error(SEVIYELER[seviye] + (yetki[no] === undefined ? ' rolü sunucuda yok.' : ' rolü yönetim yetkisi taşıyor, verilmedi. Yetkilerini kapat.'));
    return rolHatasi(env, 'hata');
  }

  const sonuc = await bot(env, 'PUT', sunucu + '/members/' + kisi.no + '/roles/' + no, undefined, 'Bootcamp: ' + seviye + ' seviye bitti (siteden)');
  if (!sonuc.ok) return rolHatasi(env, await discordHatasi('rol verme', sonuc));
  ctx.waitUntil(bot(env, 'POST', '/channels/' + env.DISCORD_KANALLAR.kutlama + '/messages', {
    content: '🎉 <@' + kisi.no + '> Bootcamp\'te **' + seviye + ' seviyeyi** bitirdi, artık bir **' + SEVIYELER[seviye] + '**!',
    allowed_mentions: { users: [kisi.no] },
  }));
  return yanitla(env, { durum: 'verildi', rol: SEVIYELER[seviye] });
}

// ---- İlerleme ----

const EN_COK = 64 * 1024;

/** { "ilk-ders": [0, 1, 2] } biçimini süzer: tanınmayan her şey atılır. */
function adimSuz(ham) {
  const temiz = {};
  if (!ham || typeof ham !== 'object') return temiz;
  for (const [ders, adimlar] of Object.entries(ham).slice(0, 500)) {
    if (!/^[a-z0-9-]{1,60}$/.test(ders) || !Array.isArray(adimlar)) continue;
    const l = [...new Set(adimlar.filter((n) => Number.isInteger(n) && n >= 0 && n < 100))].sort((a, b) => a - b);
    if (l.length) temiz[ders] = l;
  }
  return temiz;
}

/** Tablo ilk kullanımda kendiliğinden açılır; kurulumda ayrıca bir adım gerekmez. */
async function vt(env, sorgu, ...degerler) {
  const calistir = () => env.VT.prepare(sorgu).bind(...degerler).all();
  try {
    return (await calistir()).results;
  } catch (hata) {
    if (!/no such table/.test(String(hata))) throw hata;
    await env.VT.prepare('CREATE TABLE IF NOT EXISTS ilerleme (no TEXT PRIMARY KEY, adim TEXT NOT NULL) WITHOUT ROWID').run();
    return (await calistir()).results;
  }
}

/** Birleştirir, asla eksiltmez: iki cihazdaki ilerleme toplanır. */
async function ilerleme(istek, env) {
  const { kisi, ret } = await kapi(istek, env, 'ilerleme');
  if (ret) return ret;
  const metin = await istek.text();
  if (metin.length > EN_COK) return yanitla(env, { durum: 'gecersiz' }, 413);
  let gelen;
  try { gelen = adimSuz(JSON.parse(metin).adim); } catch { return yanitla(env, { durum: 'gecersiz' }, 400); }

  const [satir] = await vt(env, 'SELECT adim FROM ilerleme WHERE no = ?', kisi.no);
  const eski = satir ? satir.adim : '{}';
  const toplam = JSON.parse(eski);
  for (const ders in gelen) toplam[ders] = [...new Set([...(toplam[ders] || []), ...gelen[ders]])].sort((a, b) => a - b);
  const yeni = JSON.stringify(toplam);
  if (yeni.length > EN_COK) return yanitla(env, { durum: 'gecersiz' }, 413);
  if (yeni !== eski) await vt(env, 'INSERT INTO ilerleme (no, adim) VALUES (?, ?) ON CONFLICT (no) DO UPDATE SET adim = excluded.adim', kisi.no, yeni);
  return yanitla(env, { ad: kisi.ad, adim: toplam });
}

async function ilerlemeSil(istek, env) {
  const { kisi, ret } = await kapi(istek, env, 'ilerleme');
  if (ret) return ret;
  await vt(env, 'DELETE FROM ilerleme WHERE no = ?', kisi.no);
  return yanitla(env, { durum: 'silindi' });
}

// ---- Discord ----

function bot(env, yontem, yol, veri, neden) {
  const headers = { Authorization: 'Bot ' + env.DISCORD_BOT_TOKEN, 'User-Agent': KIMLIK };
  if (veri) headers['Content-Type'] = 'application/json';
  if (neden) headers['X-Audit-Log-Reason'] = encodeURIComponent(neden);
  return fetch(API + yol, { method: yontem, headers, body: veri && JSON.stringify(veri) });
}

function rolHatasi(env, tur) {
  if (tur === 'uye-degil') return yanitla(env, { durum: 'uye-degil' }, 409);
  if (tur === 'yogun') return yanitla(env, { durum: 'yogun' }, 503);
  return yanitla(env, { durum: 'kurulum' }, 502);
}

/** Discord'un hata yanıtını kayda yazar ve ziyaretçiye söylenecek türe çevirir. */
async function discordHatasi(is, yanit) {
  const metin = (await yanit.text()).slice(0, 300);
  console.error(is + ': Discord ' + yanit.status, metin);
  let kod;
  try { kod = JSON.parse(metin).code; } catch { /* Cloudflare engeli HTML döner */ }
  if (kod === 10007) return 'uye-degil';
  if (yanit.status === 429 || yanit.status >= 500 || kod === 40333) return 'yogun';
  return 'hata';
}

/** Cloudflare'in istek sınırı. Bağlı değilse (yerel deneme) sınır yok. */
async function izinVar(env, anahtar) {
  return !env.SINIR || (await env.SINIR.limit({ key: anahtar })).success;
}

// ---- İmzalı oturum ----

const simdi = () => Math.floor(Date.now() / 1000);

/** İmza anahtarı Client Secret'tan türetilir; ayrıca bir anahtar üretip saklamak gerekmez. */
async function imzaAnahtari(env) {
  const hmac = { name: 'HMAC', hash: 'SHA-256' };
  const kok = await crypto.subtle.importKey('raw', bayt(env.DISCORD_CLIENT_SECRET), hmac, false, ['sign']);
  const tureyen = await crypto.subtle.sign('HMAC', kok, bayt('mappet-wiki oturum 1'));
  return crypto.subtle.importKey('raw', tureyen, hmac, false, ['sign', 'verify']);
}

async function imzala(env, veri) {
  const govde = base64url(bayt(JSON.stringify(veri)));
  const imza = await crypto.subtle.sign('HMAC', await imzaAnahtari(env), bayt(govde));
  return govde + '.' + base64url(new Uint8Array(imza));
}

/** Geçerli oturum varsa { no, ad, son }, yoksa null. */
async function oturumOku(istek, env) {
  const [govde, imza] = (cerezOku(istek, OTURUM) || '').split('.');
  if (!govde || !imza || !env.DISCORD_CLIENT_SECRET) return null;
  try {
    if (!(await crypto.subtle.verify('HMAC', await imzaAnahtari(env), base64urlCoz(imza), bayt(govde)))) return null;
    const veri = JSON.parse(new TextDecoder().decode(base64urlCoz(govde)));
    return veri.son > simdi() ? veri : null;
  } catch {
    return null; // bozuk çerez
  }
}

// ---- Küçük yardımcılar ----

const bayt = (metin) => new TextEncoder().encode(metin);
const base64url = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const base64urlCoz = (m) => Uint8Array.from(atob(m.replace(/-/g, '+').replace(/_/g, '/')), (h) => h.charCodeAt(0));

function coz(metin) {
  try { return decodeURIComponent(metin || ''); } catch { return ''; }
}

function cerez(ad, deger, saniye) {
  return `${ad}=${deger}; Path=/; Max-Age=${saniye}; Secure; HttpOnly; SameSite=Lax`;
}

function cerezOku(istek, ad) {
  for (const parca of (istek.headers.get('Cookie') || '').split(';')) {
    const [k, ...v] = parca.trim().split('=');
    if (k === ad) return v.join('=');
  }
  return null;
}
