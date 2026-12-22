// hiz-birikimi.js - Hız birikimi
// Koştukça hızlanır, iz bırakır, tam hızda çarptığını savurur
// Bağlama: sağ tık ve player_login -> main, giris
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/hiz-birikimi.md (oyunda denenmedi)

var AYAR = { enCok: 2.8, dolma: 0.03, bosalma: 0.12, carpma: 0.8, hasar: 7, tur: 4 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Hız birikimi");

    if (!no)
    {
        normale(p);
        return;
    }

    p.getStates().setNumber("hizbirikimi_acik", 1);
    dongu(c, String(p.getName()), no, { k: 0, once: p.getPosition() });
}

// player_login: güç açıkken çıkıldıysa yürüme hızı yüksek kalmış olabilir
function giris(c)
{
    var p = oyuncu(c);

    if (p && p.getStates().getNumber("hizbirikimi_acik") === 1) normale(p);
}

function normale(p)
{
    p.resetWalkSpeed();
    p.getStates().reset("hizbirikimi_acik");
}

function dongu(c, ad, no, d)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var pos = p.getPosition();
    var dx = pos.x - d.once.x, dz = pos.z - d.once.z;
    var yol = Math.sqrt(dx * dx + dz * dz);             // son turdan beri gidilen yatay yol

    if (p.isSprinting() && yol > 0.4) d.k = Math.min(1, d.k + AYAR.dolma);
    else d.k = Math.max(0, d.k - AYAR.bosalma);

    p.setWalkSpeed(0.1 * (1 + (AYAR.enCok - 1) * d.k));

    if (d.k > 0.15) izBirak(p.getWorld(), d.once, pos, d.k);
    if (d.k >= AYAR.carpma && yol > 0.4) carp(p, d, dx / yol, dz / yol);
    if (d.k > 0) p.sendActionBar("§7Hız " + cubuk(d.k, 20, d.k >= AYAR.carpma ? "§c" : "§b"));

    d.once = pos;

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, d); });
}

function izBirak(w, a, b, k)
{
    var renk = [k, 0.4 * (1 - k) + 0.1, 1 - k];         // maviden kırmızıya

    cizgi(w, renk, { x: a.x, y: a.y + 0.3, z: a.z }, { x: b.x, y: b.y + 0.3, z: b.z }, 0.35);
    cizgi(w, renk, { x: a.x, y: a.y + 1.1, z: a.z }, { x: b.x, y: b.y + 1.1, z: b.z }, 0.35);
}

function carp(p, d, yx, yz)
{
    var w = p.getWorld(), pos = p.getPosition();
    var on = { x: pos.x + yx, y: pos.y + 1, z: pos.z + yz };
    var liste = canlilar(w, on, 1.4, p);

    if (liste.length === 0) return;

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].damageAs(p, AYAR.hasar);
        liste[i].addMotion(yx * 1.3, 0.5, yz * 1.3);
    }

    d.k *= 0.5;
    fx(w, "explode", on, 15, 0.4, 0.1);
    ses(w, "entity.irongolem.attack", on, 1, 0.8);
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Basılı tutulan sağ tık 4 tick'te bir yinelenir; yinelemelerde false verir
var TIK = {};

function tekTik(p)
{
    var ad = String(p.getName()), onceki = TIK[ad] || 0;

    TIK[ad] = Date.now();

    return TIK[ad] - onceki > 400;
}

// Aç/kapa: açıyorsa yeni döngünün numarasını, kapatıyorsa 0 verir
function acKapa(p, etiket)
{
    var ad = String(p.getName());

    if (ACIK[ad])
    {
        delete ACIK[ad];
        p.send("§7" + etiket + ": §cKAPALI");

        return 0;
    }

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    p.send("§7" + etiket + ": §aAÇIK");

    return SIRA;
}

// Döngünün her turunda: güç hâlâ açıksa oyuncuyu, değilse null verir
function acikOyuncu(c, ad, no)
{
    if (ACIK[ad] !== no) return null;       // kapatıldı ya da yeni döngü başladı

    var p = c.getServer().getPlayer(ad);

    if (!p) delete ACIK[ad];                // oyundan çıktı

    return p;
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
