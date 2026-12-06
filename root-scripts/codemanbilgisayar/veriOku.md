# codemanbilgisayar.js — veriOku() (satır 4118)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// istemciden gelen yazilari duruma isle
function veriOku(st, uc) {
    var d = null, veri = {};
    try { d = uc.getData(); } catch (e) { return veri; }
    if (!d) return veri;
    var son = "";
    try { son = str(uc.getLast()); } catch (e1) {}
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var dv;
        try { if (!d.has(id)) continue; dv = str(d.getString(id)); } catch (e2) { continue; }
        veri[id] = dv;
        var kayit = st.tbs[id];
        if (kayit) {
            // kullanici henuz yazmadi -> sunucunun koydugu deger gecerli
            // (ama bu olay tam bu kutudan geldiyse kullanici yazmistir)
            if (dv === kayit.d && son !== id) continue;
            delete st.tbs[id];
        }
        if (dv !== tbDeger(st, id)) tbAta(st, id, dv);
    }
    return veri;
}
```
