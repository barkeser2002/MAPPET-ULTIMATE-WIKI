# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](element-asasi-5.md) · [sonraki](element-asasi-7.md)

```javascript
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
```
