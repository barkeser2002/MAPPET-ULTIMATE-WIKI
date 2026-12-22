# Örnek: Günlük görev panosu

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](gunluk-gorev-panosu-3.md) · [sonraki](gunluk-gorev-panosu-5.md)

## Kod (devamı)

```javascript
function ac(c, p)
{
    var st = kayit(p);
    var liste = bugunkuler();
    var ui = mappet.createUI(c, "handler").background();
    var yuk = 40 + liste.length * 40;
    var ust = -Math.floor(yuk / 2);
    var g = ui.graphics();

    g.rx(0.5, -130).ry(0.5, ust).wh(260, yuk);
    g.rect(0, 0, 260, yuk, 0xee3a2a1a);
    g.text("§6§lGÜNLÜK İLANLAR", 130, 12, 0xffffff, 0.5, 0.5);

    for (var i = 0; i < liste.length; i++)
    {
        var y = 28 + i * 40;
        var n = Math.min(liste[i].adet, st.getNumber("pano." + i + ".sayi"));
        var alindi = st.getNumber("pano." + i + ".alindi") === 1;

        g.rect(8, y, 244, 34, 0x55000000);
        g.text(liste[i].yazi, 14, y + 5, 0xffe8c8);
        g.rect(14, y + 20, 150, 6, 0xff1c140c);
        g.rect(14, y + 20, Math.floor(150 * n / liste[i].adet), 6, alindi ? 0xff777777 : 0xff66bb6a);
        g.text(n + "/" + liste[i].adet, 170, y + 19, 0xcccccc);

        ui.button(alindi ? "Alındı" : "Ödül").id("al_" + i)
            .rx(0.5, 72).ry(0.5, ust + y + 7).wh(44, 20).enabled(!alindi && n >= liste[i].adet);
    }

    p.openUI(ui, true);
}
```
