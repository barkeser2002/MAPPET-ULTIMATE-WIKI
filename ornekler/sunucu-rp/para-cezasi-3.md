# Örnek: Para cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](para-cezasi-2.md) · [sonraki](para-cezasi-4.md)

## Kod (devam)

```javascript
function yazHandler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !polis(p)) return;

    var t = TARIFE[parseInt(String(ctx.getLast()).split("_")[1], 10)], anahtar = "ceza.hedef." + p.getUniqueId(), uuid = mappet.get(anahtar);

    if (!t || !uuid) return;

    mappet.set(anahtar, null);                                     // çift tık iki ceza yazmasın
    p.closeUI();

    var h = c.getServer().getEntity(String(uuid));

    if (!h) { p.send("§cOyuncu çıkmış."); return; }

    var l = oku(h), son = l[l.length - 1];

    if (l.length >= EN_COK) { p.send("§cBu oyuncunun ödenmemiş " + EN_COK + " cezası var."); return; }

    // an aynı zamanda kimliktir: aynı anda yazılan iki ceza çakışmasın
    l.push({ an: Math.max(Date.now(), son ? son.an + 1 : 0), ad: t.ad, tutar: t.tutar, polis: String(p.getName()) });
    yaz(h, l);
    p.send("§aCeza yazıldı: " + t.ad);
    h.send("§c" + p.getName() + " ceza yazdı: §f" + t.ad + " §c" + t.tutar + " TL §7(ödemek için §f!cezalar§7)");
}

function odemeMenusu(c, p)
{
    var l = oku(p), ui = mappet.createUI(c, "odeHandler").background();

    ui.label("§6§lCEZALARIM §7" + (l.length ? l.length : "yok")).rx(0.5, -120).ry(0.5, -90).wh(240, 14);

    for (var i = 0; i < Math.min(l.length, 6); i++)
    {
        ui.label("§f" + l[i].ad + " §c" + borc(l[i]) + " TL").rx(0.5, -120).ry(0.5, -64 + i * 24).wh(160, 14);
        ui.button("Öde").id("ode_" + l[i].an).rx(0.5, 60).ry(0.5, -70 + i * 24).wh(60, 20);
    }

    p.openUI(ui);
}
```
