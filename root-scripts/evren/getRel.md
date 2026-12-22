# evren.js — getRel() (satır 544)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function getRel(c, a, b)
{
    if (a === b) return "self";

    var r = dget(c, "ev.rel", {})[relKey(a, b)];

    return r ? r : "neutral";
}
```
