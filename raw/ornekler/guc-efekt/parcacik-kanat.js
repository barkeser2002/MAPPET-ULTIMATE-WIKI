// parcacik-kanat.js - Parçacık kanat
// Sırtta çırpınan kanatlar; biçimi harflerle çizilen bir desenden okunur
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/parcacik-kanat.md (oyunda denenmedi)

var AYAR = { aralik: 0.2, tur: 3, omuz: 1.75, sirt: 0.35 };

var DESEN = [
    "...aab..",
    "..aaabb.",
    ".aaabbbb",
    "aaabbbcc",
    "aabbbcc.",
    ".abbcc..",
    "..bcc...",
    "..cc....",
    "..c....."
];

var RENKLER = { a: [1, 1, 1], b: [0.55, 0.85, 1], c: [0.15, 0.4, 1] };

var ACIK = {}, SIRA = 0;

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var no = acKapa(p, "Kanat");

    if (no) dongu(c, String(p.getName()), no, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;
    if (p.getHp() > 0 && p.getGameMode() !== 3) kanat(p, tick);

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, tick + AYAR.tur); });
}

function kanat(p, tick)
{
    var w = p.getWorld(), pos = p.getPosition();
    var yaw = p.getYaw() * Math.PI / 180;
    var onX = -Math.sin(yaw), onZ = Math.cos(yaw);          // önü
    var sagX = -Math.cos(yaw), sagZ = -Math.sin(yaw);       // sağı

    // kanat açıklığı 24 ile 60 derece arası gidip gelir; koşarken daha hızlı çırpar
    var aci = (42 + 18 * Math.sin(tick * (p.isSprinting() ? 0.35 : 0.15))) * Math.PI / 180;
    var yana = Math.sin(aci), geri = Math.cos(aci);
    var tepe = pos.y + AYAR.omuz - (p.isSneaking() ? 0.25 : 0);

    for (var satir = 0; satir < DESEN.length; satir++)
    {
        for (var sutun = 0; sutun < DESEN[satir].length; sutun++)
        {
            var renk = RENKLER[DESEN[satir].charAt(sutun)];

            if (!renk) continue;

            var u = 0.15 + sutun * AYAR.aralik;             // sırttan uzaklık
            var y = tepe + 0.5 - satir * AYAR.aralik;
            var g = -AYAR.sirt - u * geri * 0.6;            // arkaya kayma

            for (var yon = -1; yon <= 1; yon += 2)          // sol ve sağ kanat
            {
                toz(w, {
                    x: pos.x + onX * g + sagX * u * yana * yon,
                    y: y,
                    z: pos.z + onZ * g + sagZ * u * yana * yon
                }, renk);
            }
        }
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

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}
