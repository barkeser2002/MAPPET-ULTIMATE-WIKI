# doom.js — yeter() (satır 506)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yeter(r, tur, miktar)
{
    if (tur === "T") return r.tech >= miktar;
    if (tur === "M") return r.magic >= miktar;

    return r.tech >= miktar && r.magic >= miktar;
}
```
