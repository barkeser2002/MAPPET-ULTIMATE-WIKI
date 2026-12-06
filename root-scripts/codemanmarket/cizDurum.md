# codemanmarket.js — cizDurum() (satır 216)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDurum(g, p) {
    var d = DURUM[ad(p)] || "";
    var kotu = /Yetersiz|HATA|bos|tukendi|degisti|yer yok/i.test(d);
    var renk = d ? (kotu ? TEMA.hata : TEMA.zumrut) : TEMA.soluk;
    cerceve(g, 8, 200, 400, 24, TEMA.kart, TEMA.kart);
    kutu(g, 8, 200, 3, 24, renk);
    yaz(g, kirp(d || "Soldan bir slot sec, sonra SATIN AL'a bas.", 386), 15, 208, renk);
}
```
