# uzaytasi.js — kisalt() (satır 77)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kisalt(s, n)
{
    s = String(s).replace(/[\r\n]+/g, " ");

    return s.length > n ? s.substring(0, n - 1) + "…" : s;
}
```
