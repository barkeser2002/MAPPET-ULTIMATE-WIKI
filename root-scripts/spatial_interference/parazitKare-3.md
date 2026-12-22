# spatial_interference.js — parazitKare() (satır 874)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](parazitKare-2.md)

```javascript
        for (k = 0; k < 8; k++)
        {
            g = ui.graphics();
            g.rx(r()).ry(r()).wh(10 + Math.floor(r() * 40), 1 + Math.floor(r() * 3));
            g.rect(argb(0x70 * a, renkler[Math.floor(r() * renkler.length)]));
        }
    }
    else
    {
        var sutun = 10 + Math.round(L * 2);
        var harf = "01ABCDEF#@%&*<>/|";

        for (k = 0; k < sutun; k++)
        {
            var uzun = 6 + Math.floor(r() * 8);
            var metin = "";

            for (var j = 0; j < uzun; j++) metin += harf.charAt(Math.floor(r() * harf.length)) + (j < uzun - 1 ? "\n" : "");

            var t = ui.text(metin);

            t.rx(k / sutun + r() * 0.02).ry(r() * 0.35).wh(10, uzun * 9);
            t.color(0x2BFF7A, false);
        }
    }
}
```
