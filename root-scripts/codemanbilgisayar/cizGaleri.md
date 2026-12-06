# codemanbilgisayar.js — cizGaleri() (satır 2670)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizGaleri-2.md)

```javascript
// =====================================================================
//  GALERI
// =====================================================================
function cizGaleri(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var gal = galeriAl(p);
    var secili = galeriBul(gal, st.gsec);
    var tek = W < 430;
    var DW = tek ? 0 : clamp(R(W * 0.36), 150, 260);
    if (tek && secili) { cizGaleriDetay(A, p, st, L, t, x0, y0, W, H, secili, true); return; }
    var gw = W - DW - (DW ? 5 : 0);
    A.yr(x0, y0, gw, H, t.pan2);
    A.i("image", x0 + 11, y0 + 10, t.vurgu2);
    A.t("Galeri", x0 + 20, y0 + 6, t.yazi, 0);
    A.t(gal.length + "/" + CONFIG.maxGaleri, x0 + 60, y0 + 6, t.soluk, 0);
    A.btn(x0 + gw - 70, y0 + 3, 66, 15, "app:cizim", "Yeni cizim", t, { tip: "ana", ikon: "add" });
    var kw = L.kucuk ? 78 : 96;
    var kh = R(kw * CONFIG.tuvalH / CONFIG.tuvalW) + 16;
    var kol = Math.max(1, Math.floor((gw - 8) / (kw + 6)));
    var sat = Math.max(1, Math.floor((H - 22 - 18) / (kh + 6)));
    var per = kol * sat;
    var maxS = Math.max(0, Math.ceil(gal.length / per) - 1);
    var sayfa = Math.min(st.gsayfa || 0, maxS);
    var ox = x0 + R((gw - kol * (kw + 6) + 6) / 2);
    if (!gal.length) {
        A.i("image", x0 + gw / 2, y0 + H / 2 - 10, t.cizgi);
        A.t("Henuz cizim yok", x0 + gw / 2, y0 + H / 2 + 4, t.soluk, 0.5);
    }
    for (var i = 0; i < per; i++) {
        var idx = sayfa * per + i;
        if (idx >= gal.length) break;
        var g = gal[idx];
        var gx = ox + (i % kol) * (kw + 6), gy = y0 + 22 + Math.floor(i / kol) * (kh + 6);
        var sec = secili && secili.id === g.id;
        A.yr(gx, gy, kw, kh, sec ? t.vurgu : t.cizgi);
        A.yr(gx + 1, gy + 1, kw - 2, kh - 2, t.pan3);
```
