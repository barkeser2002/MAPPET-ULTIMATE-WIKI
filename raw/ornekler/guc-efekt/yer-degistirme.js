// yer-degistirme.js - Yer değiştirme
// Baktığın canlıyla yerlerinizi anında değiştirir
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/yer-degistirme.md (oyunda denenmedi)

var AYAR = { menzil: 24, bekleme: 8, sersem: 3 };
var MAVI = [0.1, 0.9, 1], TURUNCU = [1, 0.5, 0.05];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var iz = p.rayTrace(AYAR.menzil);
    var hedef = iz && iz.isEntity() ? iz.getEntity() : null;

    if (!hedefMi(hedef, p))
    {
        p.sendActionBar("§cBir canlıya bakmalısın");
        return;
    }

    if (!hazirMi(p, "yerdegis_bekleme", AYAR.bekleme)) return;

    var w = p.getWorld(), a = p.getPosition(), b = hedef.getPosition();

    p.dismount();
    hedef.dismount();

    tasi(p, b);
    tasi(hedef, a);

    if (AYAR.sersem > 0) hedef.applyPotion(mappet.getPotion("nausea"), AYAR.sersem * 20, 0, false);

    izCiz(w, a, b);
    ses(w, "entity.endermen.teleport", a, 1, 0.8);
    ses(w, "entity.endermen.teleport", b, 1, 1.4);
}

function tasi(e, yer)
{
    e.setPosition(yer.x, yer.y, yer.z);
    e.setMotion(0, 0, 0);
    e.setFallDistance(0);
}

// İki yer arasında birbirine dolanan iki sarmal
function izCiz(w, a, b)
{
    var uz = Math.max(1, uzaklik(a, b));
    var yanX = -(b.z - a.z) / uz, yanZ = (b.x - a.x) / uz;
    var n = Math.min(60, Math.ceil(uz * 4));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n, d = Math.sin(t * Math.PI * 4) * 0.6, y = Math.cos(t * Math.PI * 4) * 0.6;
        var m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t + 1, z: a.z + (b.z - a.z) * t };

        toz(w, { x: m.x + yanX * d, y: m.y + y, z: m.z + yanZ * d }, MAVI);
        toz(w, { x: m.x - yanX * d, y: m.y - y, z: m.z - yanZ * d }, TURUNCU);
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
