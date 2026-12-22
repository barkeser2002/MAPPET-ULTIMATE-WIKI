# Örnek: Market menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](market-menusu.md) · [sonraki](market-menusu-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var adlar = URUNLER.map(function (u)
    {
        return u.ad + "  §7al: " + (u.al || "-") + "  sat: " + (u.sat || "-");
    });

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lMARKET").rx(0.5, -150).ry(0.5, -100).wh(120, 14);
    ui.label(bakiye(p)).id("bakiye").rx(0.5, 20).ry(0.5, -100).wh(130, 14);
    ui.stringList(adlar, 0).id("urun").background(0x88000000).rx(0.5, -150).ry(0.5, -80).wh(300, 110);

    ui.button("1 al").id("al_1").rx(0.5, -150).ry(0.5, 38).wh(72, 20);
    ui.button("16 al").id("al_16").rx(0.5, -74).ry(0.5, 38).wh(72, 20);
    ui.button("1 sat").id("sat_1").rx(0.5, 2).ry(0.5, 38).wh(72, 20);
    ui.button("Hepsini sat").id("sat_hepsi").rx(0.5, 78).ry(0.5, 38).wh(72, 20);
    ui.label("§7Bir ürün seç.").id("not").rx(0.5, -150).ry(0.5, 66).wh(300, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var u = URUNLER[ctx.getData().getInt("urun.index")];

    if (!u || (son.indexOf("al_") !== 0 && son.indexOf("sat_") !== 0)) return;

    var not = son === "al_1" ? al(p, u, 1)
        : son === "al_16" ? al(p, u, 16)
        : son === "sat_1" ? sat(p, u, 1)
        : sat(p, u, say(p, u));

    ctx.get("bakiye").label(bakiye(p));
    ctx.get("not").label(not);
}

function bakiye(p)
{
    return "§7Paran: §a" + Math.floor(p.getStates().getNumber(PARA)) + " TL";
}
```
