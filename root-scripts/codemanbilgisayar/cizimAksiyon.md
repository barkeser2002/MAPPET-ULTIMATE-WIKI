# codemanbilgisayar.js — cizimAksiyon() (satır 3653)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizimAksiyon-2.md)

```javascript
function cizimAksiyon(c, p, st, tur, arg, ctx) {
    var tv;
    if (tur === "cizim_px") {
        var g = st.geo;
        if (!g) return;
        var x = Math.floor((ctx.px - g[0]) / g[2]), y = Math.floor((ctx.py - g[1]) / g[2]);
        if (x < 0 || y < 0 || x >= CONFIG.tuvalW || y >= CONFIG.tuvalH) return;
        tv = tuvalAl(p);
        var alet = ctx.btn === 1 ? "silgi" : st.alet;
        var ri = alet === "silgi" ? 7 : st.renk;
        if (alet === "damla") { st.renk = pxAl(tv.px, x, y); if (st.renk < 0) st.renk = 0; kat(ctx, "app"); return; }
        var dz = tv.px.split("");
        if (alet === "cizgi" || alet === "kutu") {
            if (!st.bas) { st.bas = x + "," + y; kat(ctx, "tuval"); return; }
            var bp = st.bas.split(",");
            undoPush(p, tv.px);
            if (alet === "cizgi") cizgiBas(dz, Number(bp[0]), Number(bp[1]), x, y, ri, st.firca, st.ayna);
            else kutuBas(dz, Number(bp[0]), Number(bp[1]), x, y, ri, st.firca, st.ayna);
            st.bas = "";
        } else {
            undoPush(p, tv.px);
            if (alet === "doldur") doldurBas(dz, x, y, ri);
            else fircaBas(dz, x, y, ri, st.firca, st.ayna);
        }
        tv.px = dz.join("");
        tuvalYaz(p, tv);
        kat(ctx, "tuval");
        return;
    }
    if (tur === "cizim_alet") { st.alet = arg; st.bas = ""; kat(ctx, "app"); return; }
    if (tur === "cizim_boyut") { st.firca = clamp(Number(arg), 1, 3); kat(ctx, "app"); return; }
    if (tur === "cizim_ayna") { st.ayna = !st.ayna; kat(ctx, "app"); return; }
    if (tur === "cizim_renk") { st.renk = clamp(Number(arg), 0, PALET.length - 1); if (st.alet === "silgi" || st.alet === "damla") st.alet = "firca"; kat(ctx, "app"); return; }
```
