# zamankontrol.js — yetkiliMi() (satır 137)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(c, oyuncu) { return c.getServer().getStates().getNumber(yetkiAnahtari(oyuncu)) === 1; }
```
