# uzaytasi.js — sureYaz() (satır 123)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureYaz(ms)
{
    var s = Math.max(0, Math.ceil(ms / 1000));

    return s >= 60 ? Math.floor(s / 60) + " dk " + (s % 60) + " sn" : s + " sn";
}
```
