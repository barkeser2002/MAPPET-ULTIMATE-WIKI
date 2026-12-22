# spawn.js — atesAt() (satır 447)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 2) CEHENNEM ATESI
function atesAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "ates")) return false;

    var r;

    try { r = p.rayTrace(ayar.rng); } catch (err) { mesaj(p, "Hedef al\u0131namad\u0131."); return false; }

    var x, y, z;

    if (r.isEntity() && r.getEntity() !== null && r.getEntity() !== undefined)
    {
        var ep = r.getEntity().getPosition();

        x = ep.x; y = ep.y; z = ep.z;
    }
    else if (r.isBlock())
    {
        var hp = r.getHitPosition();

        x = hp.x; y = hp.y; z = hp.z;
    }
    else { mesaj(p, "Bir noktaya ya da hedefe bak (menzil " + ayar.rng + ")."); return false; }

    if (!ode(p, st, "ates", AYAR.maliyet.ates, ayar)) return false;

    var w = p.getWorld();

    kuyrugaEkle(p, {
        t: "hf", x: x, y: y, z: z, tt0: Number(w.getTotalTime()), dur: Math.round(ayar.asure * 20), R: AYAR.atesYaricap,
        dmg: AYAR.hasarAtes[ayar.dmg], seed: Math.floor(Math.random() * 9999), son: 0
    });

    ses(w, "minecraft:item.firecharge.use", x, y, z, 1.0, 0.5);
    ses(w, "minecraft:entity.generic.explode", x, y, z, 0.6, 0.6);
    ses(w, "minecraft:entity.blaze.ambient", x, y, z, 1.0, 0.5);
    mesaj(p, "Cehennem ate\u015fi yeryüzünü y\u0131rtt\u0131!");
    loopBaslat(c, p);

    return true;
}
```
