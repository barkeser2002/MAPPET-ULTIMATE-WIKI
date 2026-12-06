# codemanbilgisayar.js — kategoriRenk() (satır 301)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriRenk(k) {
    k = str(k);
    if (!k || !kategoriVarMi(k)) return 0xff94a3b8;
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 100003;
    return KATEGORI_RENK[h % KATEGORI_RENK.length];
}
```
