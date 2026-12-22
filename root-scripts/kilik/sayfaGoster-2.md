# kilik.js — sayfaGoster() (satır 412)

[← kilik.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sayfaGoster.md)

```javascript
    if (liste.length === 0)
    {
        var bos = ui.label("Henüz morf kaydı yok. Önce morph_kayit çalışmalı.");

        yer(bos, 10, 120, W - 20, 14);
        bos.color(0xB9B0DD);
        bos.labelAnchor(0.5, 0.5);
    }

    var bp = ui.button("<").id("pg_prev");

    yer(bp, 14, 280, 40, 18);
    bp.background(argb(0xFF, sayfa > 0 ? 0xFF6A1FB8 : 0xFF1A1A2A));

    var sy = ui.label(liste.length + " kişi  •  " + (sayfa + 1) + " / " + toplam);

    yer(sy, 60, 280, W - 120, 18);
    sy.color(0xB9B0DD);
    sy.labelAnchor(0.5, 0.5);

    var bn = ui.button(">").id("pg_next");

    yer(bn, W - 54, 280, 40, 18);
    bn.background(argb(0xFF, sayfa < toplam - 1 ? 0xFF6A1FB8 : 0xFF1A1A2A));

    p.openUI(ui, true);
}
```
