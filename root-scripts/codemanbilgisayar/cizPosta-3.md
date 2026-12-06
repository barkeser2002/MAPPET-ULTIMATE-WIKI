# codemanbilgisayar.js — cizPosta() (satır 1935)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](cizPosta-2.md) · [sonraki](cizPosta-4.md)

```javascript
        var kisi = (m.kutu === "giden" || m.kutu === "taslak") ? (m.kime || "(alici yok)") : m.kim;
        var av = S - 8;
        var ny = yy + R((S - 20) / 2) + 1, ky = ny + 10;
        avatar(A, rx + 6, yy + 3, av, m.kutu === "taslak" ? "?" : kisi);
        var tx = rx + 10 + av;
        var zaman = tsKisa(m.ts, ay.saat24);
        var sagW = gen(zaman) + 4;
        var isaret = "";
        if (m.yildiz) isaret += "*";
        A.tk((m.kutu === "giden" ? "> " : "") + kisi, tx, ny, LW - (tx - rx) - sagW - 6, okunmadi ? t.yazi : acik(t.soluk, 0.2), 0);
        A.t(zaman, rx + LW - 5, ny, okunmadi ? t.vurgu2 : t.soluk, 1);
        var ikonW = 0;
        if (m.kargo) ikonW += 10;
        if (m.ek) ikonW += 10;
        if (m.yildiz) ikonW += 8;
        if (m.onem) ikonW += 6;
        if (m.kutu === "giden" && alindiSay(m) > 0) ikonW += 14;
        A.tk(m.konu, tx, ky, LW - (tx - rx) - ikonW - 6, okunmadi ? t.yazi : t.soluk, 0);
        var ix = rx + LW - 8;
        if (m.kutu === "giden" && alindiSay(m) > 0) {
            var tik = alindiSay(m) >= aliciSay(m) ? "vv" : "v";
            A.t(tik, rx + LW - 5, ky, t.iyi, 1);
            ix -= gen(tik) + 2;
        }
        if (m.yildiz) { A.t("*", ix, ky, t.uyari, 0.5); ix -= 8; }
        if (m.ek) { A.r(ix - 3, ky, 6, 8, t.soluk); A.r(ix - 2, ky + 1, 4, 1, t.pan2); ix -= 10; }
        if (m.kargo) { A.r(ix - 4, ky + 1, 8, 6, m.kargo.alindi ? t.soluk : t.uyari); A.r(ix - 4, ky + 3, 8, 1, 0x66000000); ix -= 10; }
        if (m.onem) A.t("!", ix, ky, t.kotu, 0.5);
        A.hov(rx + 2, yy, LW - 4, S - 1, 0x14ffffff);
        A.hit(rx + 2, yy, LW - 4, S - 1, "posta_ac:" + m.id);
    }
    // sayfa
    var fy = y0 + H - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1) + "  (" + liste.length + ")", rx + 6, fy + 4, t.soluk, 0);
```
