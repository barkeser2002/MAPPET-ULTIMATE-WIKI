# codemanbilgisayar.js — appAc() (satır 3234)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function appAc(p, st, app) {
    st.app = app;
    st.ovl = "";
    var ay = ayarlarAl(p);
    if (ay.ilk) { ay.ilk = false; ayarYaz(p, ay); }
    if (app === "ayar" && st.ak === "posta") { tbKoy(st, "tb_imza", ay.imza); tbKoy(st, "tb_oto", ay.otoMetin); }
    if (app === "cizim") st.bas = "";
}
```
