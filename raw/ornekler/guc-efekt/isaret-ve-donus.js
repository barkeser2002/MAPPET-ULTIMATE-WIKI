// isaret-ve-donus.js - İşaret ve dönüş
// Bir yeri işaretler, sonra kısa bir hazırlıkla oraya geri ışınlar
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/isaret-ve-donus.md (oyunda denenmedi)

var AYAR = { hazirlik: 40, bekleme: 30, kipirdama: 0.4 };
var MOR = [0.6, 0.2, 1];

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    if (p.isSneaking())
    {
        isaretle(c, p);
        return;
    }

    var ham = p.getStates().getString("isaret_yer");

    if (!ham)
    {
        p.sendActionBar("§cÖnce eğilerek sağ tıkla ve bir yer işaretle");
        return;
    }

    var yer = JSON.parse(ham);

    if (yer.boyut !== p.getDimension())
    {
        p.sendActionBar("§cİşaret başka bir boyutta");
        return;
    }

    if (hazirMi(p, "isaret_bekleme", AYAR.bekleme)) hazirlan(c, String(p.getName()), yer, p.getPosition(), p.getHp(), 0);
}

function isaretle(c, p)
{
    var pos = p.getPosition();

    p.getStates().setString("isaret_yer", JSON.stringify({
        x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), yaw: p.getYaw(), pitch: p.getPitch()
    }));

    halka(p.getWorld(), MOR, { x: pos.x, y: pos.y + 0.1, z: pos.z }, 1, 24, 0);
    p.sendActionBar("§dYer işaretlendi");
}

function hazirlan(c, ad, yer, bas, can, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var pos = p.getPosition(), oran = tick / AYAR.hazirlik, simdiki = p.getHp();

    if (uzaklik(pos, bas) > AYAR.kipirdama || simdiki < can)
    {
        p.getStates().reset("isaret_bekleme");      // boşa giden denemede bekletme
        p.sendActionBar("§cDönüş bozuldu");
        return;
    }

    if (tick >= AYAR.hazirlik)
    {
        don(p, yer);
        return;
    }

    halka(p.getWorld(), MOR, { x: pos.x, y: pos.y + oran * 2, z: pos.z }, 1 - oran * 0.5, 10, tick * 0.3);
    p.sendActionBar("§dDönülüyor " + cubuk(oran, 20, "§d"));

    c.scheduleScript(1, function (ctx) { hazirlan(ctx, ad, yer, bas, simdiki, tick + 2); });
}

function don(p, yer)
{
    fx(p.getWorld(), "portal", govde(p), 40, 0.5, 0.5);

    p.setPosition(yer.x, yer.y, yer.z);
    p.setRotations(yer.pitch, yer.yaw, yer.yaw);
    p.setFallDistance(0);

    fx(p.getWorld(), "witchMagic", govde(p), 30, 0.5, 0.1);
    ses(p.getWorld(), "entity.endermen.teleport", yer, 1, 1.2);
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
