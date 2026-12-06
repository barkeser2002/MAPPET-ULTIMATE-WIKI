# codemanbilgisayar.js — cizOverlay() (satır 4211)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizOverlay(O, p, st, L, t) {
    if (st.ovl) {
        O.hit(0, 0, L.W, L.H, "ovl_kapat");
        if (st.ovl === "modal" || st.ovl === "ek" || st.ovl === "ekbak") O.r(0, 0, L.W, L.H, 0x88050810);
        else O.r(0, 0, L.W, L.H, 0x33000000);
        if (st.ovl === "baslat") cizBaslat(O, p, st, L, t);
        else if (st.ovl === "bildirim") cizBildirimMerkezi(O, p, st, L, t);
        else if (st.ovl === "menu") cizMenu(O, p, st, L, t);
        else if (st.ovl === "modal") cizModal(O, p, st, L, t);
        else if (st.ovl === "ek") cizEkSec(O, p, st, L, t);
        else if (st.ovl === "ekbak") cizEkBak(O, p, st, L, t);
    }
    cizToast(O, st, L, t);
}
```
