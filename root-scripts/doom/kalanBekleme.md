# doom.js — kalanBekleme() (satır 538)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalanBekleme(r, y)
{
    var k = sayi(r.cd[y.id], 0) - r.t;

    return k > 0 ? k : 0;
}
```
