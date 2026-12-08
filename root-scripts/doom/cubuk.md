# doom.js — cubuk() (satır 693)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cubuk(oran, renk, w)
{
    var n = Math.floor(w / 2);
    var dolu = Math.round(n * sinirla(oran, 0, 1));

    return renk + tekrar("|", dolu) + "\u00a78" + tekrar("|", n - dolu);
}
```
