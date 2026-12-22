// ==========================================
// GRAVITON CRUSH (Graviton Ezmesi) - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: GravitonCrush.js)
// main  -> baktigin hedefe yercekimi dalgalari patlatir
// kapat -> calisan efekti durdurur
// ==========================================

var SELF = "OyuncuAdi";

var MENZIL = 40;          // hedef arama menzili (blok)
var YARICAP = 12;         // yercekimi alaninin yaricapi
var SARJ_TICK = 24;       // enerji toplanma suresi (1.2 sn)
var DALGA_SAYISI = 5;     // kac yercekimi dalgasi
var DALGA_ARALIK = 12;    // dalgalar arasi tick
var HASAR_DALGA = 8;      // her dalgada hasar
var HASAR_SON = 40;       // son cokus hasari
var EZME_HIZI = 1.6;      // dalgada asagi itme gucu
var CUKUR_R = 8;          // son cokusun cukur yaricapi
var DERINLIK = 3;         // cukur derinligi (katman)
var GERI_GELME = 200;     // kirilan bloklar geri gelme suresi (10 sn)

// ---------- Yardimcilar ----------

function izin(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== SELF)
    {
        if (p) { p.send("Bu komutu kullanma iznin yok."); }
        return null;
    }

    return p;
}

function bakis(p)
{
    var yaw = p.getYaw() * Math.PI / 180;
    var pitch = p.getPitch() * Math.PI / 180;

    return { x: -Math.sin(yaw) * Math.cos(pitch), y: -Math.sin(pitch), z: Math.cos(yaw) * Math.cos(pitch) };
}

function goz(p)
{
    var pos = p.getPosition();

    return { x: pos.x, y: pos.y + 1.62, z: pos.z };
}

function parc(w, tip, x, y, z, n, dx, dy, dz, hiz)
{
    try { w.spawnParticles(mappet.getParticleType(tip), true, x, y, z, n, dx, dy, dz, hiz); } catch (e) {}
}

function ses(w, isim, x, y, z, siddet, perde)
{
    try { w.playSound("minecraft:" + isim, x, y, z, siddet, perde); } catch (e) {}
}

function komut(p, k)
{
    try { p.executeCommand(k); } catch (e) {}
}

// Hedef: bakis yonundeki ilk canli, yoksa ilk dolu blok, yoksa menzilin sonu
function hedefBul(w, p)
{
    var o = goz(p), d = bakis(p);
    var x = o.x, y = o.y, z = o.z;

    for (var t = 1; t <= MENZIL; t++)
    {
        x = o.x + d.x * t;
        y = o.y + d.y * t;
        z = o.z + d.z * t;

        var l = w.getEntities(x, y, z, 1.5);

        for (var i = 0; i < l.size(); i++)
        {
            var e = l.get(i);

            if (e.isSame(p)) { continue; }

            var ep = e.getPosition();

            return { x: ep.x, y: ep.y, z: ep.z };
        }

        var b = w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z));

        if (b !== null && !b.isAir())
        {
            return { x: x, y: y, z: z };
        }
    }

    return { x: x, y: y, z: z };
}

// Hedefin altindaki zemin blogunun y degeri
function zeminBul(w, x, yy, z)
{
    var bx = Math.floor(x), bz = Math.floor(z);

    for (var y = Math.floor(yy) + 3; y > Math.floor(yy) - 15; y--)
    {
        var b = w.getBlock(bx, y, bz);

        if (b !== null && !b.isAir()) { return y; }
    }

    return Math.floor(yy);
}

// Alandaki canlilara hasar ve asagi itme (p disinda)
function ez(w, p, cx, cy, cz, r, hasar, asagi)
{
    var l = w.getEntities(cx, cy, cz, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        e.addMotion(0, -asagi, 0);
    }
}

// Sadece asagi bastirma (yere mihlama)
function mihla(w, p, cx, cy, cz, r)
{
    var l = w.getEntities(cx, cy, cz, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        e.addMotion(0, -0.9, 0);
    }
}

function halka(w, tip, cx, cy, cz, r, n, dy)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 2 * Math.PI / n;

        parc(w, tip, cx + Math.cos(a) * r, cy + dy, cz + Math.sin(a) * r, 1, 0, 0.02, 0, 0.01);
    }
}

// Cukuru kazar ve kaydeder
function kazi(w, cx, gy, cz, kayit)
{
    for (var k = 0; k < DERINLIK + 4; k++)
    {
        var y = gy + 4 - k;
        var kat = Math.max(0, k - 4);
        var r = Math.max(2, CUKUR_R - kat * 1.5);

        for (var bx = -Math.ceil(r); bx <= Math.ceil(r); bx++)
        {
            for (var bz = -Math.ceil(r); bz <= Math.ceil(r); bz++)
            {
                if (bx * bx + bz * bz > r * r) { continue; }

                var wx = Math.floor(cx) + bx, wz = Math.floor(cz) + bz;
                var b = w.getBlock(wx, y, wz);

                if (b === null || b.isAir()) { continue; }

                kayit.push({ x: wx, y: y, z: wz, id: b.getBlockId(), meta: b.getMeta() });
                w.removeBlock(wx, y, wz);
            }
        }
    }
}

function geriKoy(c, kayit)
{
    c.scheduleScript(GERI_GELME, function (ctx)
    {
        var w = ctx.getWorld();

        for (var i = 0; i < kayit.length; i++)
        {
            var b = kayit[i];

            w.setBlock(mappet.createBlockState(b.id, b.meta), b.x, b.y, b.z);
        }
    });
}

// ---------- Ana guc ----------

function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("gc_aktif") === 1)
    {
        p.send("Graviton Crush zaten calisiyor.");
        return;
    }

    var w = c.getWorld();
    var h = hedefBul(w, p);
    var cx = h.x, cz = h.z;
    var gy = zeminBul(w, h.x, h.y, h.z);
    var cy = gy + 1;
    var xs = Math.floor(cx), ys = Math.floor(cy), zs = Math.floor(cz);
    var hedef = "@e[x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    d.setNumber("gc_aktif", 1);
    p.send("Graviton Crush: yercekimi yogunlasiyor...");
    ses(w, "block.beacon.activate", cx, cy, cz, 6, 0.5);
    ses(w, "entity.wither.spawn", cx, cy, cz, 4, 0.5);

    // 1) Sarj: disaridan icine toplanan karanlik halkalar
    function sarj(ctx)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }

        n++;

        var r = YARICAP * (1 - n / SARJ_TICK) + 1;

        halka(w, "largesmoke", cx, cy, cz, r, 20, 0.2);
        halka(w, "portal", cx, cy, cz, r * 0.7, 12, 0.6);
        parc(w, "enchantmenttable", cx, cy + 4, cz, 6, 0.4, 0.2, 0.4, -0.5);

        if (n % 6 === 0) { ses(w, "block.anvil.land", cx, cy, cz, 2, 0.5 + n * 0.02); }

        if (n < SARJ_TICK) { ctx.scheduleScript(1, sarj); }
        else { dalga(ctx, 0); }
    }

    // 2) Yercekimi dalgalari: yere mihlar, yavaslatir, ezer
    function dalga(ctx, i)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }

        ses(w, "entity.generic.explode", cx, cy, cz, 6, 0.5 + i * 0.1);
        ses(w, "block.anvil.land", cx, cy, cz, 5, 0.4);
        parc(w, "explode", cx, cy + 0.3, cz, 40, YARICAP * 0.4, 0.2, YARICAP * 0.4, 0.1);

        for (var k = 1; k <= 4; k++)
        {
            halka(w, "largesmoke", cx, cy, cz, k * YARICAP / 4, 28, 0.2);
        }

        komut(p, "effect " + hedef + " minecraft:slowness 3 7 true");
        komut(p, "effect " + hedef + " minecraft:jump_boost 3 128 true");
        komut(p, "effect " + hedef + " minecraft:weakness 4 2 true");

        ez(w, p, cx, cy, cz, YARICAP, HASAR_DALGA, EZME_HIZI);

        if (i + 1 < DALGA_SAYISI)
        {
            baski(ctx, DALGA_ARALIK, function (c2) { dalga(c2, i + 1); });
        }
        else
        {
            baski(ctx, DALGA_ARALIK, cokus);
        }
    }

    // Dalgalar arasinda bekleme sirasinda surekli asagi baski
    function baski(ctx, sure, sonra)
    {
        var s = 0;

        function adim(c2)
        {
            if (d.getNumber("gc_aktif") !== 1) { return; }

            s += 2;
            mihla(w, p, cx, cy, cz, YARICAP);
            parc(w, "smoke", cx, cy + 1, cz, 10, YARICAP * 0.4, 0.4, YARICAP * 0.4, 0.01);

            if (s < sure) { c2.scheduleScript(2, adim); }
            else { sonra(c2); }
        }

        ctx.scheduleScript(2, adim);
    }

    // 3) Ani basinc cokusu: dev patlama, cukur, agir hasar
    function cokus(ctx)
    {
        if (d.getNumber("gc_aktif") !== 1) { return; }

        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.7);
        ses(w, "entity.lightning.thunder", cx, cy, cz, 10, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);
        parc(w, "explode", cx, cy + 0.5, cz, 120, YARICAP * 0.5, 0.5, YARICAP * 0.5, 0.3);

        for (var k = 1; k <= 6; k++)
        {
            halka(w, "explode", cx, cy, cz, k * YARICAP / 6, 24, 0.3);
        }

        ez(w, p, cx, cy, cz, YARICAP, HASAR_SON, 2.5);
        komut(p, "effect " + hedef + " minecraft:slowness 5 4 true");

        kazi(w, cx, gy, cz, kayit);
        geriKoy(ctx, kayit);

        d.setNumber("gc_aktif", 0);
        p.send("Graviton Crush: tamamlandi.");
    }

    c.scheduleScript(1, sarj);
}

function kapat(c)
{
    var p = izin(c);

    if (!p) { return; }

    p.getStates().setNumber("gc_aktif", 0);
    p.send("Graviton Crush durduruldu.");
}

// Komutlar:
//   /mp script exec OyuncuAdi GravitonCrush.js main
//   /mp script exec OyuncuAdi GravitonCrush.js kapat