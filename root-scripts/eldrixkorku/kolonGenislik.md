# eldrixkorku.js — kolonGenislik() (satır 2901)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function kolonGenislik(sp, kt)
{
    var al = alanBul(sp);
    var n = kt.n || 1;

    return Math.floor((al.aw - (n - 1) * 4) / n);
}
```
