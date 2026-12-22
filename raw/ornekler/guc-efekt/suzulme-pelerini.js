// suzulme-pelerini.js - Süzülme pelerini
// Düşerken eğilme tuşu basılıysa yavaşça ileri süzülürsün
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/suzulme-pelerini.md (oyunda denenmedi)

var AYAR = { dusus: 0.12, hiz: 0.5, dalis: 0.6 };
var IZ = [0.75, 0.9, 1];

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Süzülme");

    if (no) dongu(c, String(p.getName()), no, p.getPosition().y);
}

function dongu(c, ad, no, oncekiY)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var pos = p.getPosition();
    var dusuyor = pos.y < oncekiY - 0.05;

    if (dusuyor && p.isSneaking() && !p.isOnGround() && !p.isInWater() && !p.isFlying()) suzul(p.getWorld(), p, pos);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, pos.y); });
}

function suzul(w, p, pos)
{
    var yon = p.getLook();
    var yatay = Math.sqrt(yon.x * yon.x + yon.z * yon.z) || 1;
    var hiz = Math.max(0.1, AYAR.hiz - yon.y * AYAR.dalis);     // aşağı bakınca yon.y eksidir
    var dusus = AYAR.dusus + Math.max(0, -yon.y) * 0.5;

    p.setMotion(yon.x / yatay * hiz, -dusus, yon.z / yatay * hiz);
    p.setFallDistance(0);

    // iki omuzdan ince iz
    var sx = -yon.z / yatay * 0.8, sz = yon.x / yatay * 0.8;

    toz(w, { x: pos.x + sx, y: pos.y + 1.3, z: pos.z + sz }, IZ);
    toz(w, { x: pos.x - sx, y: pos.y + 1.3, z: pos.z - sz }, IZ);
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

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}
