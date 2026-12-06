# codemanbilgisayar.js — cizHesapEkran() (satır 3033)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizHesapEkran(T, p, st, L, t) {
    var g = hesapGeo(L);
    var hs = st.hs || {};
    T.yr(g.x + 4, g.y + 4, g.w - 8, g.ekH, koyu(t.bg, 0.3));
    T.tk(hs.ifade || "", g.x + g.w - 10, g.y + 8, g.w - 20, t.soluk, 1);
    var s = hs.sonuc !== undefined && hs.sonuc !== "" ? String(hs.sonuc) : (hs.ifade ? "" : "0");
    T.tk(s, g.x + g.w - 10, g.y + 22, g.w - 20, hs.hata ? t.kotu : t.yazi, 1);
}
```
