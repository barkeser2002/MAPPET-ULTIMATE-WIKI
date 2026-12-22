# Örnek: Meteor yağmuru

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](meteor-yagmuru.md) · [sonraki](meteor-yagmuru-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var iz = p.rayTraceBlock(AYAR.menzil);

    if (!iz || !iz.isBlock())
    {
        p.sendActionBar("§cBir bloğa bakmalısın (en çok " + AYAR.menzil + " blok)");
        return;
    }

    if (!hazirMi(p, "meteor_bekleme", AYAR.bekleme)) return;

    var b = iz.getBlock(), merkez = { x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 };

    ses(p.getWorld(), "entity.enderdragon.growl", merkez, 3, 0.5);

    for (var i = 0; i < AYAR.adet; i++) planla(c, String(p.getName()), merkez, i);
}

function planla(c, ad, merkez, i)
{
    c.scheduleScript(1 + i * AYAR.aralik, function (ctx)
    {
        // ilk meteor tam merkeze, diğerleri alanın içine rastgele
        var a = Math.random() * Math.PI * 2, r = i === 0 ? 0 : Math.sqrt(Math.random()) * AYAR.alan;
        var x = merkez.x + Math.cos(a) * r, z = merkez.z + Math.sin(a) * r;

        dus(ctx, ad, { x: x, y: zeminBul(ctx.getWorld(), x, merkez.y, z), z: z }, a, 0);
    });
}

function dus(c, ad, yer, aci, tick)
{
    var w = c.getWorld(), oran = tick / AYAR.uyari;

    if (tick >= AYAR.uyari)
    {
        carp(c, ad, w, yer);
        return;
    }

    // daralan uyarı halkası
    if (tick % 3 === 0) halka(w, KIRMIZI, { x: yer.x, y: yer.y + 0.15, z: yer.z }, AYAR.yaricap * (1 - oran * 0.7), 20, tick * 0.1);

    // meteor uyarının son yarısında görünür ve eğik iner
    if (oran >= 0.5) kayacCiz(w, yer, aci, (1 - oran) * 2);

    if (tick === Math.floor(AYAR.uyari / 2)) ses(w, "entity.ghast.shoot", yer, 2, 0.6);

    c.scheduleScript(0, function (ctx) { dus(ctx, ad, yer, aci, tick + 1); });
}
```
