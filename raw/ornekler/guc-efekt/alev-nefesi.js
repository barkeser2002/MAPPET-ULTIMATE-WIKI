// alev-nefesi.js - Alev nefesi
// Baktığın yöne iki saniye boyunca koni biçiminde alev püskürtür
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/alev-nefesi.md (oyunda denenmedi)

var AYAR = { menzil: 8, aci: 24, sure: 40, hasar: 3, bekleme: 10 };

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "nefes_bekleme", AYAR.bekleme)) return;

    var buz = Number(c.getValue("buz")) === 1;

    ses(p.getWorld(), "entity.enderdragon.growl", goz(p), 0.6, 1.6);
    p.applyPotion(mappet.getPotion("slowness"), AYAR.sure, 1, false);
    pusk(c, String(p.getName()), buz, 0);
}

function pusk(c, ad, buz, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure || (tick > 5 && p.isSneaking())) return;

    var w = p.getWorld(), yon = p.getLook(), g = goz(p);
    var agiz = ileri({ x: g.x, y: g.y - 0.2, z: g.z }, yon, 0.6);

    for (var i = 0; i < 8; i++) alev(w, agiz, yon, buz);

    if (tick % 10 === 0) yak(w, p, g, yon, buz);
    if (tick % 6 === 0) ses(w, buz ? "entity.snowman.shoot" : "entity.blaze.shoot", agiz, 0.7, 0.7);

    c.scheduleScript(1, function (ctx) { pusk(ctx, ad, buz, tick + 2); });
}

// adet 0 verilince üç yayılım değeri yön, hız ise o yöndeki hız olur
function alev(w, m, yon, buz)
{
    var s = Math.tan(AYAR.aci * Math.PI / 180) * 1.6;
    var x = yon.x + (Math.random() - 0.5) * s;
    var y = yon.y + (Math.random() - 0.5) * s;
    var z = yon.z + (Math.random() - 0.5) * s;
    var tur = mappet.getParticleType(buz ? "cloud" : "flame");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, x, y, z, 0.35 + Math.random() * 0.15);
}

function yak(w, p, g, yon, buz)
{
    var liste = canlilar(w, g, AYAR.menzil, p);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], m = govde(e);

        if (!konide(g, yon, m) || engel(w, g, m)) continue;       // koninin dışında ya da duvarın arkasında

        e.damageAs(p, AYAR.hasar);

        if (buz) e.applyPotion(mappet.getPotion("slowness"), 60, 3, true);
        else e.setBurning(3);
    }
}

function konide(g, yon, m)
{
    var uz = uzaklik(m, g);

    if (uz < 1.2) return true;

    var kos = ((m.x - g.x) * yon.x + (m.y - g.y) * yon.y + (m.z - g.z) * yon.z) / uz;

    return kos > Math.cos(AYAR.aci * Math.PI / 180);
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

// Verilen noktada içinden geçilemeyen bir blok var mı
function doluMu(w, x, y, z)
{
    var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
    var blok = w.getBlock(bx, by, bz);

    return !blok.isAir() && blok.hasCollision(w, bx, by, bz);
}

// a'dan b'ye giden yolda bir blok varsa ondan önceki son boş nokta, yol açıksa null
function engel(w, a, b)
{
    var n = Math.max(1, Math.ceil(uzaklik(a, b) / 0.25)), once = a;

    for (var i = 1; i <= n; i++)
    {
        var m = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, i / n);

        if (doluMu(w, m.x, m.y, m.z)) return once;

        once = m;
    }

    return null;
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
