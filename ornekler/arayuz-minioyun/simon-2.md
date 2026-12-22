# Örnek: Simon

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](simon.md) · [sonraki](simon-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(180, 214).anchor(0.5).rect(0, 0, 180, 214, 0xf0171b24);
    ui.label("§lSIMON").rx(0.5, -80).ry(0.5, -98).wh(80, 14);
    ui.label("Rekor: " + p.getStates().getNumber("simon_rekor")).id("rekor").rx(0.5, 0).ry(0.5, -98).wh(80, 14)
        .labelAnchor(1, 0).color(0xaab2c4);

    for (var i = 0; i < 4; i++)
    {
        ui.button("").id("r_" + i).rx(0.5, i % 2 === 0 ? -80 : 2).ry(0.5, i < 2 ? -80 : 0).wh(78, 76).background(RENK[i]);
    }

    ui.button("Başla").id("basla").rx(0.5, -80).ry(0.5, 82).wh(160, 18).background(0x2f6fde);
    p.openUI(ui);
    yaz(String(p.getName()), { sira: [], yer: 0, evre: "bos", jeton: "" });
}

// Menü hâlâ açıksa bağlamını verir
function baglam(c, ad)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null;

    return ctx && !ctx.isClosed() && ctx.get("r_0") ? ctx : null;
}

function yeniTur(c, p, ctx, s)
{
    var ad = String(p.getName());

    s.sira.push(Math.floor(Math.random() * 4));
    s.yer = 0;
    s.evre = "izle";                         // gösterim sürerken basışlar sayılmaz
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("basla").label("İzle... " + s.sira.length);

    var jeton = s.jeton;

    c.scheduleScript(14, function (x) { goster(x, ad, 0, true, jeton); });
}
```
