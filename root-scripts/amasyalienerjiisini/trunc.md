# amasyalienerjiisini.js — trunc() (satır 72)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function trunc(s, n)
{
    s = String(s);

    return s.length > n ? s.substring(0, Math.max(0, n - 1)) + "\u2026" : s;
}
```
