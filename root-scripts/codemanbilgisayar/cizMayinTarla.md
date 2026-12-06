# codemanbilgisayar.js — cizMayinTarla() (satır 3139)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizMayinTarla-2.md)

```javascript
function cizMayinTarla(T, p, st, L, t) {
    var my = st.my, G = mayinGeo(L, my);
    var bayrak = 0;
    for (var b = 0; b < my.bay.length; b++) if (my.bay.charAt(b) === "1") bayrak++;
    var sure = my.durum === "oyun" ? Math.floor((nowMs() - my.bas) / 1000) : (my.bit ? Math.floor((my.bit - my.bas) / 1000) : 0);
    var bilgi = "Mayin: " + (my.m - bayrak) + "   Sure: " + sure + " sn";
    if (my.durum === "kazandi") bilgi = "Kazandin! " + sure + " sn";
    else if (my.durum === "kaybetti") bilgi = "Patladi! Tekrar dene.";
    var bx = L.cx + 4 + 3 * 46 + 66;
    T.tk(bilgi, bx, L.cy + 6, L.cx + L.cw - bx - (L.cw > 360 ? 70 : 4), my.durum === "kazandi" ? t.iyi : (my.durum === "kaybetti" ? t.kotu : t.yazi), 0);
    T.sh(G.x, G.y, G.w, G.h, 4);
    T.r(G.x - 1, G.y - 1, G.w + 2, G.h + 2, 0xff0a0c10);
    var s = G.s;
    var bitti = my.durum === "kazandi" || my.durum === "kaybetti";
    for (var y = 0; y < my.h; y++) for (var x = 0; x < my.w; x++) {
        var i = y * my.w + x, cx = G.x + x * s, cy = G.y + y * s;
        var acikMi = my.acik.charAt(i) === "1", mayin = my.may.charAt(i) === "1", bay = my.bay.charAt(i) === "1";
        if (acikMi || (bitti && mayin)) {
            T.r(cx, cy, s, s, mayin ? (acikMi ? 0xffb3202a : 0xff3a2a2e) : ((x + y) % 2 ? 0xff1f242c : 0xff232831));
            if (mayin) { T.r(cx + R(s * 0.3), cy + R(s * 0.3), s - 2 * R(s * 0.3), s - 2 * R(s * 0.3), 0xff0a0a0a); }
            else {
                var n = mayinKomsu(my, x, y);
                if (n) T.t(String(n), cx + s / 2 + 1, cy + R((s - 7) / 2), MAYIN_RENK[n], 0.5);
            }
        } else {
            var z = (x + y) % 2 ? 0xff3b4656 : 0xff414d5f;
            T.r(cx, cy, s, s, z);
            T.r(cx, cy, s, 1, acik(z, 0.18));
            T.r(cx, cy + s - 1, s, 1, koyu(z, 0.35));
```
