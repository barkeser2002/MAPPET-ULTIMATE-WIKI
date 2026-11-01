# satranc.js — stringToTahta() (satır 77)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function stringToTahta(s)
{
    var parts = s.split(",");
    var t = [];
    for (var i = 0; i < 64; i++)
        t[i] = parts[i] === "." ? "" : parts[i];
    return t;
}
```
