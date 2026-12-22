// sifa-cemberi.js - Şifa çemberi
// Yere kurulan çember içindeki oyuncuları iyileştirir, ölümsüz canavarlara hasar verir
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/sifa-cemberi.md (oyunda denenmedi)

var AYAR = { yaricap: 5, sure: 8, can: 1, kutsal: 3, bekleme: 25 };
var YESIL = [0.3, 1, 0.45], ALTIN = [1, 0.85, 0.3];

var OLUMSUZ = ["minecraft:zombie", "minecraft:husk", "minecraft:zombie_villager", "minecraft:zombie_pigman",
    "minecraft:skeleton", "minecraft:stray", "minecraft:wither_skeleton"];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "sifa_bekleme", AYAR.bekleme)) return;

    var pos = p.getPosition();
    var m = { x: pos.x, y: zeminBul(p.getWorld(), pos.x, pos.y, pos.z), z: pos.z };

    ses(p.getWorld(), "block.enchantment_table.use", m, 1, 1.2);
    dongu(c, String(p.getName()), m, 0);
}

function dongu(c, ad, m, tick)
{
    var w = c.getWorld();

    if (tick >= AYAR.sure * 20)
    {
        ses(w, "block.fire.extinguish", m, 0.4, 1.6);
        return;
    }

    ciz(w, m, tick);

    if (tick % 20 === 0) uygula(c, w, m, ad);

    c.scheduleScript(3, function (ctx) { dongu(ctx, ad, m, tick + 4); });
}

function ciz(w, m, tick)
{
    var yer = { x: m.x, y: m.y + 0.15, z: m.z };

    halka(w, YESIL, yer, AYAR.yaricap, 40, tick * 0.02);
    halka(w, ALTIN, yer, AYAR.yaricap * 0.55, 5, -tick * 0.04);

    // rastgele yerlerden yükselen ışıklar
    for (var i = 0; i < 3; i++)
    {
        var a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * AYAR.yaricap;

        fx(w, "happyVillager", { x: m.x + Math.cos(a) * r, y: m.y + 0.3 + Math.random(), z: m.z + Math.sin(a) * r }, 1, 0, 0);
    }
}

function uygula(c, w, m, ad)
{
    var sahip = c.getServer().getPlayer(ad);
    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e.isLivingBase() || e.getHp() <= 0) continue;

        if (e.isPlayer())
        {
            if (e.getHp() >= e.getMaxHp()) continue;

            e.setHp(Math.min(e.getMaxHp(), e.getHp() + AYAR.can));
            fx(w, "heart", { x: e.getPosition().x, y: e.getPosition().y + 2.1, z: e.getPosition().z }, 1, 0.2, 0);
        }
        else if (sahip && OLUMSUZ.indexOf(String(e.getEntityId())) !== -1)
        {
            e.damageAs(sahip, AYAR.kutsal);
            fx(w, "flame", govde(e), 6, 0.3, 0.03);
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
