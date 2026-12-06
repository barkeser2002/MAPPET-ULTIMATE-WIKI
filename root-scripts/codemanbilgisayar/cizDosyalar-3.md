# codemanbilgisayar.js — cizDosyalar() (satır 2366)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizDosyalar-2.md)

```javascript
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var f = liste[idx], ry = ly0 + 3 + j * S;
        var sec = secili && secili.id === f.id;
        if (sec) A.yr(rx + 2, ry, LW - 4, S - 1, alfa(t.vurgu, 0x50));
        A.i(dosyaTurIkon(f.tur), rx + 11, ry + S / 2, dosyaTurRenk(f.tur));
        var meta = f.tur === "folder" ? String(dosyaCocuklar(arr, f.id).length) : boyutStr(dosyaBoyut(f));
        var mw = gen(meta) + 6;
        A.tk(f.ad, rx + 21, ry + R((S - 7) / 2), LW - 26 - mw, t.yazi, 0);
        A.t(meta, rx + LW - 5, ry + R((S - 7) / 2), t.soluk, 1);
        A.hov(rx + 2, ry, LW - 4, S - 1, 0x14ffffff);
        A.hit(rx + 2, ry, LW - 4, S - 1, "dosya_ac:" + f.id);
    }
    var fy = ly0 + lh0 - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1), rx + 6, fy + 4, t.soluk, 0);
    A.btn(rx + LW - 38, fy, 16, 14, "dosya_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "dosya_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (tek) return;
    cizDosyaDetay(A, p, st, L, t, rx + LW + 5, ly0, rw - LW - 5, lh0, secili, arr, false);
}
```
