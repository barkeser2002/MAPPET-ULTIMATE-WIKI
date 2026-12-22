# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](donusum-sahnesi-4.md) · [sonraki](donusum-sahnesi-6.md)

```javascript
function form(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad), f = FORM[ad];

    if (!p)
    {
        delete FORM[ad];        // çıktı; morph'u giris() geri verir
        return;
    }

    if (f.bitir || p.getHp() <= 0 || tick >= AYAR.sure * 20)
    {
        delete FORM[ad];
        geriDon(p);
        return;
    }

    aura(p.getWorld(), p.getPosition(), tick);

    if (tick % 20 === 0)
    {
        for (var i = 0; i < AYAR.gucler.length; i++)
        {
            p.applyPotion(mappet.getPotion(AYAR.gucler[i][0]), 50, AYAR.gucler[i][1], false);
        }

        p.sendActionBar("§6Üst biçim " + cubuk(1 - tick / (AYAR.sure * 20), 25, "§e"));
    }

    c.scheduleScript(1, function (ctx) { form(ctx, ad, tick + 2); });
}

// Yukarı doğru daralan alev: noktalar yükseldikçe merkeze yaklaşır
function aura(w, pos, tick)
{
    for (var i = 0; i < 7; i++)
    {
        var h = Math.random(), a = Math.random() * Math.PI * 2, r = 0.85 * (1 - h * h * 0.8);

        toz(w, { x: pos.x + Math.cos(a) * r, y: pos.y + h * 2.6, z: pos.z + Math.sin(a) * r }, h > 0.6 ? AYAR.ic : AYAR.dis);
    }

    if (tick % 30 === 0) ses(w, "block.fire.ambient", pos, 0.6, 0.8);
}

// ---- 4. aşama: geri dönüş ----

function geriDon(p)
{
    var sureTick = AYAR.yorgunluk * 20;

    morphGeriVer(p);

    for (var i = 0; i < AYAR.gucler.length; i++) p.removePotion(mappet.getPotion(AYAR.gucler[i][0]));

    p.applyPotion(mappet.getPotion("weakness"), sureTick, 1, true);
    p.applyPotion(mappet.getPotion("slowness"), sureTick, 0, true);

    fx(p.getWorld(), "cloud", govde(p), 25, 0.4, 0.05);
    ses(p.getWorld(), "block.fire.extinguish", p.getPosition(), 0.8, 0.8);
    p.sendActionBar("§7Güç tükendi");
}
```
