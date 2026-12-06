# codemanbilgisayar.js — cizTuvalKatman() (satır 4206)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizTuvalKatman(T, p, st, L, t) {
    if (st.app === "cizim") cizCizimTuval(T, p, st, L, t);
    else if (st.app === "hesap") cizHesapEkran(T, p, st, L, t);
    else if (st.app === "mayin") cizMayinTarla(T, p, st, L, t);
}
```
