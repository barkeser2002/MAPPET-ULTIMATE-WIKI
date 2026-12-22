# athenarpmerkezi2.js — normCoords() (satır 555)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function normCoords(s)
{
    var x = kirp(String(s).replace(/,/g, " ")).replace(/\s+/g, " ");

    return /^-?\d+(\.\d+)? -?\d+(\.\d+)? -?\d+(\.\d+)?$/.test(x) ? x : null;
}
```
