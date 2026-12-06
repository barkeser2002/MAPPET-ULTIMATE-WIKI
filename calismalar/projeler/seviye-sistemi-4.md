# Proje P4: Seviye sistemi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](seviye-sistemi-3.md) · [sonraki](seviye-sistemi-5.md)

## Adım 5: ilerleme paneli

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pr = profilOku(p), hedef = gerekli(pr.seviye), W = 180;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rx(0.5, -90).ry(0.5, -40).wh(W, 10);

    g.rect(0, 0, W, 10, 0xff222222);
    g.rect(0, 0, Math.floor(Math.min(1, pr.xp / hedef) * W), 10, 0xff44cc66);

    ui.label("§6Seviye " + pr.seviye).rx(0.5, -90).ry(0.5, -60).wh(W, 14).labelAnchor(0.5, 0.5);
    ui.label(pr.xp + " / " + hedef + " XP").rx(0.5, -90).ry(0.5, -26).wh(W, 12).labelAnchor(0.5, 0.5);

    var tablo = tabloOku(c), satirlar = [];

    for (var i = 0; i < tablo.length && i < 5; i++)
    {
        satirlar.push((i + 1) + ". " + tablo[i].ad + " - seviye " + tablo[i].seviye);
    }

    if (satirlar.length === 0) satirlar.push("(henüz kimse yok)");

    ui.stringList(satirlar).rx(0.5, -90).ry(0.5, -8).wh(W, 70);
    ui.button("Kapat").id("kapat").rx(0.5, -90).ry(0.5, 68).wh(W, 20);
    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx && !ctx.isClosed() && String(ctx.getLast()) === "kapat") p.closeUI();
}
```

Çubuğun dolu kısmı `xp / hedef` oranıdır; `Math.min(1, ...)` en yüksek seviyede taşmayı önler.

## Bağlama

- `olum`: sunucu ayarlarında `entity_death` tetikleyicisine, fonksiyon adı `olum`.
- `main`: bir eşyaya ya da sohbet komutuna ([O4](../orta/ev-komutu.md)).
- Başka scriptlerden XP vermek için `xpVer` aynı dosyada ya da kütüphanede olmalı.
