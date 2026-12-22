// zamani-geri-sar.js - Zamanı geri sarma
// Son beş saniyeyi kaydeder; kullanınca aynı yoldan geriye gidip canını geri alırsın
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/zamani-geri-sar.md (oyunda denenmedi)

var AYAR = { sure: 5, aralik: 2, hizli: 2, bekleme: 20 };
var ALTIN = [1, 0.8, 0.2];

var ACIK = {}, SIRA = 0;
var GECMIS = {};        // oyuncu adı -> kayıt dizisi, en yeni sonda
var SARIYOR = {};       // oyuncu adı -> true

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName());

    if (SARIYOR[ad]) return;

    if (!ACIK[ad] || p.isSneaking())
    {
        var no = acKapa(p, "Zaman kaydı");

        GECMIS[ad] = [];

        if (no) kaydet(c, ad, no);

        return;
    }

    if (GECMIS[ad].length < 10)
    {
        p.sendActionBar("§7Henüz yeterli kayıt yok");
        return;
    }

    if (!hazirMi(p, "gerisar_bekleme", AYAR.bekleme)) return;

    SARIYOR[ad] = true;
    ses(p.getWorld(), "block.portal.trigger", p.getPosition(), 0.5, 2);
    sar(c, ad, GECMIS[ad], enCokCan(GECMIS[ad]));
}

function enCokCan(liste)
{
    var can = 0;

    for (var i = 0; i < liste.length; i++) can = Math.max(can, liste[i].can);

    return can;
}

function kaydet(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p)
    {
        if (!ACIK[ad]) delete GECMIS[ad];       // kapandı ya da çıktı: belleği boşalt
        return;
    }

    if (!SARIYOR[ad]) ekle(GECMIS[ad], p);

    c.scheduleScript(AYAR.aralik - 1, function (ctx) { kaydet(ctx, ad, no); });
}

function ekle(liste, p)
{
    var pos = p.getPosition(), son = liste[liste.length - 1];
    var k = { x: pos.x, y: pos.y, z: pos.z, yaw: p.getYaw(), pitch: p.getPitch(), can: p.getHp(), boyut: p.getDimension() };

    // ışınlanma, ölüm ya da boyut değişimi: eski yol artık geçersiz
    if (son && (son.boyut !== k.boyut || uzaklik(son, k) > 12)) liste.length = 0;

    liste.push(k);

    if (liste.length > AYAR.sure * 20 / AYAR.aralik) liste.shift();
}

function sar(c, ad, liste, can)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || liste.length === 0 || p.getHp() <= 0)
    {
        delete SARIYOR[ad];

        if (p && p.getHp() > 0) bitir(p, can);

        return;
    }

    var k = null;

    for (var i = 0; i < Math.max(1, AYAR.hizli) && liste.length > 0; i++) k = liste.pop();

    var w = p.getWorld(), eski = govde(p);

    p.setPosition(k.x, k.y, k.z);
    p.setRotations(k.pitch, k.yaw, k.yaw);
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);

    cizgi(w, ALTIN, eski, { x: k.x, y: k.y + 0.9, z: k.z }, 0.3);

    if (liste.length % 6 === 0) ses(w, "block.note.hat", k, 0.8, 0.5 + liste.length / 60);

    c.scheduleScript(0, function (ctx) { sar(ctx, ad, liste, can); });
}

function bitir(p, can)
{
    p.setHp(Math.min(p.getMaxHp(), Math.max(p.getHp(), can)));
    p.setBurning(0);
    p.sendActionBar("§6Zaman geri sarıldı");

    halka(p.getWorld(), ALTIN, govde(p), 1.2, 30, 0);
    ses(p.getWorld(), "entity.endermen.teleport", p.getPosition(), 1, 0.6);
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
