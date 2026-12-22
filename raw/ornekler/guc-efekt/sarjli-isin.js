// sarjli-isin.js - Şarjlı ışın
// Eğilme tuşunu basılı tuttukça güç toplar, bırakınca kalın bir ışın atar
// Bağlama: sağ tık (eğilerek) -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/sarjli-isin.md (oyunda denenmedi)

var AYAR = { tamSarj: 60, menzil: 32, enAzHasar: 4, enCokHasar: 18, kalinlik: 1.2, bekleme: 5 };
var IC = [1, 1, 1], DIS = [0.15, 0.6, 1];

var SARJDA = {};        // aynı oyuncu iki kez başlatmasın

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName());

    if (SARJDA[ad]) return;

    if (!p.isSneaking())
    {
        p.sendActionBar("§7Eğilerek kullan ve basılı tut");
        return;
    }

    if (!hazirMi(p, "isin_bekleme", AYAR.bekleme)) return;

    SARJDA[ad] = true;
    sarj(c, ad, 0);
}

function sarj(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0)
    {
        delete SARJDA[ad];
        return;
    }

    var guc = Math.min(1, tick / AYAR.tamSarj);

    if (!p.isSneaking())
    {
        delete SARJDA[ad];

        // çok erken bırakıldıysa sayılmasın, atıldıysa bekleme atıştan başlasın
        p.getStates().setNumber("isin_bekleme", guc < 0.15 ? 0 : Date.now() + AYAR.bekleme * 1000);

        if (guc >= 0.15) ates(c, p, guc);


        return;
    }

    var w = p.getWorld(), el = ileri(goz(p), p.getLook(), 1.2);

    kure(w, el, 0.15 + guc * 0.35, 6 + Math.round(guc * 14));

    // uzaktan küreye doğru akan noktalar
    var a = Math.random() * Math.PI * 2, r = 2 * (1 - (tick % 10) / 10);

    toz(w, { x: el.x + Math.cos(a) * r, y: el.y + Math.sin(a * 3) * r * 0.5, z: el.z + Math.sin(a) * r }, DIS);

    if (tick % 8 === 0) ses(w, "block.note.harp", el, 0.6, 0.5 + guc * 1.5);

    p.sendActionBar("§bŞarj " + cubuk(guc, 20, guc >= 1 ? "§f" : "§b"));

    c.scheduleScript(1, function (ctx) { sarj(ctx, ad, tick + 2); });
}

function ates(c, p, guc)
{
    var w = p.getWorld(), yon = p.getLook(), bas = ileri(goz(p), yon, 1.2);
    var uc = ileri(bas, yon, AYAR.menzil), son = engel(w, goz(p), uc) || uc;
    var hasar = AYAR.enAzHasar + (AYAR.enCokHasar - AYAR.enAzHasar) * guc;
    var kalin = AYAR.kalinlik * guc, liste = yoldakiler(w, bas, son, kalin + 0.3, p);

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].damageAs(p, hasar);
        savur(liste[i], bas, 0.4 + guc, 0.3);
    }

    ses(w, "entity.lightning.thunder", bas, 1, 1.8 - guc);
    fx(w, "largeexplode", son, 2 + Math.round(guc * 4), 0.6, 0);
    p.addMotion(-yon.x * guc * 0.8, 0.1, -yon.z * guc * 0.8);

    isinCiz(c, bas, son, kalin, 0);
}

// Işın 8 tick boyunca incelerek söner
function isinCiz(c, a, b, kalin, tick)
{
    var w = c.getWorld(), r = kalin * (1 - tick / 8), uz = uzaklik(a, b);
    var yan = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)) || 1;
    var nx = -(b.z - a.z) / yan, nz = (b.x - a.x) / yan;

    cizgi(w, IC, a, b, 0.5);

    for (var d = 0; d < uz; d += 0.6)
    {
        var m = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, d / uz), t = d * 1.3 + tick;

        toz(w, { x: m.x + nx * Math.cos(t) * r, y: m.y + Math.sin(t) * r, z: m.z + nz * Math.cos(t) * r }, DIS);
    }

    if (tick < 6) c.scheduleScript(1, function (ctx) { isinCiz(ctx, a, b, kalin, tick + 2); });
}

function kure(w, m, r, adet)
{
    for (var i = 0; i < adet; i++)
    {
        var y = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - y * y);

        toz(w, { x: m.x + Math.cos(a) * s * r, y: m.y + y * r, z: m.z + Math.sin(a) * s * r }, i % 3 ? DIS : IC);
    }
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

// Varlığı m noktasından uzağa iter
function savur(e, m, guc, yukari)
{
    var pos = e.getPosition();
    var dx = pos.x - m.x, dz = pos.z - m.z;
    var uz = Math.sqrt(dx * dx + dz * dz) || 1;

    e.addMotion(dx / uz * guc, yukari, dz / uz * guc);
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

// cubuk(0.6, 10) -> altısı renkli, dördü gri on çizgi
function cubuk(oran, uzunluk, renk)
{
    var dolu = Math.round(Math.max(0, Math.min(1, oran)) * uzunluk);

    return renk + new Array(dolu + 1).join("|") + "§8" + new Array(uzunluk - dolu + 1).join("|");
}
