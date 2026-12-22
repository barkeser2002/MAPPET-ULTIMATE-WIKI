// duvar-tirmanisi.js - Duvara tırmanma
// Duvara bakınca tırmanır, eğilince duvarda asılı kalır, tepede kendini yukarı çeker
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/duvar-tirmanisi.md (oyunda denenmedi)

var AYAR = { hiz: 0.24, kayma: 0.15, uzanma: 0.7, yukariAci: 20 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Tırmanma");

    if (no) dongu(c, String(p.getName()), no, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (!p.isFlying() && !p.isInWater()) tirman(p, tick);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, tick + 1); });
}

function tirman(p, tick)
{
    var w = p.getWorld(), pos = p.getPosition();
    var yaw = p.getYaw() * Math.PI / 180;
    var fx1 = -Math.sin(yaw), fz1 = Math.cos(yaw);          // yalnızca yatay yön
    var x = pos.x + fx1 * AYAR.uzanma, z = pos.z + fz1 * AYAR.uzanma;

    var ayakta = doluMu(w, x, pos.y + 0.1, z);
    var gogus = doluMu(w, x, pos.y + 1.2, z);

    if (!ayakta && !gogus) return;                          // önünde duvar yok

    var pitch = p.getPitch();                               // yukarı bakış eksidir

    if (ayakta && !gogus)
    {
        if (p.isOnGround() || pitch > 0) return;

        p.setMotion(fx1 * 0.28, 0.36, fz1 * 0.28);          // tepe: kendini yukarı çek
        p.setFallDistance(0);
        return;
    }

    if (p.isSneaking() && !p.isOnGround()) p.setMotion(fx1 * 0.05, 0, fz1 * 0.05);
    else if (pitch < -AYAR.yukariAci) p.setMotion(fx1 * 0.05, AYAR.hiz, fz1 * 0.05);
    else if (pitch > 30 && !p.isOnGround()) p.setMotion(0, -AYAR.kayma, 0);
    else return;

    p.setFallDistance(0);

    if (tick % 8 === 0 && !p.isSneaking())
    {
        var m = { x: pos.x + fx1 * 0.4, y: pos.y + 0.5, z: pos.z + fz1 * 0.4 };

        fx(w, "cloud", m, 2, 0.1, 0);
        ses(w, "block.ladder.step", m, 0.4, 1);
    }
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

// Verilen noktada içinden geçilemeyen bir blok var mı
function doluMu(w, x, y, z)
{
    var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    var blok = w.getBlock(bx, by, bz);

    return !blok.isAir() && blok.hasCollision(w, bx, by, bz);
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
