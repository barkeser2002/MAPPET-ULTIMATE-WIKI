# codemanbilgisayar.js — cizDosyalar() (satır 2366)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizDosyalar-2.md)

```javascript
function cizDosyalar(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var arr = dosyalarAl(p);
    var SW = clamp(R(W * 0.2), 84, 118);
    // ---- kenar ----
    A.yr(x0, y0, SW, H, t.pan2);
    A.btn(x0 + 4, y0 + 4, SW - 8, L.BH + 2, "dosya_yeni", "Yeni", t, { tip: "ana", ikon: "add" });
    var yy = y0 + L.BH + 10, oh = L.kucuk ? 16 : 18;
    var hizli = [["", "Ana dizin", "server"], ["Belgeler", "Belgeler", "file"], ["Resimler", "Resimler", "image"], ["Indirilenler", "Indirilenler", "download"], ["Sistem", "Sistem", "processor"]];
    for (var i = 0; i < hizli.length; i++) {
        var kid = "";
        if (hizli[i][0]) { var kf = klasorBulAd(arr, hizli[i][0]); if (!kf) continue; kid = kf.id; }
        A.ogeSatir(x0 + 3, yy, SW - 6, oh, "dosya_git:" + kid, hizli[i][1], hizli[i][2], dosyaCocuklar(arr, kid).length,
            st.dk === kid && !st.dara, t);
        yy += oh + 1;
    }
    if (yy + 26 < y0 + H) {
        var by = y0 + H - 20;
        var toplam = 0;
        for (var b = 0; b < arr.length; b++) toplam += dosyaBoyut(arr[b]);
        A.t(arr.length + "/" + CONFIG.maxDosya, x0 + 6, by - 2, t.soluk, 0);
        A.t(boyutStr(toplam), x0 + SW - 6, by - 2, t.soluk, 1);
        A.bar(x0 + 6, by + 9, SW - 12, 4, arr.length / CONFIG.maxDosya, t.vurgu, t);
    }
    var rx = x0 + SW + 5, rw = W - SW - 5;
    // ---- yol + arama ----
    A.yr(rx, y0, rw, 22, t.pan2);
    var aw = clamp(R(rw * 0.32), 80, 150);
    A.alan(rx + rw - aw - 4, y0 + 3, aw, 16, t);
    if (!st.dara) A.i("search", rx + rw - 13, y0 + 11, alfa(t.soluk, 0x88));
    A.tb("tb_dara", rx + rw - aw - 2, y0 + 3, aw - 16, 16);
    var bx = rx + 5;
    A.btn(bx, y0 + 4, 16, 14, "dosya_yukari", "", t, { ikon: "move_up", tip: "hayalet", kapali: !st.dk });
```
