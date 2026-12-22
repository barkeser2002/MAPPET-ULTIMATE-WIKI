# eldrixkorku.js — skinAdlari() (satır 805)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function skinAdlari(c)
{
    var m = skinKutuphanesi(c);
    var a = [];

    for (var k in m) a.push(k);

    a.sort(function (x, y) { return kucuk(x) < kucuk(y) ? -1 : (kucuk(x) > kucuk(y) ? 1 : 0); });

    return a;
}
```
