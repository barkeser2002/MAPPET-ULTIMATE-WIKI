// gudumlu-kureler.js - Güdümlü küreler
// Omzunda beliren üç küre kendi hedefini bulup kıvrılarak çarpar
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/gudumlu-kureler.md (oyunda denenmedi)

var AYAR = { adet: 3, hiz: 0.9, donus: 0.18, menzil: 28, hasar: 4, omur: 70, ara: 11, bekleme: 6 };
var RENK = [0.55, 0.3, 1];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "kure_bekleme", AYAR.bekleme)) return;

    var kureler = [], yon = p.getLook();

    for (var i = 0; i < AYAR.adet; i++)
    {
        // her küre öncekinden AYAR.ara tick sonra kalkar
        kureler.push({ m: goz(p), v: { x: yon.x, y: yon.y, z: yon.z }, kalkis: 10 + i * AYAR.ara, hedef: null, bitti: false });
    }

    dongu(c, String(p.getName()), kureler, 0);
}

function dongu(c, ad, kureler, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), kalan = 0;

    for (var i = 0; i < kureler.length; i++)
    {
        var k = kureler[i];

        if (k.bitti || tick > k.kalkis + AYAR.omur) continue;

        kalan++;

        if (tick < k.kalkis) topla(w, p, k, i, tick);
        else
        {
            if (tick === k.kalkis) hedefVer(w, p, k, i);

            ucur(w, p, k);
        }
    }

    if (kalan > 0) c.scheduleScript(0, function (ctx) { dongu(ctx, ad, kureler, tick + 1); });
}

// Hazırlık: küreler başın üstünde yarım daire olur
function topla(w, p, k, i, tick)
{
    var yaw = p.getYaw() * Math.PI / 180;
    var a = (i - (AYAR.adet - 1) / 2) * 0.9, r = Math.min(1, tick / 10) * 1.2, g = goz(p);

    k.m = { x: g.x - Math.cos(yaw) * Math.sin(a) * r, y: g.y + Math.cos(a) * r, z: g.z - Math.sin(yaw) * Math.sin(a) * r };
    toz(w, k.m, RENK);
    toz(w, k.m, RENK);
}

// Kalkan küreye hedef: bakış yönündeki canlılar yakından uzağa dizilir, i. küre i. canlıyı alır
function hedefVer(w, p, k, i)
{
    var g = goz(p), yon = p.getLook();
    var aday = canlilar(w, g, AYAR.menzil, p).filter(function (e)
    {
        var m = govde(e), uz = uzaklik(m, g) || 1;

        // iç çarpım 0.6'dan büyükse canlı yaklaşık 53 derecelik koninin içindedir
        return ((m.x - g.x) * yon.x + (m.y - g.y) * yon.y + (m.z - g.z) * yon.z) / uz > 0.6;
    });

    aday.sort(function (a, b) { return uzaklik(govde(a), g) - uzaklik(govde(b), g); });

    if (aday.length > 0) k.hedef = aday[i % aday.length];

    k.v = { x: yon.x, y: yon.y, z: yon.z };
    ses(w, "entity.illusion_illager.cast_spell", g, 1, 1.4);
}

function ucur(w, p, k)
{
    if (k.hedef && k.hedef.getHp() > 0) yonel(k, govde(k.hedef));

    var son = ileri(k.m, k.v, AYAR.hiz), duvar = engel(w, k.m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, k.m, son, 0.4, p)[0];

    cizgi(w, RENK, k.m, son, 0.3);
    fx(w, "endRod", son, 1, 0.02, 0.01);

    if (vurulan || duvar)
    {
        k.bitti = true;
        fx(w, "witchMagic", son, 20, 0.3, 0.2);
        ses(w, "entity.firework.twinkle", son, 1, 1.2);

        if (vurulan) vurulan.damageAs(p, AYAR.hasar);
    }

    k.m = son;
}

// Hız yönünü hedefe doğru biraz kaydırır, sonra uzunluğunu yeniden 1 yapar
function yonel(k, h)
{
    var uz = uzaklik(h, k.m) || 1, d = AYAR.donus;
    var x = k.v.x + ((h.x - k.m.x) / uz - k.v.x) * d;
    var y = k.v.y + ((h.y - k.m.y) / uz - k.v.y) * d;
    var z = k.v.z + ((h.z - k.m.z) / uz - k.v.z) * d;
    var boy = Math.sqrt(x * x + y * y + z * z) || 1;

    k.v = { x: x / boy, y: y / boy, z: z / boy };
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Bekleme süresi: hazırsa yeniden başlatır, değilse kalanı gösterir
function hazirMi(p, anahtar, saniye)
{
    var st = p.getStates();
    var kalan = st.getNumber(anahtar) - Date.now();

    if (kalan > 0)
    {
        p.sendActionBar("§7Bekleme: §e" + (kalan / 1000).toFixed(1) + " sn");
        return false;
    }

    st.setNumber(anahtar, Date.now() + saniye * 1000);

    return true;
}

// Oyuncunun göz noktası
function goz(p)
{
    var pos = p.getPosition();

    return { x: pos.x, y: pos.y + p.getEyeHeight(), z: pos.z };
}

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

// a noktasından yon yönünde d blok ilerisi
function ileri(a, yon, d)
{
    return { x: a.x + yon.x * d, y: a.y + yon.y * d, z: a.z + yon.z * d };
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Vurulabilir mi: canlı, kullanan değil, yaratıcı ya da izleyici modda değil
function hedefMi(e, p)
{
    if (!e || !e.isLivingBase() || e.isSame(p) || e.getHp() <= 0) return false;
    if (!e.isPlayer()) return true;

    return e.getGameMode() !== 1 && e.getGameMode() !== 3;
}

// m noktasının r blok çevresindeki hedefler (JavaScript dizisi)
function canlilar(w, m, r, p)
{
    var liste = w.getEntities(m.x, m.y, m.z, r), sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        if (hedefMi(liste.get(i), p)) sonuc.push(liste.get(i));
    }

    return sonuc;
}

// a'dan b'ye giden yolun üstündeki hedefler, yakından uzağa
function yoldakiler(w, a, b, kalinlik, p)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var kare = dx * dx + dy * dy + dz * dz || 0.0001;
    var aday = canlilar(w, ileri(a, { x: dx, y: dy, z: dz }, 0.5), Math.sqrt(kare) / 2 + 2, p);
    var sonuc = [];

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i], m = govde(e);
        var t = ((m.x - a.x) * dx + (m.y - a.y) * dy + (m.z - a.z) * dz) / kare;

        t = Math.max(0, Math.min(1, t));

        var ux = a.x + dx * t - m.x, uy = a.y + dy * t - m.y, uz = a.z + dz * t - m.z;

        if (Math.sqrt(ux * ux + uz * uz) > kalinlik + e.getWidth() / 2) continue;
        if (Math.abs(uy) > kalinlik + e.getHeight() / 2) continue;

        sonuc.push({ e: e, t: t });
    }

    sonuc.sort(function (x, y) { return x.t - y.t; });

    return sonuc.map(function (k) { return k.e; });
}

// Verilen noktada içinden geçilemeyen bir blok var mı
function doluMu(w, x, y, z)
{
    var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    var blok = w.getBlock(bx, by, bz);

    return !blok.isAir() && blok.hasCollision(w, bx, by, bz);
}

// a'dan b'ye giden yolda bir blok varsa ondan önceki son boş nokta, yol açıksa null
function engel(w, a, b)
{
    var n = Math.max(1, Math.ceil(uzaklik(a, b) / 0.25)), once = a;

    for (var i = 1; i <= n; i++)
    {
        var m = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, i / n);

        if (doluMu(w, m.x, m.y, m.z)) return once;

        once = m;
    }

    return null;
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}

// Tek nokta: tur bir dizi ise renkli toz, dizgi ise o adlı parçacık
function nokta(w, tur, m)
{
    if (typeof tur === "string") fx(w, tur, m, 1, 0, 0);
    else toz(w, m, tur);
}

// a ile b arasına adım aralığıyla nokta dizer
function cizgi(w, tur, a, b, adim)
{
    var n = Math.min(120, Math.max(1, Math.ceil(uzaklik(a, b) / adim)));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;

        nokta(w, tur, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t });
    }
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
