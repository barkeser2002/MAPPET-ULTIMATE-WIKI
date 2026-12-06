# codemanbilgisayar.js — cizAyar() (satır 2887)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cizAyar-2.md)

```javascript
function cizAyar(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var NW = clamp(R(W * 0.2), 84, 118);
    var ay = ayarlarAl(p);
    A.yr(x0, y0, NW, H, t.pan2);
    var yy = y0 + 4, oh = L.kucuk ? 17 : 19;
    for (var i = 0; i < AYAR_SEKME.length; i++) {
        A.ogeSatir(x0 + 3, yy, NW - 6, oh, "ayar_sekme:" + AYAR_SEKME[i][0], AYAR_SEKME[i][1], AYAR_SEKME[i][2], 0, st.ak === AYAR_SEKME[i][0], t);
        yy += oh + 1;
    }
    var x = x0 + NW + 5, w = W - NW - 5;
    A.yr(x, y0, w, H, t.pan2);
    var cy = y0 + 6;
    function baslik(s) { A.t(s, x + 8, cy, t.vurgu2, 0); cy += 12; }
    function satir(etiket, aciklama, deger, act) {
        A.yr(x + 5, cy, w - 10, 24, t.pan3);
        A.t(etiket, x + 11, cy + 4, t.yazi, 0);
        A.tk(aciklama, x + 11, cy + 14, w - 50, t.soluk, 0);
        A.anahtar(x + w - 34, cy + 7, deger, t);
        A.hov(x + 5, cy, w - 10, 24, 0x10ffffff);
        A.hit(x + 5, cy, w - 10, 24, act);
        cy += 27;
    }
    if (st.ak === "genel") {
        baslik("TERCIHLER");
        satir("Sohbet bildirimleri", "Yeni posta ve haberler sohbette de yazilir", ay.bildirim, "ayar_ac:bildirim");
        satir("24 saat bicimi", "Kapaliyken 12 saat (AM/PM)", ay.saat24, "ayar_ac:saat24");
        satir("Arayuz sesleri", "Tiklama ve bildirim sesleri", ay.ses, "ayar_ac:ses");
        if (cy + 40 < y0 + H) {
            cy += 4;
            baslik("BILGISAYAR");
            A.t("Kullanici: " + pName(p), x + 10, cy, t.yazi, 0); cy += 11;
            A.t("Panel: " + L.W + "x" + L.H + "  Ekran: " + st.ekran[0] + "x" + st.ekran[1], x + 10, cy, t.soluk, 0);
        }
    } else if (st.ak === "gorunum") {
        baslik("TEMA");
        var tw = Math.floor((w - 16 - 3 * 4) / 4), th = 26;
```
