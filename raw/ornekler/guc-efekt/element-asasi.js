// element-asasi.js - Element asası
// Dört element, ortak mana, element değiştirme ve gösterge: tek eşyada tam bir büyücü seti
// Bağlama: sağ tık ve OnHolderTick -> main, elde
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/element-asasi.md (oyunda denenmedi)

var AYAR = { mana: 100, dolma: 6, ara: 400 };

var ELEMENTLER = [
    { ad: "§6Ateş", renk: [1, 0.45, 0.05], kod: "§6", bedel: 22, etki: "fire_resistance", yap: atesTopu },
    { ad: "§bBuz", renk: [0.55, 0.85, 1], kod: "§b", bedel: 18, etki: "water_breathing", yap: buzDikeni },
    { ad: "§eŞimşek", renk: [1, 1, 0.45], kod: "§e", bedel: 30, etki: "speed", yap: gokSimsegi },
    { ad: "§2Toprak", renk: [0.45, 0.32, 0.15], kod: "§2", bedel: 40, etki: "resistance", yap: toprakKabugu }
];

var SON = {};       // oyuncu adı -> son kullanım (milisaniye)
var UYARI = {};     // oyuncu adı -> uyarının ekranda kalacağı an

function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var ad = String(p.getName()), st = p.getStates(), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < AYAR.ara) return;

    SON[ad] = simdi;

    if (p.isSneaking())
    {
        st.setNumber("asa_element", (st.getNumber("asa_element") + 1) % ELEMENTLER.length);
        ses(p.getWorld(), "ui.button.click", p.getPosition(), 0.4, 1.4);
        goster(p);
        return;
    }

    var el = element(p), mana = manaOku(p);

    if (mana < el.bedel)
    {
        UYARI[ad] = simdi + 1000;
        p.sendActionBar("§cMana yetersiz: §f" + Math.floor(mana) + "/" + el.bedel);
        return;
    }

    manaYaz(p, mana - el.bedel);
    p.swingArm();
    el.yap(c, p, el);
    goster(p);
}

// OnHolderTick, sıklık 10: göstergeyi ve elde tutma etkisini tazeler
function elde(c)
{
    var p = oyuncu(c);

    if (!p) return;

    p.applyPotion(mappet.getPotion(element(p).etki), 40, 0, false);
    // "mana yetersiz" uyarısı okunmadan üstüne yazma
    if (Date.now() > (UYARI[String(p.getName())] || 0)) goster(p);
}

function element(p)
{
    return ELEMENTLER[p.getStates().getNumber("asa_element") % ELEMENTLER.length];
}

// Mana için döngü yok: son yazılan değer ve geçen süreden hesaplanır
function manaOku(p)
{
    var st = p.getStates();

    if (!st.has("asa_zaman")) return AYAR.mana;

    var gecen = (Date.now() - st.getNumber("asa_zaman")) / 1000;

    return Math.min(AYAR.mana, st.getNumber("asa_mana") + gecen * AYAR.dolma);
}

function manaYaz(p, deger)
{
    p.getStates().setNumber("asa_mana", deger);
    p.getStates().setNumber("asa_zaman", Date.now());
}

function goster(p)
{
    var el = element(p), mana = manaOku(p);

    p.sendActionBar(el.ad + " §8| " + cubuk(mana / AYAR.mana, 25, el.kod) + " §7" + Math.floor(mana));
}

// ---- Ateş: kavis çizen top ----

function atesTopu(c, p, el)
{
    var yon = p.getLook();

    ses(p.getWorld(), "entity.blaze.shoot", goz(p), 1, 0.8);
    atesUc(c, String(p.getName()), ileri(goz(p), yon, 1), { x: yon.x * 1.3, y: yon.y * 1.3 + 0.1, z: yon.z * 1.3 }, el, 0);
}

function atesUc(c, ad, m, hiz, el, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), son = ileri(m, hiz, 1), duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.5, p)[0];

    cizgi(w, el.renk, m, son, 0.25);
    fx(w, "flame", son, 6, 0.12, 0.01);

    if (!vurulan && !duvar && tick < 60)
    {
        hiz.y -= 0.045;         // yerçekimi

        c.scheduleScript(0, function (ctx) { atesUc(ctx, ad, son, hiz, el, tick + 1); });
        return;
    }

    fx(w, "hugeexplosion", son, 1, 0, 0);
    ses(w, "entity.generic.explode", son, 1.5, 1);

    canlilar(w, son, 3.2, p).forEach(function (e)
    {
        e.damageAs(p, 8);
        e.setBurning(4);
        savur(e, son, 0.5, 0.35);
    });
}

// ---- Buz: zemini izleyerek ilerleyen dikenler ----

function buzDikeni(c, p, el)
{
    var yaw = p.getYaw() * Math.PI / 180;

    diken(c, String(p.getName()), p.getPosition(), { x: -Math.sin(yaw), z: Math.cos(yaw) }, el, {}, 1);
}

function diken(c, ad, bas, yon, el, vurulan, adim)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || adim > 14) return;

    var w = c.getWorld(), x = bas.x + yon.x * adim, z = bas.z + yon.z * adim;
    var m = { x: x, y: zeminBul(w, x, bas.y, z), z: z };

    // duvara ya da uçuruma geldi
    if (Math.abs(m.y - bas.y) > 1.5 || !doluMu(w, x, m.y - 0.5, z) || doluMu(w, x, m.y + 0.5, z)) return;

    for (var i = 0; i < 3; i++)
    {
        var dx = (Math.random() - 0.5) * 1.2, dz = (Math.random() - 0.5) * 1.2;

        cizgi(w, el.renk, { x: m.x + dx, y: m.y, z: m.z + dz }, { x: m.x + dx * 0.6, y: m.y + 1.2 + Math.random(), z: m.z + dz * 0.6 }, 0.2);
    }

    ses(w, "block.glass.break", m, 0.7, 1.2 + adim * 0.05);

    canlilar(w, { x: m.x, y: m.y + 1, z: m.z }, 1.3, p).forEach(function (e)
    {
        var kimlik = String(e.getUniqueId());

        if (vurulan[kimlik]) return;

        vurulan[kimlik] = true;
        e.damageAs(p, 6);
        e.applyPotion(mappet.getPotion("slowness"), 80, 3, true);
        e.addMotion(0, 0.45, 0);
    });

    // sonraki adım yeni zemin yüksekliğinden başlar
    c.scheduleScript(0, function (ctx) { diken(ctx, ad, { x: bas.x, y: m.y, z: bas.z }, yon, el, vurulan, adim + 1); });
}

// ---- Şimşek: önce işaret, sonra gökten iniş ----

function gokSimsegi(c, p, el)
{
    var iz = p.rayTrace(35), ad = String(p.getName());
    var v = iz && !iz.isMissed() ? iz.getHitPosition() : ileri(goz(p), p.getLook(), 20);
    var m = { x: v.x, y: zeminBul(p.getWorld(), v.x, v.y, v.z), z: v.z };

    halka(p.getWorld(), el.renk, { x: m.x, y: m.y + 0.2, z: m.z }, 2.5, 30, 0);
    ses(p.getWorld(), "block.note.pling", m, 1, 2);

    c.scheduleScript(12, function (ctx)
    {
        var o = ctx.getServer().getPlayer(ad), w = ctx.getWorld();

        if (!o) return;

        var ust = { x: m.x + (Math.random() - 0.5) * 6, y: m.y + 18, z: m.z + (Math.random() - 0.5) * 6 };

        for (var i = 9; i >= 0; i--)
        {
            var alt = { x: m.x + (Math.random() - 0.5) * i * 0.4, y: m.y + i * 1.8, z: m.z + (Math.random() - 0.5) * i * 0.4 };

            cizgi(w, i % 2 ? el.renk : [1, 1, 1], ust, alt, 0.2);
            ust = alt;
        }

        fx(w, "fireworksSpark", m, 40, 0.4, 0.25);
        ses(w, "entity.lightning.thunder", m, 2, 1.2);

        canlilar(w, m, 2.8, o).forEach(function (e) { e.damageAs(o, 11); });
    });
}

// ---- Toprak: kabuk ve itme ----

function toprakKabugu(c, p, el)
{
    var w = p.getWorld(), m = p.getPosition();

    p.applyPotion(mappet.getPotion("resistance"), 120, 1, true);
    p.applyPotion(mappet.getPotion("absorption"), 120, 1, true);
    ses(w, "entity.irongolem.attack", m, 1, 0.6);

    canlilar(w, m, 4, p).forEach(function (e)
    {
        e.damageAs(p, 4);
        savur(e, m, 1.1, 0.45);
    });

    kabuk(c, String(p.getName()), el, 0);
}

function kabuk(c, ad, el, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= 120) return;

    var pos = p.getPosition();

    for (var i = 0; i < 3; i++)
    {
        halka(p.getWorld(), el.renk, { x: pos.x, y: pos.y + 0.4 + i * 0.6, z: pos.z }, 1 + (i === 1 ? 0.2 : 0), 7, tick * 0.08 * (i % 2 ? -1 : 1));
    }

    c.scheduleScript(3, function (ctx) { kabuk(ctx, ad, el, tick + 4); });
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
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

// Noktanın yakınındaki zeminin üst yüzeyi; bulamazsa verilen y
function zeminBul(w, x, y, z)
{
    for (var i = 2; i > -12; i--)
    {
        if (doluMu(w, x, y + i - 1, z) && !doluMu(w, x, y + i, z)) return Math.floor(y + i);
    }

    return y;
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
