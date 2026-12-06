# codemanbilgisayar.js — tbUygula() (satır 4227)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// textbox konum / gorunurluk / icerik
function tbUygula(p, st, mem, uc, veri, L) {
    var istek = {};
    var kaynak = st.ovl ? ["ovl"] : ["app", "tuval", "ovl"];
    for (var i = 0; i < kaynak.length; i++) {
        var a = mem.tb[kaynak[i]] || [];
        for (var j = 0; j < a.length; j++) istek[a[j][0]] = a[j];
    }
    var hw = Math.floor(L.W / 2), hh = Math.floor(L.H / 2);
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var c = komp(uc, id);
        if (!c) continue;
        var r = istek[id];
        var imza = r ? r[1] + "," + r[2] + "," + r[3] + "," + r[4] : "0";
        try {
            if (st.tbYaz && st.tbYaz.hasOwnProperty(id)) {
                c.label(st.tbYaz[id]);
                if (veri) st.tbs[id] = { v: st.tbYaz[id], d: veri[id] === undefined ? null : veri[id] };
                delete st.tbYaz[id];
            }
            if (st.tbd[id] === imza) continue;
            if (r) c.rx(0.5, r[1] - hw).ry(0.5, r[2] - hh).wh(r[3], r[4]).visible(true);
            else c.visible(false);
            st.tbd[id] = imza;
        } catch (e) {}
    }
}
```
