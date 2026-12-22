# Örnek: Bumerang balta

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](bumerang-balta.md) · [sonraki](bumerang-balta-3.md)

```javascript
function uc(c, ad, b)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || b.tick > 120)         // sahibi çıktı ya da balta bir yere takıldı
    {
        delete HAVADA[ad];
        return;
    }

    var w = c.getWorld(), son;

    if (b.donuyor)
    {
        var el = govde(p), uz = uzaklik(el, b.m);

        if (uz < 1.5)
        {
            delete HAVADA[ad];
            p.sendActionBar("§aBalta elinde");
            ses(w, "entity.item.pickup", el, 0.8, 0.8);
            return;
        }

        son = ileri(b.m, { x: (el.x - b.m.x) / uz, y: (el.y - b.m.y) / uz, z: (el.z - b.m.z) / uz }, AYAR.hiz * 1.2);
    }
    else
    {
        son = ileri(b.m, b.yon, AYAR.hiz);

        if (b.tick >= AYAR.menzil || engel(w, b.m, son)) geriCevir(w, b);
        if (b.donuyor) son = b.m;
    }

    vur(w, p, b, son);
    ciz(w, son, b);

    b.m = son;
    b.tick++;

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, b); });
}

function geriCevir(w, b)
{
    b.donuyor = true;
    b.vurulan = {};             // dönüşte herkese yeniden vurabilir
    fx(w, "crit", b.m, 12, 0.2, 0.2);
    ses(w, "block.anvil.land", b.m, 0.5, 1.8);
}

function vur(w, p, b, son)
{
    var liste = yoldakiler(w, b.m, son, 0.8, p);

    for (var i = 0; i < liste.length; i++)
    {
        var kimlik = String(liste[i].getUniqueId());

        if (b.vurulan[kimlik]) continue;

        b.vurulan[kimlik] = true;
        liste[i].damageAs(p, AYAR.hasar);
        fx(w, "damageIndicator", govde(liste[i]), 6, 0.3, 0.1);

        if (b.donuyor) liste[i].applyPotion(mappet.getPotion("weakness"), AYAR.kanama * 20, 0, true);
    }
}
```
