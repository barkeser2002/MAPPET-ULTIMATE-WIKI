# athenastore.js — kisalt() (satır 149)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function kisalt(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, n - 1) + "…" : s;
}
```
