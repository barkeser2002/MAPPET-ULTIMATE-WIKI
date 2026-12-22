// tuzak-runesi.js - Tuzak rünü
// Zemine yalnızca sahibinin gördüğü rün koyar; üstüne basan kök salar
// Bağlama: InteractWithBlock -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/tuzak-runesi.md (oyunda denenmedi)

var AYAR = { enCok: 3, omur: 60, kurulma: 40, yaricap: 1.3, hasar: 5, kok: 3 };
var RENK = [0.7, 0.1, 0.9];

var RUNLER = {};        // oyuncu adı -> [{ m, bitti }], eskiden yeniye

function main(c)
{
    var p = oyuncu(c), x = c.getValue("x");

    if (!p || x === null || String(c.getValue("hand")) === "off" || !tekTik(p)) return;

    c.cancel();         // tıklanan blok açılmasın, eldeki blok konmasın

    var bx = Number(x), by = Number(c.getValue("y")), bz = Number(c.getValue("z"));

    if (doluMu(p.getWorld(), bx, by + 1, bz))
    {
        p.sendActionBar("§cRün için üstü boş bir blok gerekir");
        return;
    }

    var ad = String(p.getName());
    var run = { m: { x: bx + 0.5, y: by + 1.05, z: bz + 0.5 }, bitti: false };

    if (!RUNLER[ad]) RUNLER[ad] = [];

    RUNLER[ad].push(run);

    if (RUNLER[ad].length > AYAR.enCok) sil(ad, RUNLER[ad][0]);

    p.sendActionBar("§5Rün kuruldu §7(" + RUNLER[ad].length + "/" + AYAR.enCok + ")");
    p.playSound("minecraft:block.enchantment_table.use", run.m.x, run.m.y, run.m.z, 0.6, 0.7);

    bekle(c, ad, run, 0);
}

function sil(ad, run)
{
    run.bitti = true;
    RUNLER[ad] = RUNLER[ad].filter(function (r) { return r !== run; });
}

function bekle(c, ad, run, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (run.bitti) return;

    if (!p || tick > AYAR.omur * 20)
    {
        sil(ad, run);
        return;
    }

    var w = c.getWorld();

    if (tick % 12 === 0) goster(w, p, run.m, tick);

    if (tick >= AYAR.kurulma)
    {
        var basan = canlilar(w, run.m, AYAR.yaricap + 2, p).filter(function (e) { return basiyor(e, run.m); })[0];

        if (basan)
        {
            sil(ad, run);
            yakala(c, w, p, basan, run.m);
            return;
        }
    }

    c.scheduleScript(3, function (ctx) { bekle(ctx, ad, run, tick + 4); });
}

// Ayak ucuna bakar: getEntities gövde ortasını ölçtüğü için uzun moblar kaçardı
function basiyor(e, m)
{
    var pos = e.getPosition(), dx = pos.x - m.x, dz = pos.z - m.z;

    return Math.abs(pos.y - m.y) < 0.8 && Math.sqrt(dx * dx + dz * dz) < AYAR.yaricap;
}

// İlk değer oyuncu olunca parçacığı yalnızca o oyuncu görür
function goster(w, p, m, tick)
{
    var tur = mappet.getParticleType("reddust");

    for (var i = 0; i < 8; i++)
    {
        var a = i / 8 * Math.PI * 2 + tick * 0.02;

        w.spawnParticles(p, tur, true, m.x + Math.cos(a) * 0.45, m.y, m.z + Math.sin(a) * 0.45, 0, RENK[0], RENK[1], RENK[2], 1);
    }
}

function yakala(c, w, p, e, m)
{
    e.damageAs(p, AYAR.hasar);
    e.applyPotion(mappet.getPotion("slowness"), AYAR.kok * 20, 9, false);

    // 128 oyuncunun zıplamasını engeller; mobda tersine göğe fırlatır, ona verilmez
    if (e.isPlayer()) e.applyPotion(mappet.getPotion("jump_boost"), AYAR.kok * 20, 128, false);


    ses(w, "entity.evocation_fangs.attack", m, 1, 0.8);
    p.sendActionBar("§dRün tetiklendi: §f" + e.getName());
    kokler(c, e, 0);
}

function kokler(c, e, tick)
{
    if (tick >= AYAR.kok * 20 || e.getHp() <= 0) return;

    var pos = e.getPosition();

    for (var i = 0; i < 4; i++)
    {
        var a = i / 4 * Math.PI * 2;

        cizgi(c.getWorld(), RENK, { x: pos.x + Math.cos(a), y: pos.y, z: pos.z + Math.sin(a) },
            { x: pos.x, y: pos.y + 0.9, z: pos.z }, 0.25);
    }

    c.scheduleScript(4, function (ctx) { kokler(ctx, e, tick + 5); });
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
