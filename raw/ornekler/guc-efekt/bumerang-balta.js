// bumerang-balta.js - Bumerang balta
// İleri gidip oyuncuya geri dönen, gidişte ve dönüşte ayrı vuran balta
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/bumerang-balta.md (oyunda denenmedi)

var AYAR = { hiz: 1.1, menzil: 16, hasar: 6, kanama: 3 };
var CELIK = [0.75, 0.8, 0.85], KIZIL = [0.9, 0.15, 0.1];

var HAVADA = {};        // oyuncu adı -> true: balta henüz dönmedi

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName());

    if (HAVADA[ad])
    {
        p.sendActionBar("§7Balta henüz dönmedi");
        return;
    }

    HAVADA[ad] = true;
    p.swingArm();
    ses(p.getWorld(), "entity.player.attack.sweep", goz(p), 1, 0.7);

    var yon = p.getLook();

    uc(c, ad, {
        m: ileri(goz(p), yon, 1),
        yon: { x: yon.x, y: yon.y, z: yon.z },
        donuyor: false, tick: 0, vurulan: {}
    });
}

function uc(c, ad, b)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || b.tick > 120)         // sahibi çıktı ya da balta bir yere takıldı
    {
        delete HAVADA[ad];
        return;
    }

    var w = c.getWorld(), son;

    if (b.donuyor)
    {
        var el = govde(p), uz = uzaklik(el, b.m);

        if (uz < 1.5)
        {
            delete HAVADA[ad];
            p.sendActionBar("§aBalta elinde");
            ses(w, "entity.item.pickup", el, 0.8, 0.8);
            return;
        }

        son = ileri(b.m, { x: (el.x - b.m.x) / uz, y: (el.y - b.m.y) / uz, z: (el.z - b.m.z) / uz }, AYAR.hiz * 1.2);
    }
    else
    {
        son = ileri(b.m, b.yon, AYAR.hiz);

        if (b.tick >= AYAR.menzil || engel(w, b.m, son)) geriCevir(w, b);
        if (b.donuyor) son = b.m;
    }

    vur(w, p, b, son);
    ciz(w, son, b);

    b.m = son;
    b.tick++;

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, b); });
}

function geriCevir(w, b)
{
    b.donuyor = true;
    b.vurulan = {};             // dönüşte herkese yeniden vurabilir
    fx(w, "crit", b.m, 12, 0.2, 0.2);
    ses(w, "block.anvil.land", b.m, 0.5, 1.8);
}

function vur(w, p, b, son)
{
    var liste = yoldakiler(w, b.m, son, 0.8, p);

    for (var i = 0; i < liste.length; i++)
    {
        var kimlik = String(liste[i].getUniqueId());

        if (b.vurulan[kimlik]) continue;

        b.vurulan[kimlik] = true;
        liste[i].damageAs(p, AYAR.hasar);
        fx(w, "damageIndicator", govde(liste[i]), 6, 0.3, 0.1);

        if (b.donuyor) liste[i].applyPotion(mappet.getPotion("weakness"), AYAR.kanama * 20, 0, true);
    }
}

// Dönen iki uçlu bıçak: karşılıklı iki kol, açı tick'le artar
function ciz(w, m, b)
{
    var renk = b.donuyor ? KIZIL : CELIK;

    for (var kol = 0; kol < 2; kol++)
    {
        var a = b.tick * 0.9 + kol * Math.PI;

        for (var r = 0.2; r <= 0.8; r += 0.2)
        {
            toz(w, { x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r }, renk);
        }
    }

    if (b.tick % 4 === 0) ses(w, "entity.player.attack.sweep", m, 0.3, 1.6);
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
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

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
