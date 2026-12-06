# codemanbilgisayar.js — cizMayin() (satır 3128)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizMayin(A, p, st, L, t) {
    var my = st.my;
    var ay = ayarlarAl(p);
    A.yr(L.cx, L.cy, L.cw, 20, t.pan2);
    var seviyeler = [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]];
    for (var i = 0; i < seviyeler.length; i++)
        A.btn(L.cx + 4 + i * 46, L.cy + 3, 44, 14, "mayin_yeni:" + seviyeler[i][0], seviyeler[i][1], t, { aktif: my.sev === seviyeler[i][0] });
    A.btn(L.cx + 4 + 3 * 46 + 4, L.cy + 3, 58, 14, "mayin_bayrak", "Bayrak", t, { aktif: my.bayrakMod, ikon: "bookmark", renk: my.bayrakMod ? koyu(t.kotu, 0.3) : undefined });
    var rek = ay.mayinRekor[my.sev];
    if (L.cw > 360) A.t("Rekor: " + (rek ? rek + " sn" : "-"), L.cx + L.cw - 6, L.cy + 6, t.uyari, 1);
}
```
