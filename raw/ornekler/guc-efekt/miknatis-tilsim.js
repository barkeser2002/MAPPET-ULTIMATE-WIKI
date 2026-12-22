// miknatis-tilsim.js - Mıknatıs tılsımı
// Açıkken yerdeki eşyaları oyuncuya çeker, eğilince duraklar
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/miknatis-tilsim.md (oyunda denenmedi)

var AYAR = { yaricap: 7, hiz: 0.45, aralik: 4, enCok: 24 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Mıknatıs");

    if (no) dongu(c, String(p.getName()), no);
}

function dongu(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (!p.isSneaking()) cek(p.getWorld(), p);

    c.scheduleScript(AYAR.aralik - 1, function (ctx) { dongu(ctx, ad, no); });
}

function cek(w, p)
{
    var m = govde(p), sayi = 0;
    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size() && sayi < AYAR.enCok; i++)
    {
        var e = liste.get(i);

        if (!e.isItem() || !e.canPickup()) continue;        // yeni atılmış eşyayı bekle

        var pos = e.getPosition(), uz = uzaklik(pos, m);

        if (uz < 1) continue;                               // zaten toplanacak

        var k = AYAR.hiz / uz;

        hizVer(e, (m.x - pos.x) * k, (m.y - pos.y) * k + 0.08, (m.z - pos.z) * k);
        fx(w, "enchantmenttable", pos, 2, 0.1, 0.2);
        sayi++;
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

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Hızı verilen değere getirir. Oyuncuda setMotion istemciye gider;
// diğer varlıklarda aynı işi addMotion görür, o yüzden aradaki fark eklenir
function hizVer(e, x, y, z)
{
    if (e.isPlayer())
    {
        e.setMotion(x, y, z);
        return;
    }

    var m = e.getMotion();

    e.addMotion(x - m.x, y - m.y, z - m.z);
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}
