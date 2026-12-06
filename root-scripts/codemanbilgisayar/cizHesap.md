# codemanbilgisayar.js — cizHesap() (satır 3005)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizHesap(A, p, st, L, t) {
    var g = hesapGeo(L);
    A.yr(g.x, g.y, g.w, L.ch, t.pan2);
    var tw = Math.floor((g.w - 8 - 3 * 3) / 4);
    for (var i = 0; i < HESAP_TUS.length; i++) {
        var k = HESAP_TUS[i];
        var tx = g.x + 4 + (i % 4) * (tw + 3), ty = g.y + g.ekH + 8 + Math.floor(i / 4) * (g.tusH + 3);
        var tip = k[1] === "=" ? "ana" : ((i % 4 === 3 || i < 3) ? "" : "hayalet");
        var renk = (i % 4 === 3) ? koyu(t.vurgu, 0.35) : (i < 3 ? koyu(t.kotu, 0.4) : t.pan3);
        if (k[1] === "=") renk = t.vurgu;
        A.btn(tx, ty, tw, g.tusH, "hesap:" + k[1], k[0], t, { renk: renk });
    }
    if (L.cw >= 420) {
        var hx = g.x + g.w + 6, hw = L.cw - g.w - 10;
        A.yr(hx, g.y, hw, L.ch, t.pan2);
        A.t("Gecmis", hx + 6, g.y + 5, t.soluk, 0);
        A.btn(hx + hw - 20, g.y + 2, 16, 14, "hesap:temizle", "", t, { ikon: "remove", tip: "hayalet" });
        var gec = (st.hs && st.hs.gecmis) || [];
        var cy = g.y + 20;
        for (var j = gec.length - 1; j >= 0 && cy + 20 < g.y + L.ch; j--) {
            A.tk(gec[j][0], hx + hw - 6, cy, hw - 12, t.soluk, 1);
            A.tk("= " + gec[j][1], hx + hw - 6, cy + 9, hw - 12, t.yazi, 1);
            A.hov(hx + 2, cy - 1, hw - 4, 19, 0x14ffffff);
            A.hit(hx + 2, cy - 1, hw - 4, 19, "hesap_gecmis:" + j);
            cy += 21;
        }
    }
}
```
