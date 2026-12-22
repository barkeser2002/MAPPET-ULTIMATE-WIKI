// yere-cakilma.js - Yere çakılma
// Yükselip yere çakılır; ne kadar yüksekten inerse dalga o kadar güçlü olur
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/yere-cakilma.md (oyunda denenmedi)

var AYAR = { sicrama: 1.15, inis: 2.4, enAzHasar: 4, enCokHasar: 14, enCokYaricap: 8, tamGuc: 20, bekleme: 8 };
var TOPRAK = [0.45, 0.32, 0.2];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "cakilma_bekleme", AYAR.bekleme)) return;

    var ad = String(p.getName()), gecikme = 1;

    if (p.isOnGround())
    {
        var yon = p.getLook();

        p.setMotion(yon.x * 0.5, AYAR.sicrama, yon.z * 0.5);
        fx(p.getWorld(), "cloud", p.getPosition(), 20, 0.4, 0.1);
        gecikme = 14;
    }

    c.scheduleScript(gecikme, function (ctx)
    {
        var o = ctx.getServer().getPlayer(ad);

        if (!o) return;

        ses(o.getWorld(), "entity.enderdragon.flap", o.getPosition(), 1, 0.6);
        cakil(ctx, ad, o.getPosition().y, 0);
    });
}

function cakil(c, ad, basY, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick > 80 || p.isFlying()) return;

    var pos = p.getPosition();

    p.setFallDistance(0);

    if (tick > 2 && (p.isOnGround() || p.isInWater()))
    {
        carp(c, p, Math.min(1, Math.max(0, basY - pos.y) / AYAR.tamGuc));
        return;
    }

    p.setMotion(0, -AYAR.inis, 0);
    fx(p.getWorld(), "crit", { x: pos.x, y: pos.y + 2, z: pos.z }, 6, 0.3, 0.1);

    c.scheduleScript(0, function (ctx) { cakil(ctx, ad, basY, tick + 1); });
}

function carp(c, p, guc)
{
    var w = p.getWorld(), m = p.getPosition();
    var r = 3 + (AYAR.enCokYaricap - 3) * guc;
    var hasar = AYAR.enAzHasar + (AYAR.enCokHasar - AYAR.enAzHasar) * guc;
    var liste = canlilar(w, m, r, p);

    for (var i = 0; i < liste.length; i++)
    {
        var yakinlik = 1 - Math.min(1, uzaklik(liste[i].getPosition(), m) / r) * 0.6;

        liste[i].damageAs(p, hasar * yakinlik);
        savur(liste[i], m, 0.5 + guc * 0.8, 0.4 + guc * 0.4);
    }

    fx(w, "hugeexplosion", m, 1, 0, 0);
    ses(w, "entity.generic.explode", m, 1 + guc * 2, 0.7);
    dalga(c, m, r, 0);
}

function dalga(c, m, r, kare)
{
    var simdi = r * (kare + 1) / 6;

    halka(c.getWorld(), TOPRAK, { x: m.x, y: m.y + 0.2, z: m.z }, simdi, Math.round(simdi * 8), kare);
    halka(c.getWorld(), "largesmoke", { x: m.x, y: m.y + 0.1, z: m.z }, simdi, Math.round(simdi * 2), kare);

    if (kare < 5) c.scheduleScript(0, function (ctx) { dalga(ctx, m, r, kare + 1); });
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
