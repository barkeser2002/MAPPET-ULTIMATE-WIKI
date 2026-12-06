# codemanbilgisayar.js — cizBildirimMerkezi() (satır 1761)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizBildirimMerkezi.md)

```javascript
        for (var b = 0; b < ho.length && b < 3 && cy + 14 < alt; b++) {
            O.r(x + 8, cy + 1, 2, 9, kategoriRenk(ho[b].kategori));
            O.tk(ho[b].baslik, x + 14, cy + 2, w - 24, t.yazi, 0);
            O.hov(x + 6, cy, w - 12, 12, 0x18ffffff);
            O.hit(x + 6, cy, w - 12, 12, "haber_ac:" + ho[b].id);
            cy += 13;
        }
        if (!ho.length) { O.t("Yeni haber yok.", x + 12, cy, t.soluk, 0); cy += 12; }
    }
    cy += 3;
    if (cy + 26 < alt && gecmis.length) {
        baslik("Son olaylar", "refresh", t.soluk);
        for (var g = gecmis.length - 1; g >= 0 && cy + 11 < alt; g--) {
            O.tk(gecmis[g].m, x + 12, cy, w - 60, t.soluk, 0);
            O.t(sureStr(nowMs() - gecmis[g].ts), x + w - 10, cy, alfa(t.soluk, 0x99), 1);
            cy += 11;
        }
    }
}
```
