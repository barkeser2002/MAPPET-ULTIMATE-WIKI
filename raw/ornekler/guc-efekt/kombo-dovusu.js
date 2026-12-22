// kombo-dovusu.js - Kombo dövüşü
// Dört vuruşluk kombo: sersemlet, it, havaya kaldır, yere çak
// Bağlama: AttackEntity -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/kombo-dovusu.md (oyunda denenmedi)

var AYAR = { ara: 1500, bitirisHasar: 6 };

var ADIMLAR = [
    { ad: "§fSersemletme", yap: sersemlet },
    { ad: "§eİtme", yap: it },
    { ad: "§6Kaldırma", yap: kaldir },
    { ad: "§c§lÇAKMA", yap: cak }
];

var KOMBO = {};         // vuran adı -> { hedef, adim, zaman }
var ICERIDE = false;

function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), kimlik = String(kurban.getUniqueId()), simdi = Date.now();
    var k = KOMBO[ad];

    if (k && simdi - k.zaman < 200) return;     // hızlı tıklama ve savurmanın yan hedefleri kombo saymaz

    if (!k || k.hedef !== kimlik || simdi - k.zaman > AYAR.ara) k = KOMBO[ad] = { hedef: kimlik, adim: 0, zaman: 0 };

    var adim = ADIMLAR[k.adim];

    vuran.sendActionBar(noktalar(k.adim + 1) + " " + adim.ad);
    adim.yap(c, vuran, kurban);

    k.adim = (k.adim + 1) % ADIMLAR.length;
    k.zaman = simdi;
}

function noktalar(dolu)
{
    return "§a" + new Array(dolu + 1).join("●") + "§8" + new Array(ADIMLAR.length - dolu + 1).join("●");
}

function sersemlet(c, p, e)
{
    e.applyPotion(mappet.getPotion("slowness"), 30, 3, false);
    fx(c.getWorld(), "magicCrit", govde(e), 15, 0.3, 0.3);
    ses(c.getWorld(), "entity.player.attack.strong", govde(e), 1, 1.2);
}

function it(c, p, e)
{
    var yon = p.getLook();

    sonra(c, e, function () { e.addMotion(yon.x * 0.9, 0.2, yon.z * 0.9); });
    fx(c.getWorld(), "sweepAttack", govde(e), 2, 0.3, 0);
    ses(c.getWorld(), "entity.player.attack.knockback", govde(e), 1, 0.9);
}

function kaldir(c, p, e)
{
    sonra(c, e, function () { hizVer(e, 0, 0.75, 0); });
    fx(c.getWorld(), "cloud", e.getPosition(), 15, 0.3, 0.05);
    ses(c.getWorld(), "entity.player.attack.sweep", govde(e), 1, 0.7);
}

function cak(c, p, e)
{
    sonra(c, e, function () { hizVer(e, 0, -1.4, 0); });

    // asıl hedef vuruştan sonra 10 tick korunur; onun payı 11. tick'te gelir
    c.scheduleScript(11, function (ctx)
    {
        ICERIDE = true;
        if (e.getHp() > 0) e.damageAs(p, AYAR.bitirisHasar);
        ICERIDE = false;
    });

    // yere inmesi için 6 tick bekle, sonra dalgayı yay
    c.scheduleScript(6, function (ctx)
    {
        var w = ctx.getWorld(), m = e.getPosition(), liste = canlilar(w, m, 3, p);

        fx(w, "largeexplode", m, 2, 0.4, 0);
        halka(w, "crit", { x: m.x, y: m.y + 0.2, z: m.z }, 2.5, 30, 0);
        ses(w, "entity.generic.explode", m, 0.8, 1.2);

        ICERIDE = true;

        for (var i = 0; i < liste.length; i++)
        {
            if (!liste[i].isSame(e)) liste[i].damageAs(p, AYAR.bitirisHasar);
        }

        ICERIDE = false;
    });
}

// Vuruşun kendi itmesi bu tick'te işler ve bizimkini ezer; o yüzden bir tick sonra uygula
function sonra(c, e, f)
{
    c.scheduleScript(1, function (ctx) { if (e.getHp() > 0) f(); });
}

// ---- Ortak yardımcılar ----

// Varlığın gövde ortası
function govde(e)
{
    var pos = e.getPosition();

    return { x: pos.x, y: pos.y + e.getHeight() / 2, z: pos.z };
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
