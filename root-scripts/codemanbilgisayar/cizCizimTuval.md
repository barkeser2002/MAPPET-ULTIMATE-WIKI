# codemanbilgisayar.js — cizCizimTuval() (satır 2613)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizCizimTuval(T, p, st, L, t) {
    var G = cizimGeo(L);
    var tv = tuvalAl(p);
    T.sh(G.x, G.y, G.w, G.h, 4);
    tuvalCiz(T, tv.px, G.x, G.y, G.s, true);
    if (st.bas) {
        var bp = st.bas.split(",");
        var bx = Number(bp[0]), by = Number(bp[1]);
        T.cerceve(G.x + bx * G.s - 1, G.y + by * G.s - 1, G.s + 2, G.s + 2, t.uyari);
    }
    // hover hucre izi
    T.hit(G.x, G.y, G.w, G.h, "cizim_px");
    st.geo = [G.x, G.y, G.s];
}
```
