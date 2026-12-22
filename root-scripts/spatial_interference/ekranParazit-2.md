# spatial_interference.js — ekranParazit() (satır 996)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranParazit.md)

```javascript
        if (i + 1 < n) sonra(c, kareTick, function () { kare(i + 1); });
        else sonra(c, kareTick, kapat);
    }

    kare(0);

    // Yedek kapatıcı: hiçbir durumda ekran açık kalmasın
    sonra(c, (n + 3) * kareTick + 6, function ()
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no || Number(mappet.get("si_ui_" + ad)) === 0) return;

        try { pp.closeUI(); } catch (e2) {}

        mappet.set("si_ui_" + ad, "0");

        if (geriPanel === true) panelAc(c);
    });
}
```
