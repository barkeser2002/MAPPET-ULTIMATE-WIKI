// ==========================================
// PHANTOM DESYNC - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: PhantomDesync.js)
// main -> 4 kez desync (dokunulmaz), sonda sok dalgasi
// ==========================================

var SELF = "OyuncuAdi";
var DONGU_SAYISI = 4;
var DONGU_SURE = 20;
var GERI_GELME = 200;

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

    if (d.getNumber("pd_aktif") === 1)
    {
        p.send("Phantom Desync zaten calisiyor.");
        return;
    }

    d.setNumber("pd_aktif", 1);

    var w = c.getWorld();
    var kayit = [];
    var n = 0;
    var TOPLAM = DONGU_SAYISI * DONGU_SURE;

    p.send("Phantom Desync: gerceklikten kopuyorsun...");

    function dongu(ctx)
    {
        var pos = p.getPosition();
        var faz = n % DONGU_SURE;

        if (faz === 0)
        {
            komut(p, "effect " + SELF + " minecraft:resistance 2 4 true");
            komut(p, "effect " + SELF + " minecraft:invisibility 2 0 true");
            ses(w, "entity.endermen.teleport", pos.x, pos.y, pos.z, 4, 0.6 + Math.random() * 0.8);

            for (var s = 0; s < 4; s++)
            {
                var a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 5;
                var fx = pos.x + Math.cos(a) * r, fz = pos.z + Math.sin(a) * r;

                parc(w, "portal", fx, pos.y + 1, fz, 40, 0.3, 0.8, 0.3, 0.3);
                parc(w, "endRod", fx, pos.y + 1, fz, 12, 0.2, 0.9, 0.2, 0.02);
                parc(w, "reddust", fx, pos.y + 1.5, fz, 6, 0.2, 0.5, 0.2, 0);
            }
        }

        if (faz % 5 === 0)
        {
            komut(p, "effect " + SELF + " minecraft:resistance 2 4 true");
        }

        parc(w, "portal", pos.x, pos.y + 1, pos.z, 10, 0.4, 0.8, 0.4, 0.4);
        parc(w, "enchantmenttable", pos.x, pos.y + 1, pos.z, 6, 0.5, 0.9, 0.5, 0.2);

        if (faz === DONGU_SURE - 1)
        {
            ses(w, "entity.generic.explode", pos.x, pos.y, pos.z, 3, 1.3);
            parc(w, "explode", pos.x, pos.y + 1, pos.z, 30, 1.5, 1, 1.5, 0.3);
            etki(w, p, pos.x, pos.y + 1, pos.z, 4, 8, 1.2);
        }

        n++;

        if (n < TOPLAM)
        {
            ctx.scheduleScript(1, dongu);
        }
        else
        {
            var s2 = p.getPosition();

            ses(w, "entity.generic.explode", s2.x, s2.y, s2.z, 8, 0.6);
            ses(w, "entity.lightning.thunder", s2.x, s2.y, s2.z, 8, 1.2);
            parc(w, "hugeexplosion", s2.x, s2.y + 1, s2.z, 1, 0, 0, 0, 0);

            for (var k = 1; k <= 4; k++)
            {
                for (var j = 0; j < 16; j++)
                {
                    var ac = j * Math.PI / 8;

                    parc(w, "explode", s2.x + Math.cos(ac) * k * 2.5, s2.y + 0.5, s2.z + Math.sin(ac) * k * 2.5, 1, 0, 0, 0, 0);
                    parc(w, "portal", s2.x + Math.cos(ac) * k * 2.5, s2.y + 1, s2.z + Math.sin(ac) * k * 2.5, 6, 0.2, 0.5, 0.2, 0.3);
                }
            }

            etki(w, p, s2.x, s2.y + 1, s2.z, 10, 45, 3.5);
            kur(w, s2.x, s2.y - 1, s2.z, 4, kayit);
            geriKoy(ctx, kayit);

            d.setNumber("pd_aktif", 0);
            p.send("Phantom Desync: yeniden senkronize oldun.");
        }
    }

    c.scheduleScript(1, dongu);
}

// Komut: /mp script exec OyuncuAdi PhantomDesync.js main