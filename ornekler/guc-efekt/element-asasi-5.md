# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](element-asasi-4.md) · [sonraki](element-asasi-6.md)

```javascript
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
```
