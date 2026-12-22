// ==========================================
// SYNTAX COLLAPSE - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: SyntaxCollapse.js)
// main -> alani cokertir, kaos dalgasi yapar
// ==========================================

var SELF = "OyuncuAdi";
var YARICAP = 18;
var SURE = 100;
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

function kaos(w, p, cx, cy, cz, hasar, itme)
{
    var l = w.getEntities(cx, cy, cz, YARICAP);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        var a = Math.random() * Math.PI * 2;

        e.addMotion(Math.cos(a) * itme, 0.4 + Math.random() * itme * 0.5, Math.sin(a) * itme);
    }
}

function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("sc_aktif") === 1)
    {
        p.send("Syntax Collapse zaten calisiyor.");
        return;
    }

    d.setNumber("sc_aktif", 1);

    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    var hedef = "@e[x=" + Math.floor(cx) + ",y=" + Math.floor(cy) + ",z=" + Math.floor(cz) + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    p.send("Syntax Collapse: kodlar cokuyor...");
    ses(w, "entity.wither.spawn", cx, cy, cz, 6, 0.5);

    function dongu(ctx)
    {
        n++;

        for (var i = 0; i < 18; i++)
        {
            var a = Math.random() * Math.PI * 2, r = Math.random() * YARICAP;
            var x = cx + Math.cos(a) * r, y = cy + Math.random() * 8 - 2, z = cz + Math.sin(a) * r;
            var t = Math.floor(Math.random() * 4);

            if (t === 0) { parc(w, "portal", x, y, z, 6, 0.3, 0.3, 0.3, 0.5); }
            else if (t === 1) { parc(w, "endRod", x, y, z, 2, 0.2, 0.2, 0.2, 0.05); }
            else if (t === 2) { parc(w, "reddust", x, y, z, 4, 0.2, 0.2, 0.2, 0); }
            else { parc(w, "enchantmenttable", x, y, z, 6, 0.4, 0.4, 0.4, 0.3); }
        }

        if (n % 20 === 1)
        {
            komut(p, "effect " + hedef + " minecraft:wither 4 2 true");
            komut(p, "effect " + hedef + " minecraft:nausea 5 0 true");
            komut(p, "effect " + hedef + " minecraft:weakness 4 3 true");
            ses(w, "entity.generic.explode", cx, cy, cz, 3, 1.4);
        }

        if (n % 10 === 0)
        {
            kaos(w, p, cx, cy, cz, 6, 1.1);

            var bx = cx + (Math.random() - 0.5) * YARICAP * 1.6;
            var bz = cz + (Math.random() - 0.5) * YARICAP * 1.6;

            kur(w, bx, cy - 1, bz, 3, kayit);
            parc(w, "explode", bx, cy, bz, 30, 1.5, 1, 1.5, 0.3);
            ses(w, "entity.generic.explode", bx, cy, bz, 3, 0.8);
        }

        if (n < SURE)
        {
            ctx.scheduleScript(1, dongu);
        }
        else
        {
            ses(w, "entity.generic.explode", cx, cy, cz, 10, 0.5);
            ses(w, "entity.lightning.thunder", cx, cy, cz, 10, 0.8);
            parc(w, "hugeexplosion", cx, cy, cz, 1, 0, 0, 0, 0);

            for (var k = 1; k <= 6; k++)
            {
                for (var j = 0; j < 20; j++)
                {
                    var aa = j * Math.PI / 10;

                    parc(w, "explode", cx + Math.cos(aa) * k * 3, cy, cz + Math.sin(aa) * k * 3, 1, 0, 0, 0, 0);
                }
            }

            kaos(w, p, cx, cy, cz, 35, 3);
            kur(w, cx, cy - 1, cz, 6, kayit);
            geriKoy(ctx, kayit);

            d.setNumber("sc_aktif", 0);
            p.send("Syntax Collapse tamamlandi.");
        }
    }

    c.scheduleScript(1, dongu);
}

// Komut: /mp script exec OyuncuAdi SyntaxCollapse.js main