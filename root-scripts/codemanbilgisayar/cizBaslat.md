# codemanbilgisayar.js — cizBaslat() (satır 1718)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  OVERLAY'LER: baslat, bildirim, sag tik menusu, modal, toast
// =====================================================================
function cizBaslat(O, p, st, L, t) {
    var w = Math.min(250, L.W - 20), sat = Math.ceil(UYGULAMALAR.length / 2);
    var h = 40 + sat * 22 + 30;
    var x = R((L.W - w) / 2) - (L.W > 520 ? R(L.W * 0.18) : 0), y = L.H - L.DK - h - 2;
    if (x < 6) x = 6;
    O.sh(x, y, w, h, 8);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, alfa(t.pan, 0xf6));
    O.hit(x, y, w, h, "yok");
    // kullanici
    var ad = pName(p);
    O.yr(x + 8, y + 7, 24, 24, avatarRenk(ad));
    O.t(ad.charAt(0).toUpperCase(), x + 20, y + 15, 0xffffffff, 0.5);
    O.tk(ad, x + 38, y + 9, w - 46, t.yazi, 0);
    O.t("AthenaBook Pro  -  v" + CONFIG.surum, x + 38, y + 20, t.soluk, 0);
    O.ayrac(x + 6, y + 36, w - 12, t);
    var cw = R((w - 16) / 2);
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var a = UYGULAMALAR[i];
        var ix = x + 8 + (i % 2) * cw, iy = y + 40 + Math.floor(i / 2) * 22;
        O.gr(ix + 2, iy + 2, 16, 16, a.r1, a.r2);
        O.i(a.ikon, ix + 10, iy + 10, 0xffffffff);
        O.tk(a.ad, ix + 22, iy + 6, cw - 26, t.yazi, 0);
        O.hov(ix, iy, cw - 2, 20, 0x1affffff);
        O.hit(ix, iy, cw - 2, 20, "app:" + a.id);
    }
    var by = y + h - 24;
    O.ayrac(x + 6, by - 4, w - 12, t);
    O.btn(x + 8, by, 80, 18, "app:ayar", "Ayarlar", t, { ikon: "gear" });
    O.btn(x + w - 88, by, 80, 18, "kapat", "Kapat", t, { tip: "tehlike", ikon: "close" });
}
```
