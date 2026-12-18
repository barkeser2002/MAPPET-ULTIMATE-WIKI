# doom.js — tusKodu() (satır 1431)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function tusKodu(t)
{
    if (typeof t === "number") return t;

    var k = TUS_KOD[String(t).toUpperCase()];

    return k === undefined ? -1 : k;
}
```
