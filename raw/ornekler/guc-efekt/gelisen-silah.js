// gelisen-silah.js - Gelişen silah
// Vurdukça deneyim kazanan, seviyesi ve açıklaması eşyanın üstünde duran silah
// Bağlama: AttackEntity -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/gelisen-silah.md (oyunda denenmedi)

var AYAR = { ad: "Aç Kılıç", enCok: 10, taban: 60, katsayi: 1.45, oldurme: 15 };

var OZELLIKLER = [
    { seviye: 2, ad: "§fKeskinlik: seviye başına +0.5 hasar" },
    { seviye: 4, ad: "§6Yakma: 3 saniye" },
    { seviye: 6, ad: "§4Can emme: vuruş başına yarım kalp" },
    { seviye: 8, ad: "§dDalga: çevreye 3 hasar" }
];

var ICERIDE = false;
var SON = {};           // oyuncu adı -> son sayılan vuruş (milisaniye)

function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var silah = vuran.getMainItem();

    if (!silah || silah.isEmpty() || !silah.hasData()) return;

    // hasar vermeyen hızlı tıklamalar ve savurmanın yan hedefleri deneyim kazandırmaz
    var ad = String(vuran.getName()), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < 450) return;

    SON[ad] = simdi;

    var veri = silah.getData();
    var seviye = Math.max(1, veri.getInt("gs_seviye")), xp = veri.getInt("gs_xp");
    var hasar = Number(c.getValue("damage")) || 0;

    xp += Math.max(1, Math.round(hasar));

    if (kurban.getHp() - hasar <= 0) xp += AYAR.oldurme;

    var atladi = false;

    while (seviye < AYAR.enCok && xp >= gereken(seviye))
    {
        xp -= gereken(seviye);
        seviye++;
        atladi = true;
    }

    veri.setInt("gs_seviye", seviye);
    veri.setInt("gs_xp", Math.floor(xp));

    yaz(silah, seviye, xp);
    vuran.setMainItem(silah);

    if (atladi) kutla(c, vuran, seviye);
    else vuran.sendActionBar("§7Sv. §e" + seviye + " " + cubuk(xp / gereken(seviye), 20, "§b"));

    guc(c, vuran, kurban, seviye);
}

function gereken(seviye)
{
    return Math.round(AYAR.taban * Math.pow(AYAR.katsayi, seviye - 1));
}

// Ad ve açıklama satırlarını baştan yazar
function yaz(silah, seviye, xp)
{
    var renk = seviye >= 8 ? "§d" : seviye >= 6 ? "§c" : seviye >= 4 ? "§6" : seviye >= 2 ? "§b" : "§f";

    silah.setDisplayName(renk + "§l" + AYAR.ad + " §7[" + seviye + "]");
    silah.clearAllLores();

    if (seviye < AYAR.enCok) silah.addLore("§7Deneyim: §f" + Math.floor(xp) + "§7/§f" + gereken(seviye));
    else silah.addLore("§eEn yüksek seviye");

    for (var i = 0; i < OZELLIKLER.length; i++)
    {
        var o = OZELLIKLER[i];

        silah.addLore(seviye >= o.seviye ? o.ad : "§8" + o.seviye + ". seviyede açılır");
    }
}

function guc(c, p, e, seviye)
{
    if (seviye >= 4) e.setBurning(3);
    if (seviye >= 6) p.setHp(Math.min(p.getMaxHp(), p.getHp() + 1));
    if (seviye < 2) return;

    // ek hasar: silahın kendi vuruşu birazdan işleyecek, ona en az 1 can bırakılır
    e.setHp(Math.max(Math.min(1, e.getHp()), e.getHp() - seviye * 0.5));

    if (seviye < 8) return;

    // savurmanın yan hedefleri 10 tick korunur, dalga ondan sonra gelir
    c.scheduleScript(11, function (ctx)
    {
        ICERIDE = true;
        dalga(ctx.getWorld(), p, e);
        ICERIDE = false;
    });
}

function dalga(w, p, e)
{
    var m = govde(e), liste = canlilar(w, m, 3, p);

    halka(w, [0.9, 0.3, 1], m, 3, 30, 0);

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(e)) liste[i].damageAs(p, 3);
    }
}

function kutla(c, p, seviye)
{
    var m = govde(p);

    p.sendTitle("§6Seviye " + seviye);

    for (var i = 0; i < OZELLIKLER.length; i++)
    {
        if (OZELLIKLER[i].seviye === seviye) p.sendSubtitle(OZELLIKLER[i].ad);
    }

    fx(c.getWorld(), "totem", m, 40, 0.4, 0.4);
    ses(c.getWorld(), "entity.player.levelup", m, 1, 0.8);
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

// cubuk(0.6, 10) -> altısı renkli, dördü gri on çizgi
function cubuk(oran, uzunluk, renk)
{
    var dolu = Math.round(Math.max(0, Math.min(1, oran)) * uzunluk);

    return renk + new Array(dolu + 1).join("|") + "§8" + new Array(uzunluk - dolu + 1).join("|");
}
