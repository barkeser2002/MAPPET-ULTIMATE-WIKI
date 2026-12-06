# codemanbilgisayar.js — cizMasaustu() (satır 1615)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizMasaustu-2.md)

```javascript
        } else A.t("Henuz haber yok", wx + 12, wy + 18, t.soluk, 0);
        A.hov(wx, wy, wW, hH, 0x12ffffff);
        A.hit(wx, wy, wW, hH, "app:haber");
        wy += hH + 6;
    }
    // cevrimici
    if (wy + 22 < alt) {
        var ol = oyuncuListesi();
        A.yr(wx, wy, wW, 20, alfa(t.bg, 0x99));
        A.r(wx + 7, wy + 8, 4, 4, t.iyi);
        var adlar = [];
        for (var o = 0; o < ol.length && o < 4; o++) adlar.push(pName(ol[o]));
        A.tk(ol.length + " cevrimici: " + adlar.join(", "), wx + 15, wy + 6, wW - 20, t.soluk, 0);
        A.hit(wx, wy, wW, 20, "posta_rehber");
        A.hov(wx, wy, wW, 20, 0x12ffffff);
    }
    if (ay.ilk) {
        // ilk acilis ipucu
        var ix = 10, iy = alt - 18;
        A.yr(ix, iy, Math.min(alanW, 260), 16, alfa(t.vurgu, 0xaa));
        A.tk("Ipucu: masaustune sag tikla -> hizli menu", ix + 6, iy + 4, Math.min(alanW, 260) - 10, 0xffffffff, 0);
    }
}
```
