// zincir-simsek.js - Zincir şimşek
// Baktığın canlıya çarpan şimşek, yakındaki beş canlıya sırayla sıçrar
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/zincir-simsek.md (oyunda denenmedi)

var AYAR = { menzil: 20, sicrama: 7, enCok: 6, hasar: 8, azalma: 0.8, bekleme: 7 };
var ACIK_MAVI = [0.55, 0.8, 1], BEYAZ = [0.95, 0.98, 1];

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

    if (!hazirMi(p, "zincir_bekleme", AYAR.bekleme)) return;

    var el = ileri(goz(p), p.getLook(), 0.7);

    el.y -= 0.3;
    p.swingArm();
    sicra(c, String(p.getName()), el, hedef, {}, 1, AYAR.hasar);
}

function sicra(c, ad, nereden, hedef, vurulan, sira, hasar)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || hedef.getHp() <= 0) return;

    var w = c.getWorld(), m = govde(hedef);

    vurulan[String(hedef.getUniqueId())] = true;

    simsek(w, nereden, m);
    fx(w, "fireworksSpark", m, 12, 0.3, 0.15);
    ses(w, "entity.lightning.impact", m, 0.7, 1.4 + sira * 0.08);

    hedef.damageAs(p, hasar * (hedef.isInWater() ? 1.5 : 1));

    if (sira >= AYAR.enCok) return;

    var yeni = enYakin(w, m, vurulan, p);

    if (!yeni) return;

    c.scheduleScript(2, function (ctx) { sicra(ctx, ad, m, yeni, vurulan, sira + 1, hasar * AYAR.azalma); });
}

// Henüz vurulmamış en yakın canlı
function enYakin(w, m, vurulan, p)
{
    var liste = canlilar(w, m, AYAR.sicrama, p), enIyi = null, enAz = AYAR.sicrama + 1;

    for (var i = 0; i < liste.length; i++)
    {
        var uz = uzaklik(govde(liste[i]), m);

        if (vurulan[String(liste[i].getUniqueId())] || uz >= enAz) continue;

        enAz = uz;
        enIyi = liste[i];
    }

    return enIyi;
}

// Kırık çizgi: yol parçalara bölünür, ara noktalar rastgele kaydırılır
function simsek(w, a, b)
{
    var n = Math.max(2, Math.ceil(uzaklik(a, b) / 1.2)), once = a;

    for (var i = 1; i <= n; i++)
    {
        var t = i / n, k = i === n ? 0 : 0.45;
        var ara = {
            x: a.x + (b.x - a.x) * t + (Math.random() * 2 - 1) * k,
            y: a.y + (b.y - a.y) * t + (Math.random() * 2 - 1) * k,
            z: a.z + (b.z - a.z) * t + (Math.random() * 2 - 1) * k
        };

        cizgi(w, i % 2 ? ACIK_MAVI : BEYAZ, once, ara, 0.15);
        once = ara;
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
