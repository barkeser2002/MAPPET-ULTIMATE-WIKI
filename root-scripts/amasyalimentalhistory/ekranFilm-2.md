# amasyalimentalhistory.js — ekranFilm() (satır 1557)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranFilm.md) · [sonraki](ekranFilm-3.md)

```javascript
    if (n === 0)
    {
        yazi(B, filtre === "ara" ? "§7'" + ara + "' için sonuç yok." : "§7Bu filtrede gösterilecek kare yok.", CX + 104, 60, 250, 30);
    }
    else
    {
        var s = kareler[idx];
        var kk = KAT[s.k] || KAT.rp;
        var flas = (Math.floor(simdi() / 1000) % 2 === 0) ? "§c● " : "§4● ";

        B.g.rect(CX + 102, 44, 58, 12, argb(kk.renk, 255));
        B.g.text(kk.ad, CX + 107, 46, argb(0x0a0814, 255));

        etiket(B, "§7KARE §f" + (idx + 1) + "§7/§f" + n + "  §8" + kisalt(s.zaman, 22), CX + 166, 44, 190, C_YAZI);
        etiket(B, flas + "§7REC", CX + 318, 44, 40, C_YAZI);

        yazi(B, "§6" + kisalt(s.baslik, 44), CX + 102, 62, 254, 12);
        yazi(B, "§f" + kisalt(s.yazi, 330) + (s.konum ? "\n\n§8Konum: " + sayi(s.konum.x, 0) + ", " + sayi(s.konum.y, 0) + ", " + sayi(s.konum.z, 0) + " (" + dimAdi(s.konum.d) + ")" : ""), CX + 102, 78, 254, 100);
    }

    // tarama çizgileri (yazının üstüne)
    var ust = B.ui.graphics();

    yer(ust, CX, 36, CW, 150);

    for (var yy = 0; yy < 150; yy += 3) ust.rect(0, yy, CW, 1, argb(0, 38));

    // zaman şeridi
    B.g.rect(CX, 188, CW, 12, argb(0x0a0714, 255));
    seritCiz(B, kareler, idx, CX + 2, 191, CW - 4, 6);

    // kontroller - satır 1
    var oyn = Number(st.getNumber("mh_oyna")) === 1;
    var hiz = Number(st.getNumber("mh_hiz")) || 0;
```
