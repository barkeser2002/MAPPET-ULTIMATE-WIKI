# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](donusum-sahnesi-3.md) · [sonraki](donusum-sahnesi-5.md)

```javascript
function patla(c, p, ad)
{
    var w = p.getWorld(), m = govde(p);

    FORM[ad].asama = "form";

    if (AYAR.morph)
    {
        if (!p.getStates().has("donusum_eski")) p.getStates().setString("donusum_eski", morphMetni(p) || "yok");

        morphTak(p, AYAR.morph);
    }

    fx(w, "hugeexplosion", m, 1, 0, 0);
    fx(w, "fireworksSpark", m, 60, 0.3, 0.4);
    ses(w, "entity.generic.explode", m, 2, 0.8);
    ses(w, "entity.enderdragon.growl", m, 1, 1.4);

    p.sendTitleDurations(0, 25, 10);
    p.sendTitle("§e§lÜST BİÇİM");

    canlilar(w, m, 6, p).forEach(function (e) { savur(e, m, 1.2, 0.5); });

    dalga(c, m, 0);
    form(c, ad, 0);
}

// Üç eksende genişleyen halkalar
function dalga(c, m, kare)
{
    var w = c.getWorld(), r = 1 + kare * 1.2, n = 16 + kare * 5;

    halka(w, AYAR.dis, m, r, n, 0);

    for (var i = 0; i < n; i++)
    {
        var a = i / n * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r;

        toz(w, { x: m.x + u, y: m.y + v, z: m.z }, AYAR.ic);
        toz(w, { x: m.x, y: m.y + v, z: m.z + u }, AYAR.ic);
    }

    if (kare < 5) c.scheduleScript(0, function (ctx) { dalga(ctx, m, kare + 1); });
}

// ---- 3. aşama: üst biçim ----
```
