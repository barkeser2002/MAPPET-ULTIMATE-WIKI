// meteor-yagmuru.js - Meteor yağmuru
// Baktığın alana, düşeceği yeri önceden işaretleyen meteorlar yağdırır
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/meteor-yagmuru.md (oyunda denenmedi)

var AYAR = {
    menzil: 45, alan: 9, adet: 14, aralik: 6, uyari: 24,
    yaricap: 3.2, hasar: 9, yukseklik: 22, araziBoz: false, bekleme: 40
};
var KIRMIZI = [1, 0.1, 0.05];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var iz = p.rayTraceBlock(AYAR.menzil);

    if (!iz || !iz.isBlock())
    {
        p.sendActionBar("§cBir bloğa bakmalısın (en çok " + AYAR.menzil + " blok)");
        return;
    }

    if (!hazirMi(p, "meteor_bekleme", AYAR.bekleme)) return;

    var b = iz.getBlock(), merkez = { x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 };

    ses(p.getWorld(), "entity.enderdragon.growl", merkez, 3, 0.5);

    for (var i = 0; i < AYAR.adet; i++) planla(c, String(p.getName()), merkez, i);
}

function planla(c, ad, merkez, i)
{
    c.scheduleScript(1 + i * AYAR.aralik, function (ctx)
    {
        // ilk meteor tam merkeze, diğerleri alanın içine rastgele
        var a = Math.random() * Math.PI * 2, r = i === 0 ? 0 : Math.sqrt(Math.random()) * AYAR.alan;
        var x = merkez.x + Math.cos(a) * r, z = merkez.z + Math.sin(a) * r;

        dus(ctx, ad, { x: x, y: zeminBul(ctx.getWorld(), x, merkez.y, z), z: z }, a, 0);
    });
}

function dus(c, ad, yer, aci, tick)
{
    var w = c.getWorld(), oran = tick / AYAR.uyari;

    if (tick >= AYAR.uyari)
    {
        carp(c, ad, w, yer);
        return;
    }

    // daralan uyarı halkası
    if (tick % 3 === 0) halka(w, KIRMIZI, { x: yer.x, y: yer.y + 0.15, z: yer.z }, AYAR.yaricap * (1 - oran * 0.7), 20, tick * 0.1);

    // meteor uyarının son yarısında görünür ve eğik iner
    if (oran >= 0.5) kayacCiz(w, yer, aci, (1 - oran) * 2);

    if (tick === Math.floor(AYAR.uyari / 2)) ses(w, "entity.ghast.shoot", yer, 2, 0.6);

    c.scheduleScript(0, function (ctx) { dus(ctx, ad, yer, aci, tick + 1); });
}

// kalan: 1 tepede, 0 yerde
function kayacCiz(w, yer, aci, kalan)
{
    var m = {
        x: yer.x + Math.cos(aci) * kalan * 6,
        y: yer.y + kalan * AYAR.yukseklik,
        z: yer.z + Math.sin(aci) * kalan * 6
    };

    fx(w, "lava", m, 3, 0.2, 0);
    fx(w, "flame", m, 18, 0.35, 0.03);
    fx(w, "largesmoke", { x: m.x, y: m.y + 1.2, z: m.z }, 6, 0.3, 0.02);
}

function carp(c, ad, w, yer)
{
    var p = c.getServer().getPlayer(ad);

    fx(w, "hugeexplosion", yer, 1, 0, 0);
    fx(w, "lava", yer, 20, 0.8, 0);
    ses(w, "entity.generic.explode", yer, 3, 0.7 + Math.random() * 0.3);

    if (AYAR.araziBoz) w.explode(yer.x, yer.y, yer.z, 2.5, false, true);
    if (!p) return;

    var liste = canlilar(w, yer, AYAR.yaricap, p);

    for (var i = 0; i < liste.length; i++)
    {
        var yakinlik = 1 - Math.min(1, uzaklik(liste[i].getPosition(), yer) / AYAR.yaricap) * 0.5;

        liste[i].damageAs(p, AYAR.hasar * yakinlik);
        liste[i].setBurning(3);
        savur(liste[i], yer, 0.7, 0.5);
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

// Varlığı m noktasından uzağa iter
function savur(e, m, guc, yukari)
{
    var pos = e.getPosition();
    var dx = pos.x - m.x, dz = pos.z - m.z;
    var uz = Math.sqrt(dx * dx + dz * dz) || 1;

    e.addMotion(dx / uz * guc, yukari, dz / uz * guc);
}

// Verilen noktada içinden geçilemeyen bir blok var mı
function doluMu(w, x, y, z)
{
    var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    var blok = w.getBlock(bx, by, bz);

    return !blok.isAir() && blok.hasCollision(w, bx, by, bz);
}

// Noktanın yakınındaki zeminin üst yüzeyi; bulamazsa verilen y
function zeminBul(w, x, y, z)
{
    for (var i = 2; i > -12; i--)
    {
        if (doluMu(w, x, y + i - 1, z) && !doluMu(w, x, y + i, z)) return Math.floor(y + i);
    }

    return y;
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
