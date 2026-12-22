# Çalışma İ8: Olay kaydı ve sayfalı liste

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](olay-kaydi-2.md) · [sonraki](olay-kaydi-4.md)

```javascript
function ac(c, p, sayfa)
{
    var t = oku(c).reverse();
    var son = Math.max(0, Math.ceil(t.length / SAYFA) - 1);

    sayfa = Math.max(0, Math.min(son, sayfa));
    p.getStates().setNumber("kayit_sayfa", sayfa);

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lOlay kaydı  §7" + (sayfa + 1) + "/" + (son + 1)).rx(0.5, -140).ry(0.5, -92).wh(280, 14);

    if (t.length === 0) ui.label("§7Kayıt yok.").rx(0.5, -140).ry(0.5, -70).wh(280, 14);

    for (var i = 0; i < SAYFA; i++)
    {
        var k = t[sayfa * SAYFA + i];

        if (!k) break;

        ui.label("§8" + sureYaz(Date.now() - k.an) + " önce §e" + k.tur + " §f" + k.metin)
            .rx(0.5, -140).ry(0.5, -70 + i * 16).wh(280, 14);
    }

    ui.button("Önceki").id("onceki").rx(0.5, -140).ry(0.5, 66).wh(90, 20).enabled(sayfa > 0);
    ui.button("Yenile").id("yenile").rx(0.5, -45).ry(0.5, 66).wh(90, 20);
    ui.button("Sonraki").id("sonraki").rx(0.5, 50).ry(0.5, 66).wh(90, 20).enabled(sayfa < son);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var sayfa = p.getStates().getNumber("kayit_sayfa");
    var son = String(ctx.getLast());

    if (son === "onceki") ac(c, p, sayfa - 1);
    else if (son === "sonraki") ac(c, p, sayfa + 1);
    else if (son === "yenile") ac(c, p, 0);
}
```
