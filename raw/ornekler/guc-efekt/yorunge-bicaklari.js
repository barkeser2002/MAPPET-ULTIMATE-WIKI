// yorunge-bicaklari.js - Yörünge bıçakları
// Çevrende dönen beş bıçak yaklaşanı keser; tıkladıkça biri fırlar
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/yorunge-bicaklari.md (oyunda denenmedi)

var AYAR = { adet: 5, yaricap: 2.2, donus: 0.16, temas: 3, firlatma: 7, hiz: 1.6, sure: 20, bekleme: 12 };
var RENK = [0.3, 1, 0.9];

var SETLER = {};        // oyuncu adı -> { kalan, bagisik, sonAtis }

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), set = SETLER[ad];

    if (set)
    {
        firlat(c, p, ad, set);
        return;
    }

    if (!hazirMi(p, "bicak_bekleme", AYAR.bekleme)) return;

    SETLER[ad] = { kalan: AYAR.adet, bagisik: {}, sonAtis: Date.now() };
    ses(p.getWorld(), "item.armor.equip_diamond", p.getPosition(), 1, 1.3);
    don(c, ad, SETLER[ad], 0);
}

function don(c, ad, set, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0 || set.kalan <= 0 || tick >= AYAR.sure * 20)
    {
        delete SETLER[ad];

        if (p) p.sendActionBar("§7Bıçaklar söndü");

        return;
    }

    var w = p.getWorld(), m = p.getPosition();

    for (var i = 0; i < set.kalan; i++)
    {
        // kalan bıçaklar çembere yeniden eşit dağılır
        var a = tick * AYAR.donus + i / set.kalan * Math.PI * 2;

        bicakCiz(w, m, a, m.y + 1 + Math.sin(tick * 0.1 + i) * 0.25);
    }

    if (tick % 2 === 0) kes(w, p, m, set, tick);

    c.scheduleScript(0, function (ctx) { don(ctx, ad, set, tick + 1); });
}

// Yörüngeye teğet duran kısa bir çizgi
function bicakCiz(w, m, a, y)
{
    for (var k = -1; k <= 1; k++)
    {
        var b = a + k * 0.14, r = AYAR.yaricap - Math.abs(k) * 0.1;

        toz(w, { x: m.x + Math.cos(b) * r, y: y, z: m.z + Math.sin(b) * r }, RENK);
    }
}

function kes(w, p, m, set, tick)
{
    var liste = canlilar(w, m, AYAR.yaricap + 0.8, p);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], pos = e.getPosition(), kimlik = String(e.getUniqueId());
        var dx = pos.x - m.x, dz = pos.z - m.z;

        if (Math.sqrt(dx * dx + dz * dz) < AYAR.yaricap - 1.2) continue;       // içeride, bıçak değmez
        if (tick < (set.bagisik[kimlik] || 0)) continue;                       // az önce kesildi
        if (!bicakVar(Math.atan2(dz, dx), set.kalan, tick)) continue;

        set.bagisik[kimlik] = tick + 10;
        e.damageAs(p, AYAR.temas);
        savur(e, m, 0.35, 0.15);
        fx(w, "crit", govde(e), 8, 0.2, 0.2);
        ses(w, "entity.player.attack.sweep", pos, 0.6, 1.5);
    }
}

// Verilen açının 0.5 radyan yakınında bıçak var mı
function bicakVar(aci, adet, tick)
{
    var dilim = Math.PI * 2 / adet;
    var fark = (aci - tick * AYAR.donus) % dilim;

    if (fark < 0) fark += dilim;

    return Math.min(fark, dilim - fark) < 0.5;
}

function firlat(c, p, ad, set)
{
    var simdi = Date.now();

    if (simdi - set.sonAtis < 250) return;

    set.sonAtis = simdi;
    set.kalan--;

    var yon = p.getLook();

    p.swingArm();
    ses(p.getWorld(), "entity.arrow.shoot", goz(p), 1, 1.4);
    p.sendActionBar("§bKalan bıçak: §f" + set.kalan);

    uc(c, ad, ileri(goz(p), yon, 1), { x: yon.x, y: yon.y, z: yon.z }, 0);
}

function uc(c, ad, m, yon, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick > 30) return;

    var w = c.getWorld(), son = ileri(m, yon, AYAR.hiz), duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.5, p)[0];

    cizgi(w, RENK, m, son, 0.25);

    if (vurulan)
    {
        vurulan.damageAs(p, AYAR.firlatma);
        fx(w, "magicCrit", govde(vurulan), 20, 0.3, 0.3);
    }

    if (vurulan || duvar)
    {
        ses(w, "block.glass.break", son, 0.8, 1.6);
        return;
    }

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, son, yon, tick + 1); });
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

// Basılı tutulan sağ tık 4 tick'te bir yinelenir; yinelemelerde false verir
var TIK = {};

function tekTik(p)
{
    var ad = String(p.getName()), onceki = TIK[ad] || 0;

    TIK[ad] = Date.now();

    return TIK[ad] - onceki > 400;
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
