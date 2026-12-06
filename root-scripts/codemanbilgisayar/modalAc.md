# codemanbilgisayar.js — modalAc() (satır 3319)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function modalAc(st, tur, id, ad) {
    st.modal = { tur: tur, id: id || "", ad: "" };
    st.ovl = "modal";
    tbKoy(st, "tb_modal", ad || "");
}
```
