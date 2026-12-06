# dovus.js — dovusBitir() (satır 959)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function dovusBitir(ctx, S, sebep) {
    var f, i, fl = [S.E, S.T];
    for (i = 0; i < 2; i++) {
        f = fl[i];
        var pl = oyuncuAl(ctx, f.ad);
        if (!pl) continue;
        if (f.base) morphUygula(pl, f.base);
        iksirKaldir(pl, "resistance"); iksirKaldir(pl, "slowness"); iksirKaldir(pl, "blindness");
        try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e) {}
        try { pl.getStates().setNumber("dv_aktif", 0); } catch (e2) {}
    }
    if (sebep) {
        var e1 = oyuncuAl(ctx, S.E.ad);
        if (e1) { try { e1.send(sebep); } catch (e3) {} }
    }
}
```
