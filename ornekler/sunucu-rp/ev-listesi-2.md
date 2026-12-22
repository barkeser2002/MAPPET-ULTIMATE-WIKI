# Örnek: Ev listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ev-listesi.md) · [sonraki](ev-listesi-3.md)

## Kod (devam)

```javascript
function menuAc(c, p, not)
{
    var liste = evler(p), ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lEVLERİM §7" + liste.length + "/" + EN_COK_EV).rx(0.5, -120).ry(0.5, -90).wh(240, 14);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], y = -70 + i * 24;

        ui.label("§f" + e.ad + " §8(" + Math.floor(e.x) + ", " + Math.floor(e.z) + ")").rx(0.5, -120).ry(0.5, y + 6).wh(130, 14);
        ui.button("Git").id("git_" + e.ad).rx(0.5, 14).ry(0.5, y).wh(50, 20);
        ui.button("§cSil").id("sil_" + e.ad).rx(0.5, 70).ry(0.5, y).wh(50, 20);
    }

    var alt = -70 + EN_COK_EV * 24 + 8;

    ui.textbox("", 16).id("ad").tooltip("Yeni evin adı").rx(0.5, -120).ry(0.5, alt).wh(130, 20);
    ui.button("Buraya ekle").id("ekle").enabled(liste.length < EN_COK_EV).rx(0.5, 14).ry(0.5, alt).wh(106, 20);
    ui.label(not).rx(0.5, -120).ry(0.5, alt + 28).wh(240, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), liste = evler(p);
    var ev = liste.filter(function (e) { return e.ad === son.slice(4); })[0];      // "sil_Dağ evi" -> Dağ evi

    if (son === "ekle") menuAc(c, p, ekle(p, liste, String(ctx.getData().getString("ad")).trim()));
    else if (son.indexOf("sil_") === 0 && ev)
    {
        liste.splice(liste.indexOf(ev), 1);
        kaydet(p, liste);
        menuAc(c, p, "§7" + ev.ad + " silindi.");
    }
    else if (son.indexOf("git_") === 0 && ev) { p.closeUI(); git(c, p, ev); }
}
```
