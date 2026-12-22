// havai-fisek.js - Parçacık havai fişeği
// Yükselip küre, halka ya da çift halka biçiminde açılan renkli havai fişek
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/havai-fisek.md (oyunda denenmedi)

var AYAR = { yukseklik: 14, yaricap: 5, nokta: 70 };

var RENKLER = [[1, 0.15, 0.1], [0.2, 0.6, 1], [1, 0.8, 0.1], [0.3, 1, 0.3], [0.9, 0.3, 1], [1, 1, 1]];
var BICIMLER = [kure, tekHalka, ciftHalka];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var adet = Math.max(1, Math.min(10, Math.floor(Number(c.getValue("adet")) || 1)));

    for (var i = 0; i < adet; i++) firlat(c, p.getPosition(), i * 8);
}

function firlat(c, pos, gecikme)
{
    var bas = { x: pos.x + (Math.random() - 0.5) * 4, y: pos.y + 1, z: pos.z + (Math.random() - 0.5) * 4 };

    c.scheduleScript(1 + gecikme, function (ctx)
    {
        ses(ctx.getWorld(), "entity.firework.launch", bas, 2, 1);
        yuksel(ctx, bas, 0);
    });
}

function yuksel(c, bas, tick)
{
    var m = { x: bas.x, y: bas.y + tick, z: bas.z };

    if (tick < AYAR.yukseklik)
    {
        fx(c.getWorld(), "fireworksSpark", m, 3, 0.05, 0.02);
        c.scheduleScript(0, function (ctx) { yuksel(ctx, bas, tick + 1); });
        return;
    }

    ses(c.getWorld(), "entity.firework.blast", m, 4, 0.9 + Math.random() * 0.3);
    acil(c, m, rastgele(BICIMLER)(AYAR.nokta), rastgele(RENKLER), rastgele(RENKLER), 0);
}

// Birim noktaları her karede biraz daha uzağa çizer; sonlara doğru aşağı sarkar
function acil(c, m, noktalar, renk1, renk2, kare)
{
    if (kare > 6) return;

    var r = AYAR.yaricap * (1 - Math.pow(1 - (kare + 1) / 7, 2));
    var sarkma = kare * kare * 0.04;

    for (var i = 0; i < noktalar.length; i++)
    {
        var n = noktalar[i];

        toz(c.getWorld(), { x: m.x + n[0] * r, y: m.y + n[1] * r - sarkma, z: m.z + n[2] * r }, i % 2 ? renk1 : renk2);
    }

    c.scheduleScript(1, function (ctx) { acil(ctx, m, noktalar, renk1, renk2, kare + 1); });
}

function kure(adet)
{
    var liste = [];

    for (var i = 0; i < adet; i++)
    {
        var y = 1 - 2 * (i + 0.5) / adet, a = i * 2.39996;      // altın açı: eşit dağılım
        var s = Math.sqrt(1 - y * y);

        liste.push([Math.cos(a) * s, y, Math.sin(a) * s]);
    }

    return liste;
}

function tekHalka(adet)
{
    var liste = [];

    for (var i = 0; i < adet; i++)
    {
        var a = i / adet * Math.PI * 2;

        liste.push([Math.cos(a), 0, Math.sin(a)]);
    }

    return liste;
}

function ciftHalka(adet)
{
    var yatay = tekHalka(Math.floor(adet / 2));

    return yatay.concat(yatay.map(function (n) { return [n[0], n[2], 0]; }));
}

function rastgele(dizi)
{
    return dizi[Math.floor(Math.random() * dizi.length)];
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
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

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
