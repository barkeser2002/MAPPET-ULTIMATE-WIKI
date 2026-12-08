# doom.js — sureYaz() (satır 701)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureYaz(tick)
{
    var sn = tick / 20;

    return sn >= 10 ? String(Math.ceil(sn)) + "s" : sn.toFixed(1) + "s";
}
```
