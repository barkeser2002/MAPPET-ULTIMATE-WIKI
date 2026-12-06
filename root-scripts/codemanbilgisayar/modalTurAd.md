# codemanbilgisayar.js — modalTurAd() (satır 3311)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function modalTurAd(st) {
    var m = st.modal;
    if (!m) return;
    var t2 = m.tur2 || "txt";
    var ad = str(m.ad);
    var varsayilan = { klasor: "Yeni Klasor", txt: "yeni.txt", belge: "yeni.belge" };
    if (!ad || ad === "Yeni Klasor" || ad === "yeni.txt" || ad === "yeni.belge") tbKoy(st, "tb_modal", varsayilan[t2]);
}
```
