# codemanbilgisayar.js — cizUygulama() (satır 4192)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizUygulama(A, p, st, L, t) {
    if (st.app === "masaustu") { cizMasaustu(A, p, st, L, t); return; }
    cizPencere(A, st, L, t);
    A.r(L.cx - 1, L.cy - 1, L.cw + 2, L.ch + 2, koyu(t.pan, 0.15));
    if (st.app === "posta") cizPosta(A, p, st, L, t);
    else if (st.app === "dosya") cizDosyalar(A, p, st, L, t);
    else if (st.app === "cizim") cizCizim(A, p, st, L, t);
    else if (st.app === "galeri") cizGaleri(A, p, st, L, t);
    else if (st.app === "haber") cizHaber(A, p, st, L, t);
    else if (st.app === "ayar") cizAyar(A, p, st, L, t);
    else if (st.app === "hesap") cizHesap(A, p, st, L, t);
    else if (st.app === "mayin") cizMayin(A, p, st, L, t);
    else if (st.app === "bilgi") cizBilgi(A, p, st, L, t);
}
```
