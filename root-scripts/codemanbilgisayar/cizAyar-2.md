# codemanbilgisayar.js — cizAyar() (satır 2887)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](cizAyar.md) · [sonraki](cizAyar-3.md)

```javascript
        for (var k = 0; k < TEMALAR.length; k++) {
            var tm = TEMALAR[k], tx = x + 8 + (k % 4) * (tw + 4), ty = cy + Math.floor(k / 4) * (th + 4);
            A.yr(tx, ty, tw, th, ay.tema === k ? tm.vurgu2 : tm.cizgi);
            A.yr(tx + 1, ty + 1, tw - 2, th - 2, tm.pan);
            A.r(tx + 4, ty + 4, 8, 8, tm.vurgu); A.r(tx + 13, ty + 4, 8, 8, tm.vurgu2); A.r(tx + 22, ty + 4, 8, 8, tm.pan3);
            A.tk(tm.ad, tx + 4, ty + 15, tw - 8, tm.yazi, 0);
            A.hov(tx, ty, tw, th, 0x20ffffff);
            A.hit(tx, ty, tw, th, "ayar_tema:" + k);
        }
        cy += Math.ceil(TEMALAR.length / 4) * (th + 4) + 6;
        baslik("DUVAR KAGIDI");
        var dw = Math.floor((w - 16 - 2 * 4) / 3), dh = Math.min(40, Math.floor((y0 + H - cy - 8) / 2) - 4);
        for (var d = 0; d < DUVARLAR.length; d++) {
            var dv = DUVARLAR[d], dx = x + 8 + (d % 3) * (dw + 4), dy = cy + Math.floor(d / 3) * (dh + 4);
            A.yr(dx, dy, dw, dh, ay.duvar === d ? t.vurgu2 : t.cizgi);
            A.gr(dx + 1, dy + 1, dw - 2, dh - 2, dv.a, dv.b);
            A.r(dx + R(dw * 0.65), dy + R(dh * 0.25), R(dh * 0.3), R(dh * 0.3), alfa(dv.c, 0xcc));
            A.r(dx + 1, dy + dh - 12, dw - 2, 11, 0x88000000);
            A.tk(dv.ad, dx + 4, dy + dh - 10, dw - 8, 0xffffffff, 0);
            A.hov(dx, dy, dw, dh, 0x20ffffff);
            A.hit(dx, dy, dw, dh, "ayar_duvar:" + d);
        }
    } else if (st.ak === "posta") {
        baslik("IMZA");
        A.alan(x + 8, cy, w - 16, 30, t);
        A.tb("tb_imza", x + 10, cy + 1, w - 20, 28);
        cy += 34;
        satir("Otomatik yanit", "Sana yazanlara asagidaki metin gonderilir (6 saatte bir)", ay.oto, "ayar_ac:oto");
        A.alan(x + 8, cy, w - 16, 30, t);
```
