# Örnek: Şifa çemberi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sifa-cemberi.md) · [sonraki](sifa-cemberi-3.md)

```javascript
function dongu(c, ad, m, tick)
{
    var w = c.getWorld();

    if (tick >= AYAR.sure * 20)
    {
        ses(w, "block.fire.extinguish", m, 0.4, 1.6);
        return;
    }

    ciz(w, m, tick);

    if (tick % 20 === 0) uygula(c, w, m, ad);

    c.scheduleScript(3, function (ctx) { dongu(ctx, ad, m, tick + 4); });
}

function ciz(w, m, tick)
{
    var yer = { x: m.x, y: m.y + 0.15, z: m.z };

    halka(w, YESIL, yer, AYAR.yaricap, 40, tick * 0.02);
    halka(w, ALTIN, yer, AYAR.yaricap * 0.55, 5, -tick * 0.04);

    // rastgele yerlerden yükselen ışıklar
    for (var i = 0; i < 3; i++)
    {
        var a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * AYAR.yaricap;

        fx(w, "happyVillager", { x: m.x + Math.cos(a) * r, y: m.y + 0.3 + Math.random(), z: m.z + Math.sin(a) * r }, 1, 0, 0);
    }
}

function uygula(c, w, m, ad)
{
    var sahip = c.getServer().getPlayer(ad);
    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e.isLivingBase() || e.getHp() <= 0) continue;

        if (e.isPlayer())
        {
            if (e.getHp() >= e.getMaxHp()) continue;

            e.setHp(Math.min(e.getMaxHp(), e.getHp() + AYAR.can));
            fx(w, "heart", { x: e.getPosition().x, y: e.getPosition().y + 2.1, z: e.getPosition().z }, 1, 0.2, 0);
        }
        else if (sahip && OLUMSUZ.indexOf(String(e.getEntityId())) !== -1)
        {
            e.damageAs(sahip, AYAR.kutsal);
            fx(w, "flame", govde(e), 6, 0.3, 0.03);
        }
    }
}
```
