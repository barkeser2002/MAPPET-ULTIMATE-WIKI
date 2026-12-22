# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](gorev-motoru-5.md) · [sonraki](gorev-motoru-7.md)

## Kod (devamı)

```javascript
function gunluk(c, p)
{
    var a = aktif(p), y = 26;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics();

    g.rx(0.5, -130).ry(0.5, -90).wh(260, 180);
    g.rect(0, 0, 260, 180, 0xe8141a22);
    g.text("§6§lGörev günlüğü", 10, 8, 0xffffff);

    for (var id in a)
    {
        if (!GOREVLER[id] || y > 140) continue;

        g.text("§e" + GOREVLER[id].ad, 10, y, 0xffffff);
        ui.button("Bırak").id("birak_" + id).rx(0.5, 80).ry(0.5, -90 + y - 3).wh(42, 14);
        y += 12;

        var h = GOREVLER[id].hedefler;

        for (var i = 0; i < h.length; i++)
        {
            var n = ilerleme(p, h[i], a[id][i] || 0), top = h[i].adet || 1;

            g.text((n >= top ? "§a✔ " : "§7• ") + h[i].yazi + " " + n + "/" + top, 16, y, 0xffffff);
            y += 11;
        }

        y += 5;
    }

    if (y === 26) g.text("Aktif görevin yok.", 10, 30, 0x888888);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), a = aktif(p), id;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("al_") === 0)
    {
        id = son.substring(3);

        if (!GOREVLER.hasOwnProperty(id) || !alinabilir(p, id)) return;

        a[id] = GOREVLER[id].hedefler.map(function () { return 0; });
        yaz(p, a);
        p.closeUI();
        p.send("§e✎ Yeni görev: §f" + GOREVLER[id].ad + " §8(günlük: .gorev)");
    }
    else if (son.indexOf("birak_") === 0 && a[son.substring(6)])
    {
        delete a[son.substring(6)];
        yaz(p, a);
        gunluk(c, p);
    }
}

/* Envanter */
```
