// can-bagi.js - Can bağı
// İki oyuncunun canını bağlar; birinin aldığı hasar ikisine bölünür
// Bağlama: sağ tık ve entity_damaged -> main, hasar
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/can-bagi.md (oyunda denenmedi)

var AYAR = { teklif: 15, menzil: 30, pay: 0.5, enAz: 2 };
var IP = [0.95, 0.1, 0.2];

var ORTAK = {};         // ad -> ortağın adı (iki yönlü yazılır)
var TEKLIF = {};        // teklif eden -> { kime, zaman }

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName());

    if (ORTAK[ad])
    {
        if (p.isSneaking()) kopar(c, ad, "§cBağ koparıldı");
        else p.sendActionBar("§7Bağlı olduğun: §f" + ORTAK[ad] + " §8(koparmak için eğil)");

        return;
    }

    var iz = p.rayTrace(8), hedef = iz && iz.isEntity() ? iz.getEntity() : null;

    if (!hedef || !hedef.isPlayer())
    {
        p.sendActionBar("§cBir oyuncuya yakından bak");
        return;
    }

    var oAd = String(hedef.getName()), gelen = TEKLIF[oAd];

    if (ORTAK[oAd])
    {
        p.sendActionBar("§c" + oAd + " zaten bağlı");
        return;
    }

    if (gelen && gelen.kime === ad && Date.now() - gelen.zaman < AYAR.teklif * 1000)
    {
        bagla(c, p, hedef, ad, oAd);
        return;
    }

    TEKLIF[ad] = { kime: oAd, zaman: Date.now() };
    p.send("§7" + oAd + " adlı oyuncuya can bağı teklif ettin.");
    hedef.send("§c" + ad + " §7seninle canını bağlamak istiyor. Kabul için aynı eşyayla ona tıkla.");
}

function bagla(c, p, hedef, ad, oAd)
{
    delete TEKLIF[ad];
    delete TEKLIF[oAd];

    ORTAK[ad] = oAd;
    ORTAK[oAd] = ad;

    p.sendTitle("§cBağlandınız");
    hedef.sendTitle("§cBağlandınız");
    ses(p.getWorld(), "entity.experience_orb.pickup", p.getPosition(), 1, 0.5);
    ip(c, ad, oAd, 0);
}

function kopar(c, ad, mesaj)
{
    var oAd = ORTAK[ad];

    delete ORTAK[ad];
    delete ORTAK[oAd];

    [ad, oAd].forEach(function (a)
    {
        var o = c.getServer().getPlayer(a);

        if (o) o.send(mesaj);
    });
}

// Bağın sahibi olan tek döngü: ipi çizer, ortaklardan biri çıkınca bağı koparır
function ip(c, ad, oAd, tick)
{
    if (ORTAK[ad] !== oAd) return;

    var a = c.getServer().getPlayer(ad), b = c.getServer().getPlayer(oAd);

    if (!a || !b)
    {
        kopar(c, ad, "§7Ortağın çıktı, bağ koptu");
        return;
    }

    if (yakinMi(a, b)) ipCiz(a.getWorld(), govde(a), govde(b), tick);

    c.scheduleScript(4, function (ctx) { ip(ctx, ad, oAd, tick + 5); });
}

function yakinMi(a, b)
{
    return a.getDimension() === b.getDimension() && uzaklik(a.getPosition(), b.getPosition()) <= AYAR.menzil;
}

// Ortası sarkan ip; üstünde kalp atışı gibi gezen parlak nokta
function ipCiz(w, a, b, tick)
{
    var n = Math.min(40, Math.max(4, Math.ceil(uzaklik(a, b) * 2))), parlak = Math.floor(tick / 5) % n;

    for (var i = 0; i <= n; i++)
    {
        var t = i / n, sarkma = Math.sin(t * Math.PI) * 0.5;
        var m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t - sarkma, z: a.z + (b.z - a.z) * t };

        toz(w, m, i === parlak ? [1, 0.9, 0.9] : IP);
    }
}

// entity_damaged tetikleyicisi
function hasar(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var oAd = ORTAK[String(p.getName())];

    if (!oAd) return;

    var o = c.getServer().getPlayer(oAd), miktar = Number(c.getValue("damage")) || 0;

    if (!o || miktar <= 0 || o.getHp() <= 0 || !yakinMi(p, o)) return;

    var giden = miktar * AYAR.pay, kalan = miktar - giden;

    // biri ölecekse karışma: hasar olduğu gibi işlesin, ortak durduk yere ölmesin
    if (p.getHp() <= kalan || o.getHp() - giden < AYAR.enAz) return;

    c.cancel();
    p.setHp(p.getHp() - kalan);
    o.setHp(o.getHp() - giden);

    fx(o.getWorld(), "damageIndicator", govde(o), 4, 0.3, 0.1);
    ses(o.getWorld(), "entity.player.hurt", o.getPosition(), 0.7, 1.2);
    o.sendActionBar("§c-" + (giden / 2).toFixed(1) + " kalp §7(" + p.getName() + ")");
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

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
