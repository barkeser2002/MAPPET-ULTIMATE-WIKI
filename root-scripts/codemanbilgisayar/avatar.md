# codemanbilgisayar.js — avatar() (satır 1755)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function avatar(A, x, y, s, ad) {
    A.yr(x, y, s, s, avatarRenk(ad));
    A.r(x + 1, y, s - 2, 1, 0x30ffffff);
    A.t(str(ad).charAt(0).toUpperCase(), x + s / 2, y + R((s - 7) / 2), 0xffffffff, 0.5);
}
```
