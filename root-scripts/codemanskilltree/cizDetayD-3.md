# codemanskilltree.js — cizDetayD() (satır 1336)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizDetayD-2.md)

```javascript
            resimM(g, "ui/elmas", cx2, cy2, ikS - 2, 0xff140a0c);
            resimM(g, "ikon/" + sn.gl, cx2, cy2, 9, renkA(scol, 255, sa ? 1 : 0.6));
        }
        if (sk.length === 1 && ic > ikS + 30) yaz(g, kirpMetin(sk[0].ad, ic - ikS - 8), X + 6 + ikS + 6, y + 4, TEMA.soluk);
        y += ikS + 2;
    }

    // maliyet satiri
    var by = L.acBtn.y - 15, yeter = v.puan >= n.mal;
    g.gradient(X + 6, by, ic, 12, acik ? 0xc0153a1f : (yeter ? 0xc01f3a1c : 0xc03a1216), 0x40000000, true);
    resim(g, "ikon/drop", X + 8, by + 1, 10, 10, renkA(TEMA.kan, 255, 1.2));
    yaz(g, "MALIYET " + n.mal, X + 20, by + 2, TEMA.beyaz);
    yaz(g, "SENDE " + v.puan, X + W - 10, by + 2, yeter || acik ? TEMA.yesil : TEMA.parlak, 1);

    // AC plakasi (buton gorunmez, yazi burada)
    var B = L.acBtn, et, aktif = false;
    if (acik) et = "MUHUR ACIK";
    else if (!gerekTamam(n, v)) et = "KILITLI";
    else if (v.puan < n.mal) et = "PUAN YETMIYOR";
    else { et = "AC  (" + n.mal + " PUAN)"; aktif = true; }
    if (aktif) resim(g, "ui/parilti", B.x - 4, B.y - 7, B.w + 8, B.h + 14, 0x60e8ba62);
    resim(g, "ui/buton", B.x, B.y, B.w, B.h, aktif ? 0xffe8ba62 : (acik ? 0xff4fa86a : 0xff6a585a));
    if (!(aktif && CFG.acNabiz)) yaz(g, et, B.x + B.w / 2, B.y + R((B.h - 8) / 2), aktif ? TEMA.altin2 : (acik ? TEMA.yesil : TEMA.silik), 0.5);
}
```
