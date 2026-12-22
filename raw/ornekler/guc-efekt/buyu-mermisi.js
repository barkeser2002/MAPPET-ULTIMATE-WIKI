// buyu-mermisi.js - Büyü mermisi
// Tek scriptle ateş, buz, zehir ve rüzgâr mermisi; tür tablodan ve CustomData ile seçilir
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/buyu-mermisi.md (oyunda denenmedi)

var AYAR = { omur: 60, bekleme: 1 };

var TURLER = {
    ates: { hiz: 1.4, hasar: 6, yaricap: 2.5, renk: [1, 0.45, 0.05], iz: "flame", ses: "entity.blaze.shoot",
        etki: function (e, m) { e.setBurning(4); } },
    buz: { hiz: 1.8, hasar: 4, yaricap: 2, renk: [0.5, 0.85, 1], iz: "snowshovel", ses: "block.glass.break",
        etki: function (e, m) { e.applyPotion(mappet.getPotion("slowness"), 80, 3, true); } },
    zehir: { hiz: 1, hasar: 2, yaricap: 3.5, renk: [0.35, 0.8, 0.1], iz: "slime", ses: "entity.slime.squish",
        etki: function (e, m) { e.applyPotion(mappet.getPotion("poison"), 100, 1, true); } },
    ruzgar: { hiz: 2.4, hasar: 2, yaricap: 3, renk: [0.9, 1, 0.95], iz: "cloud", ses: "entity.bat.takeoff",
        etki: function (e, m) { savur(e, m, 1.4, 0.6); } }
};

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "mermi_bekleme", AYAR.bekleme)) return;

    var tur = TURLER[String(c.getValue("tur") || "ates")] || TURLER.ates;
    var yon = p.getLook(), bas = ileri(goz(p), yon, 0.8);

    bas = engel(p.getWorld(), goz(p), bas) || bas;      // kapıya dayanmışken öbür yanında başlamasın

    p.swingArm();
    ses(p.getWorld(), tur.ses, bas, 1, 1);

    uc(c, String(p.getName()), bas, { x: yon.x, y: yon.y, z: yon.z }, tur, 0);
}

function uc(c, ad, m, yon, tur, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), son = ileri(m, yon, tur.hiz);

    // bu tick'te gidilecek yolda önce duvar, sonra canlı aranır
    var duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.4, p)[0];

    if (vurulan) son = ileri(govde(vurulan), yon, -0.5);     // gövdenin önü: rüzgâr ileri savursun

    cizgi(w, tur.renk, m, son, 0.3);
    fx(w, tur.iz, son, 3, 0.08, 0.01);

    if (vurulan || duvar || tick >= AYAR.omur)
    {
        patla(w, p, son, tur);
        return;
    }

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, son, yon, tur, tick + 1); });
}

function patla(w, p, m, tur)
{
    var liste = canlilar(w, m, tur.yaricap, p);

    fx(w, tur.iz, m, 30, tur.yaricap / 4, 0.08);
    fx(w, "explode", m, 10, tur.yaricap / 4, 0.05);
    ses(w, "entity.generic.explode", m, 0.8, 1.6);

    for (var i = 0; i < 40; i++)
    {
        var a = Math.random() * Math.PI * 2, y = Math.random() * 2 - 1, s = Math.sqrt(1 - y * y);
        var r = tur.yaricap * 0.7;

        toz(w, { x: m.x + Math.cos(a) * s * r, y: m.y + y * r, z: m.z + Math.sin(a) * s * r }, tur.renk);
    }

    for (var j = 0; j < liste.length; j++)
    {
        liste[j].damageAs(p, tur.hasar);
        tur.etki(liste[j], m);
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

// a'dan b'ye giden yolun üstündeki hedefler, yakından uzağa
function yoldakiler(w, a, b, kalinlik, p)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var kare = dx * dx + dy * dy + dz * dz || 0.0001;
    var aday = canlilar(w, ileri(a, { x: dx, y: dy, z: dz }, 0.5), Math.sqrt(kare) / 2 + 2, p);
    var sonuc = [];

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i], m = govde(e);
        var t = ((m.x - a.x) * dx + (m.y - a.y) * dy + (m.z - a.z) * dz) / kare;

        t = Math.max(0, Math.min(1, t));

        var ux = a.x + dx * t - m.x, uy = a.y + dy * t - m.y, uz = a.z + dz * t - m.z;

        if (Math.sqrt(ux * ux + uz * uz) > kalinlik + e.getWidth() / 2) continue;
        if (Math.abs(uy) > kalinlik + e.getHeight() / 2) continue;

        sonuc.push({ e: e, t: t });
    }

    sonuc.sort(function (x, y) { return x.t - y.t; });

    return sonuc.map(function (k) { return k.e; });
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
