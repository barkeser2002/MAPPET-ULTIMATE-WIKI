// ==========================================
// SYSTEM PURGE: OVERWRITE - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: SystemPurge.js)
// main -> tum efektleri siler, alan etkilerini temizler, yikim yazar
// ==========================================

var SELF = "OyuncuAdi";
var YARICAP = 25;
var KIRILMA_SAYISI = 7;
var GERI_GELME = 300;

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

function kur(w, cx, cy, cz, r, kayit)
{
    for (var bx = -r; bx <= r; bx++)
    {
        for (var by = -r; by <= r; by++)
        {
            for (var bz = -r; bz <= r; bz++)
            {
                if (bx * bx + by * by + bz * bz > r * r) { continue; }

                var x = Math.floor(cx) + bx, y = Math.floor(cy) + by, z = Math.floor(cz) + bz;
                var b = w.getBlock(x, y, z);

                if (b === null || b.isAir()) { continue; }

                kayit.push({ x: x, y: y, z: z, id: b.getBlockId(), meta: b.getMeta() });
                w.removeBlock(x, y, z);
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

function etki(w, p, x, y, z, r, hasar, itme)
{
    var l = w.getEntities(x, y, z, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        var ep = e.getPosition();
        var dx = ep.x - x, dy = ep.y - y, dz = ep.z - z;
        var d = Math.max(0.5, Math.sqrt(dx * dx + dy * dy + dz * dz));

        e.addMotion(dx / d * itme, 0.3 + Math.abs(itme) * 0.05, dz / d * itme);
    }
}

function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("sp_aktif") === 1)
    {
        p.send("System Purge zaten calisiyor.");
        return;
    }

    d.setNumber("sp_aktif", 1);

    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    var xs = Math.floor(cx), ys = Math.floor(cy), zs = Math.floor(cz);
    var hedef = "@e[x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    p.send("System Purge: veri temizleniyor...");
    ses(w, "block.beacon.activate", cx, cy, cz, 6, 0.5);

    function sarj(ctx)
    {
        n++;

        for (var i = 0; i < 12; i++)
        {
            var a = Math.random() * Math.PI * 2, r = YARICAP * (1 - n / 25);

            parc(w, "endRod", cx + Math.cos(a) * r, cy + Math.random() * 3, cz + Math.sin(a) * r, 1, 0, 0.1, 0, 0.02);
            parc(w, "reddust", cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, 2, 0.2, 0.2, 0.2, 0);
        }

        if (n < 25) { ctx.scheduleScript(1, sarj); }
        else { temizle(ctx); }
    }

    function temizle(ctx)
    {
        ses(w, "entity.lightning.thunder", cx, cy, cz, 8, 1.4);
        ses(w, "entity.generic.explode", cx, cy, cz, 8, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

        komut(p, "effect " + hedef + " clear");
        komut(p, "kill @e[type=area_effect_cloud,x=" + xs + ",y=" + ys + ",z=" + zs + ",r=" + YARICAP + "]");

        for (var k = 1; k <= 8; k++)
        {
            for (var j = 0; j < 24; j++)
            {
                var a = j * Math.PI / 12;

                parc(w, "endRod", cx + Math.cos(a) * k * 3, cy, cz + Math.sin(a) * k * 3, 1, 0, 0.2, 0, 0.05);
            }
        }

        p.send("System Purge: tum guclendirmeler silindi.");
        ctx.scheduleScript(10, function (c2) { yaz(c2, 0); });
    }

    function yaz(ctx, i)
    {
        var a = Math.random() * Math.PI * 2, r = Math.random() * (YARICAP - 6);
        var x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;

        ses(w, "entity.generic.explode", x, cy, z, 5, 0.7 + Math.random() * 0.4);
        parc(w, "hugeexplosion", x, cy, z, 1, 0, 0, 0, 0);
        parc(w, "explode", x, cy, z, 40, 2, 1.5, 2, 0.3);
        parc(w, "reddust", x, cy + 1, z, 20, 2, 2, 2, 0);

        etki(w, p, x, cy, z, 6, 20, 1.8);
        komut(p, "effect " + hedef + " clear");
        kur(w, x, cy - 1, z, 3, kayit);

        if (i + 1 < KIRILMA_SAYISI)
        {
            ctx.scheduleScript(5, function (c2) { yaz(c2, i + 1); });
        }
        else
        {
            ctx.scheduleScript(10, bitis);
        }
    }

    function bitis(ctx)
    {
        ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
        ses(w, "entity.enderdragon.growl", cx, cy, cz, 8, 0.6);
        parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

        for (var k = 1; k <= 8; k++)
        {
            for (var j = 0; j < 24; j++)
            {
                var a = j * Math.PI / 12;

                parc(w, "explode", cx + Math.cos(a) * k * 3, cy, cz + Math.sin(a) * k * 3, 1, 0, 0, 0, 0);
            }
        }

        etki(w, p, cx, cy, cz, YARICAP, 35, 3);
        komut(p, "effect " + hedef + " clear");
        kur(w, cx, cy - 1, cz, 5, kayit);
        geriKoy(ctx, kayit);

        d.setNumber("sp_aktif", 0);
        p.send("System Purge: uzerine yazma tamamlandi.");
    }

    c.scheduleScript(1, sarj);
}

// Komut: /mp script exec OyuncuAdi SystemPurge.js main