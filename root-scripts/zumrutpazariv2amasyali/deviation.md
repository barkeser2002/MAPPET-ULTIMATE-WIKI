# zumrutpazariv2amasyali.js — deviation() (satır 515)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ilanin birim fiyatinin DIGER ilanlarin ortalamasina gore sapmasi (en az 3 ilan gerekir)
function deviation(mk, l)
{
    var e = mk[String(l.d)];

    if (!e || e.n < 3) return null;

    var unit = l.p / l.q;
    var others = (e.sum - unit) / (e.n - 1);

    if (others <= 0) return null;

    return (unit - others) / others;
}
```
