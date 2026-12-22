// cifte-ziplama.js - Çifte zıplama
// Havadayken eğilme tuşuna basınca bir kez daha zıplatır
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/cifte-ziplama.md (oyunda denenmedi)

var AYAR = { hak: 1, yukari: 0.7, ileri: 0.45 };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Çifte zıplama");

    if (no) dongu(c, String(p.getName()), no, { hak: AYAR.hak, egik: false });
}

function dongu(c, ad, no, d)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var egik = p.isSneaking();

    if (p.isOnGround()) d.hak = AYAR.hak;
    else if (egik && !d.egik && d.hak > 0 && !p.isFlying() && !p.isInWater())     // tuşa yeni basıldı
    {
        d.hak--;
        zipla(p.getWorld(), p);
    }

    d.egik = egik;

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, no, d); });
}

function zipla(w, p)
{
    var yon = p.getLook(), m = p.getPosition();

    p.setMotion(yon.x * AYAR.ileri, AYAR.yukari, yon.z * AYAR.ileri);
    p.setFallDistance(0);

    halka(w, "cloud", m, 0.6, 12, 0);
    ses(w, "entity.bat.takeoff", m, 0.5, 1.4);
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

// Yatay halka: m merkezinde, r yarıçapında, adet noktalı
function halka(w, tur, m, r, adet, aci)
{
    for (var i = 0; i < adet; i++)
    {
        var a = aci + i / adet * Math.PI * 2;

        nokta(w, tur, { x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r });
    }
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
