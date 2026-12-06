# codemanbilgisayar.js — yazAc() (satır 3328)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  POSTA
// =====================================================================
function yazAc(st, o, mod) {
    st.yaz = { kime: o.kime || "", konu: o.konu || "", icerik: o.icerik || "", ekId: o.ekId || "", ekObj: o.ekObj || null,
               kargo: false, onem: false, taslakId: o.taslakId || "", mod: mod || "yeni" };
    tbKoy(st, "tb_kime", st.yaz.kime);
    tbKoy(st, "tb_konu", st.yaz.konu);
    tbKoy(st, "tb_mesaj", st.yaz.icerik);
    st.sonOneri = null;
    st.psec = "";
}
```
