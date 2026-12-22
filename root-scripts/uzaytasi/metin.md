# uzaytasi.js — metin() (satır 70)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function metin(v)
{
    var s = (v === null || v === undefined) ? "" : String(v);

    return (s === "null" || s === "undefined") ? "" : s;
}
```
