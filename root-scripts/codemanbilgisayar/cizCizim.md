# codemanbilgisayar.js — cizCizim() (satır 2557)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizCizim-2.md)

```javascript
function cizCizim(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, H = L.ch;
    var G = cizimGeo(L);
    // ---- arac sutunu ----
    A.yr(x0, y0, G.TW, H, t.pan2);
    var bw = R((G.TW - 10) / 2), bh = L.kucuk ? 15 : 17;
    for (var i = 0; i < ALETLER.length; i++) {
        var a = ALETLER[i];
        A.btn(x0 + 4 + (i % 2) * (bw + 2), y0 + 4 + Math.floor(i / 2) * (bh + 2), bw, bh, "cizim_alet:" + a[0], G.TW > 100 ? a[1] : "", t,
            { ikon: a[2], aktif: st.alet === a[0] });
    }
    var cy = y0 + 4 + 3 * (bh + 2) + 2;
    for (var b = 1; b <= 3; b++)
        A.btn(x0 + 4 + (b - 1) * R((G.TW - 8) / 3), cy, R((G.TW - 8) / 3) - 2, 13, "cizim_boyut:" + b, b + "px", t, { aktif: st.firca === b });
    cy += 15;
    A.btn(x0 + 4, cy, G.TW - 8, 13, "cizim_ayna", st.ayna ? "Ayna: acik" : "Ayna: kapali", t, { aktif: !!st.ayna, ikon: "reverse" });
    cy += 17;
    // palet
    var kolon = 4;
    var ps = Math.floor((G.TW - 8) / kolon);
    var satir = Math.ceil(PALET.length / kolon);
    var kalan = y0 + H - cy - 4;
    if (satir * ps > kalan) { kolon = 8; ps = Math.floor((G.TW - 8) / kolon); satir = Math.ceil(PALET.length / kolon); }
    for (var r = 0; r < PALET.length; r++) {
        var rx = x0 + 4 + (r % kolon) * ps, ry = cy + Math.floor(r / kolon) * ps;
        if (ry + ps > y0 + H) break;
        if (st.renk === r) A.r(rx, ry, ps, ps, 0xffffffff);
        A.r(rx + 1, ry + 1, ps - 2, ps - 2, PALET[r]);
        A.hit(rx, ry, ps, ps, "cizim_renk:" + r);
    }
    // ---- ust cubuk ----
    var ux = G.alanX, uw = G.alanW;
    A.yr(ux, y0, uw, G.ustH - 2, t.pan2);
    var aw = clamp(R(uw * 0.34), 70, 150);
    A.alan(ux + 4, y0 + 2, aw, 16, t);
    A.tb("tb_baslik", ux + 6, y0 + 2, aw - 4, 16);
```
